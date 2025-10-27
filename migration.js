import axios from 'axios'
import fetch from 'node-fetch'
import path from 'path'
import {nanoid} from 'nanoid'
import {client} from './client.js'
import {migration, relationSanitySchemaMap} from './mapping.js'
import {getCollectionQuery} from './query.js'
import {JSDOM} from 'jsdom'
import {htmlToBlocks} from '@portabletext/block-tools'
import {DEFAULTBLOCKTYPE} from './schema.js'
import {IS_RELATION, STRAPI_BASE_URL, STRAPI_API_BASE} from './config.js'

/** Determine if value is a component (has id and attributes but not media url) */
function isComponent(value) {
  if (!value) return false
  if (value && value.id) return true
  if (Array.isArray(value) && value.length > 0 && value[0].id) return true
  return false
}

async function uploadImageToSanity(url) {
  if (!url) return null

  // If url is absolute, use it directly; else prefix with STRAPI_BASE_URL
  const fullUrl = url.startsWith('http') ? url : `${STRAPI_BASE_URL}${url}`

  try {
    const res = await fetch(fullUrl)
    if (!res.ok) {
      console.error(`Failed to fetch media ${fullUrl} - status ${res.status}`)
      return null
    }

    // We need a filename
    const urlPath = new URL(fullUrl).pathname
    const filename = path.basename(urlPath)

    // Create a passthrough stream to pipe into Sanity upload
    const bodyBuffer = await res.arrayBuffer()
    const buffer = Buffer.from(bodyBuffer)

    // Sanity client supports passing a buffer for upload
    const asset = await client.assets.upload('image', buffer, {
      filename,
    })

    return {
      _type: 'image',
      asset: {
        _type: 'reference',
        _ref: asset._id,
      },
    }
  } catch (err) {
    console.error('Error uploading image:', err)
    return null
  }
}

/** Detect if a value is a Strapi media (supports both API + inline component media) */
function isMediaField(value) {
  if (!value) return false

  // Case 1: standard REST shape
  if (value.data?.attributes?.url) return true

  // Case 2: inline media object
  if (value.url && value.mime) return true

  // Case 3: array of media
  if (Array.isArray(value) && value.length > 0) {
    if (value[0]?.attributes?.url || value[0]?.url) return true
  }

  return false
}

/** Detect if a value is a Strapi media (supports both API + inline component media) */
function isRelation(value) {
  if (!value) return false

  // Case 1: standard
  if (value?.staticKey && value?.staticKey == 'relation') return true

  // Case 2: array of relations
  if (Array.isArray(value) && value.length > 0) {
    if (value[0]?.staticKey && value[0]?.staticKey == 'relation') return true
  }

  return false
}

/** Upload any Strapi media (array, wrapper, or inline) */
async function uploadStrapiMedia(media) {
  if (!media) return null

  if (media.data?.attributes?.url) {
    const uploaded = await uploadImageToSanity(media.data.attributes.url)
    if (uploaded) return {_key: generateSanityKey(), ...uploaded}
  }

  if (media.url) {
    const uploaded = await uploadImageToSanity(media.url)
    if (uploaded) return {_key: generateSanityKey(), ...uploaded}
  }

  if (Array.isArray(media)) {
    const arr = []
    for (const m of media) {
      const url = m.attributes?.url || m.url
      if (url) {
        const uploaded = await uploadImageToSanity(url)
        if (uploaded) arr.push({_key: generateSanityKey(), ...uploaded})
      }
    }
    return arr
  }

  return null
}

/** Handle component mapping with key filtering */
async function handleNested(comp, compName, locale, pageComponent = false) {
  // relations
  if (isRelation(comp) && IS_RELATION) {
    const resolved = await resolveRelationField(comp, compName, locale)
    if (resolved == null) return

    return resolved
  }

  // first priority is to check if it is media or not -- if media, upload
  if (isMediaField(comp)) {
    return await uploadStrapiMedia(comp)
  }

  // handle component
  if (comp.__component) {
    const strapiType = comp.__component.split('.').pop() // e.g. "help"
    const sanityType = migration[strapiType]?.sanityType
    if (!sanityType) {
      console.warn(`No sanityType mapping for component: ${strapiType}, returning raw`)
      return comp
    }

    // Prepare fields for creation
    const fields = {_type: sanityType}
    for (const [strapiKey, sanityKey] of Object.entries(migration[strapiType]?.fields)) {
      const val = comp[strapiKey]
      if (strapiKey === '__component') continue
      if (Array.isArray(val)) {
        fields[sanityKey] = await Promise.all(val.map((v) => handleNested(v, sanityKey, locale)))
      } else if (typeof val === 'object' && val !== null) {
        fields[sanityKey] = await handleNested(val, sanityKey, locale)
      } else {
        fields[sanityKey] = convertIfHtml(val)
      }
    }

    if (!fields._key) {
      return {
        _key: generateSanityKey(),
        ...fields,
      }
    }

    return fields
    // }
  }
  // handle component end

  const compConfig = migration[compName]?.fields
  if (!compConfig) {
    console.warn(`No mapping found for component: ${compName}, returning raw`)
    return comp
  }

  const type = pageComponent ? compName : migration[compName]?.sanityType

  const mappedComp = {_type: type} // normalize type for Sanity

  for (const [strapiKey, sanityKey] of Object.entries(compConfig)) {
    const val = comp[strapiKey]

    if (val === undefined || val === null) {
      // mappedComp[sanityKey] = null //ignore null values
      continue
    }

    // relations
    if (isRelation(val) && IS_RELATION) {
      const resolved = await resolveRelationField(val, sanityKey, locale)
      if (resolved == null) return

      mappedComp[sanityKey] = resolved
      continue
    }

    // Media
    if (isMediaField(val)) {
      mappedComp[sanityKey] = await uploadStrapiMedia(val)
      continue
    }

    // Nested component (recursive)
    if (isComponent(val)) {
      let result = Array.isArray(val)
        ? await Promise.all(val.map((v) => handleNested(v, sanityKey, locale)))
        : await handleNested(val, sanityKey, locale)

      // Only if not already present, add _key to each object in the array
      if (Array.isArray(result)) {
        result = result.map((obj) => {
          if (!obj._key) {
            return {
              _key: generateSanityKey(),
              ...obj,
            }
          }
          return obj
        })
      }

      mappedComp[sanityKey] = Array.isArray(val) ? result : result[0]
      continue
    }

    if (typeof val === 'object' && !val.data && !Array.isArray(val)) {
      const localized = val[locale] ?? val['en'] ?? null
      mappedComp[sanityKey] = convertIfHtml(localized)
    } else {
      mappedComp[sanityKey] = convertIfHtml(val)
    }
  }

  if (!mappedComp._key) {
    return {
      _key: generateSanityKey(),
      ...mappedComp,
    }
  }

  return mappedComp
}

function generateSanityKey() {
  return nanoid(12)
}

function convertIfHtml(input) {
  // crude check: if contains any HTML tag
  const isHTML = /<\/?[a-z][\s\S]*>/i.test(input)
  if (isHTML) {
    // convert HTML to Sanity Portable Text blocks
    return htmlToBlocks(input, DEFAULTBLOCKTYPE, {
      parseHtml: (html) => new JSDOM(html).window.document,
    })
  }

  // return original
  return input
}

/** Main mapFields with component mapping */
async function mapFields(collectionName, strapiAttributes, locale) {
  const collectionConfig = migration[collectionName]
  if (!collectionConfig) throw new Error(`No mapping for collection: ${collectionName}`)

  const mapConfig = collectionConfig.fields
  if (!mapConfig) throw new Error(`No field mapping for ${collectionName}`)

  const mapped = {}
  for (const [strapiKey, sanityKey] of Object.entries(mapConfig)) {
    const val = strapiAttributes[strapiKey]

    if (val === undefined || val === null) {
      // mapped[sanityKey] = null // ignore null values
      continue
    }
    // relations
    if (isRelation(val) && IS_RELATION) {
      const resolved = await resolveRelationField(val, sanityKey, locale)
      if (resolved == null) return

      mapped[sanityKey] = resolved

      continue
    }

    // Media
    if (isMediaField(val)) {
      mapped[sanityKey] = await uploadStrapiMedia(val)
      continue
    }

    // Component
    // console.log('🚀 ~ mapFields ~ val:', val)
    if (isComponent(val)) {
      let result = Array.isArray(val)
        ? await Promise.all(val.map((v) => handleNested(v, sanityKey, locale, true)))
        : [await handleNested(val, sanityKey, locale, true)]

      // Only if not already present, add _key to each object in the array
      if (Array.isArray(result)) {
        result = result.map((obj) => {
          if (!obj._key) {
            return {
              _key: generateSanityKey(),
              ...obj,
            }
          }
          return obj
        })
      }

      mapped[sanityKey] = Array.isArray(val) ? result : result[0]
      continue
    }

    // Localized primitives
    if (typeof val === 'object' && !val.data && !Array.isArray(val)) {
      const localized = val[locale] ?? val['en'] ?? null
      mapped[sanityKey] = convertIfHtml(localized)
    } else {
      mapped[sanityKey] = convertIfHtml(val)
    }
  }

  // console.log('🚀 ~ mapFields ~ mapped:', mapped)
  return mapped
}

/* ===========================
   Fetch collection from Strapi for a specific locale
   Uses: GET /api/<collection>?locale=<locale>&populate=*&media=true
   =========================== */
async function fetchCollectionLocale(collectionName) {
  const url = `${STRAPI_API_BASE}/${collectionName}?${getCollectionQuery(collectionName)}`
  console.log('🚀 ~ fetchCollectionLocale ~ url:', url)

  try {
    const res = await axios.get(url, {timeout: 120000})
    // Strapi returns { data: [ ... ] }
    return res.data?.data || []
  } catch (err) {
    console.error(`Failed to fetch ${collectionName} locale jp:`, err.message)
    return []
  }
}

/* ===========================
   Migrate a single collection across locales
   =========================== */
export async function migrateCollection(collectionName, relation = false) {
  console.log(`\n===== Migrating collection: ${collectionName} =====`)

  const docs = await fetchCollectionLocale(collectionName)

  for (const baseDoc of docs) {
    const localesData = baseDoc?.localizations ? baseDoc?.localizations : []
    // create the base document first
    let baseDocLocale = baseDoc.locale == 'ja-JP' ? 'jp' : baseDoc.locale
    const baseDocMappedFields = await mapFields(collectionName, baseDoc, baseDocLocale)

    const sanityType = migration[collectionName].sanityType

    if (relation) {
      // Find existing Sanity doc by documentId and language
      const sanityDocs = await fetchSanityData(sanityType, baseDoc?.documentId, baseDocLocale)
      if (sanityDocs)
        await patchSanityData(baseDocMappedFields, sanityDocs?._id, sanityDocs?.language)

      if (localesData?.length > 0) {
        // for each localesData, create the document with reference to metadata
        for (const localized of localesData) {
          const locale = localized.locale == 'ja-JP' ? 'jp' : localized.locale
          const secondDocMappedFields = await mapFields(collectionName, localized, locale)

          if (secondDocMappedFields?.length > 0) {
            const sanityDocsLocale = await fetchSanityData(
              sanityType,
              localized?.documentId,
              locale,
            )
            if (sanityDocsLocale)
              await patchSanityData(
                secondDocMappedFields,
                sanityDocsLocale?._id,
                sanityDocsLocale?.language,
              )
          }
        }
      }
    } else {
      // Build final Sanity document
      const baseDocRes = await client.create({
        _type: sanityType,
        language: baseDocLocale,
        ...baseDocMappedFields,
      })

      const metadata = await client.create({
        _type: 'translation.metadata',
        translations: [
          {
            _type: 'internationalizedArrayReferenceValue',
            _key: baseDocLocale,
            value: {
              _type: 'reference',
              _ref: baseDocRes._id,
            },
          },
        ],
      })

      if (localesData?.length > 0) {
        // for each localesData, create the document with reference to metadata
        const translationRefs = []
        for (const localized of localesData) {
          const locale = localized.locale == 'ja-JP' ? 'jp' : localized.locale
          const secondDocMappedFields = await mapFields(collectionName, localized, locale)

          const secondDocRes = await client.create({
            _type: sanityType,
            language: locale,
            ...secondDocMappedFields,
            // translationMetadata: {
            //   _type: 'reference',
            //   _ref: metadata._id,
            // },
          })

          translationRefs.push({
            _type: 'internationalizedArrayReferenceValue',
            _key: locale,
            value: {
              _type: 'reference',
              _ref: secondDocRes._id,
            },
          })
        }

        const latestMeta = await client.getDocument(metadata._id)
        const currentTranslations = latestMeta?.translations || []

        const newTranslations = [...currentTranslations, ...translationRefs]

        // update the metadata with all translations
        await client
          .patch(metadata._id)
          .set({
            translations: newTranslations,
          })
          .commit()
      }
    }
  }

  console.log(`===== Finished ${collectionName} =====\n`)
}

async function resolveRelationField(val, sanityKey, lang) {
  if (Array.isArray(val)) {
    const arr = await Promise.all(val.map((v) => resolveRelationField(v, sanityKey, lang)))
    return arr.flat().filter(Boolean)
  }
  if (typeof val === 'object' && val !== null) {
    // Try to find related doc in Sanity by documentId and language
    const relatedDocId = val.documentId
    if (!relatedDocId) return null

    let relatedType = relationSanitySchemaMap[sanityKey] ?? sanityKey

    if (!relatedType) return null
    const sanityRelated = await client.fetch(
      `*[_type == $type && documentId == $docId && language == $lang][0]`,
      {
        type: relatedType,
        docId: relatedDocId,
        lang,
      },
    )
    if (sanityRelated) {
      return {
        _key: generateSanityKey(),
        _type: 'reference',
        _ref: sanityRelated._id,
      }
    }
    return null
  }
  return null
}

async function patchSanityData(patch, documentId, lang) {
  if (Object.keys(patch).length > 0) {
    await client.patch(documentId).set(patch).commit()
    console.log(`Patched docId=${documentId} lang=${lang} with relations:`, Object.keys(patch))
  }
}
async function fetchSanityData(sanityType, documentId, lang = null) {
  // Find existing Sanity doc by documentId and language
  let url = `*[_type == $type && documentId == $documentId`
  let params = {
    type: sanityType,
    documentId,
  }
  if (lang) {
    url += ` && language == $lang][0]`
    params.lang = lang
  }
  const sanityDocs = await client.fetch(url, params)
  if (!sanityDocs) {
    console.warn(`No Sanity doc found for documentId=${documentId} lang=${lang}`)
    return null
  }

  return sanityDocs
}
