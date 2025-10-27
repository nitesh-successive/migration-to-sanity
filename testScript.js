import axios from 'axios'
import fetch from 'node-fetch'
import {createClient} from '@sanity/client'
import fs from 'fs'
import path from 'path'

/* ===========================
   Config - edit these values
   =========================== */
const STRAPI_BASE_URL = 'http://localhost:1337' // e.g. http://localhost:1337
const STRAPI_API_BASE = `${STRAPI_BASE_URL}/api` // e.g. http://localhost:1337/api

const SANITY_PROJECT_ID = 'm7458ug0'
const SANITY_DATASET = 'develoment'
const SANITY_TOKEN =
  'skcTYagquxlJACzZCKAA42kbJ587I7UvHU5803bG5qnbmPEIgszkRoXmkAXatxfkh6QKeNoHHkHQKRkvpETEE56HGbV9dHWe7WltXUeIvYTLSGgy4H71DWnl7Nxs51rg3sf2DgSooiOT2yLYGW4m1XwiHfbccSXyghw7XkfzKHSQ1DgOTVMC' // REQUIRED: write token

/* ===========================
   Init Sanity client
   =========================== */
const client = createClient({
  projectId: SANITY_PROJECT_ID,
  dataset: SANITY_DATASET,
  token: SANITY_TOKEN,
  useCdn: false,
  apiVersion: '2025-01-01',
})

/**
 * Fetch all categories including localizations
 */
async function fetchCategories() {
  try {
    // 🔹 Query all categories
    // @sanity/document-internationalization adds "language", "i18n_base", "i18n_refs"
    const query = `*[_type == "category"]{
  ...
}`
    const query2 = `*[_type == "category"]{_id, i18n_lang, i18n_base, i18n_refs}`
    const query3 = `*[_type == "translation.metadata"]`
    //     const query = `*[_type == "category"]{
    //   _id,
    //   _type,
    //   language,
    //   code,
    //   color,
    //   internalName,
    //   label,
    //   "i18n_base": select(defined(^.i18n_base) => ^.i18n_base->{_id, language}),
    //   "i18n_refs": i18n_refs[]->{_id, language}
    // }`

    // const sanityDoc = await client.create({
    //   // _id: '901feb60-0ae2-4d9a-bbdd-026476110081',
    //   _type: 'category',
    //   // i18n_base: null,
    //   // i18n_refs: [{_ref: '901feb60-0ae2-4d9a-bbdd-026476110082', _type: 'reference'}],
    //   // i18n_lang: 'en',
    //   language: 'en',
    //   code: 'final destination',
    //   color: '#4ade0e',
    //   internalName: 'final destination',
    //   label: 'final destination',
    // })

    // const metadata = await client.create({
    //   _type: 'translation.metadata',
    //   // plugin might expect a `base` or `original` reference too
    //   translations: [
    //     {
    //       _type: 'internationalizedArrayReferenceValue',
    //       _key: 'en',
    //       // language: 'en',
    //       value: {
    //         _type: 'reference',
    //         _ref: sanityDoc._id,
    //       },
    //     },
    //   ],
    // })

    // const sanityDoc1 = await client.create({
    //   // _id: '901feb60-0ae2-4d9a-bbdd-026476110082',
    //   _type: 'category',
    //   // i18n_base: {_type: 'reference', _ref: sanityDoc._id},
    //   // i18n_refs: [{_ref: sanityIdByLocale['en'], _type: 'reference'}],
    //   // i18n_lang: 'jp',
    //   language: 'jp',
    //   code: 'final destination-jp',
    //   color: '#4ade0e',
    //   internalName: 'final destination -jp',
    //   label: 'final destination- jp',
    //   translationMetadata: {
    //     _type: 'reference',
    //     _ref: metadata._id,
    //   },
    // })

    // const sanityDocUpdate = {
    //   _id: '901feb60-0ae2-4d9a-bbdd-026476110081',
    //   _type: 'category',
    //   i18n_base: null,
    //   i18n_refs: [{_ref: '901feb60-0ae2-4d9a-bbdd-026476110082', _type: 'reference'}],
    //   i18n_lang: 'en',
    //   language: 'en',
    //   code: 'new',
    //   color: '#4ade0e',
    //   internalName: 'mystays link',
    //   label: 'new label',
    // }

    // createOrReplace in Sanity
    try {
      // console.log('🚀 ~ migrateCollection ~ sanityDoc:', sanityDoc)
      // await client.createOrReplace(sanityDoc)
      // await client.create(metadata)
      // await client.createOrReplace(sanityDoc1)
      // console.log('🚀 ~ fetchCategories ~ metadata:', metadata._id, {
      //   translations: [
      //     ...metadata.translations,
      //     {
      //       _type: 'internationalizedArrayReferenceValue',
      //       _key: 'jp',
      //       value: {
      //         _type: 'reference',
      //         _ref: sanityDoc1._id,
      //       },
      //     },
      //   ],
      // })
      // const checkPatch = await client.patch(metadata._id).set({
      //   translations: [
      //     ...metadata.translations,
      //     {
      //       _type: 'internationalizedArrayReferenceValue',
      //       _key: 'jp',
      //       value: {
      //         _type: 'reference',
      //         _ref: sanityDoc1._id,
      //       },
      //     },
      //   ],
      // })
      // Fetch the latest metadata document
      // const latestMeta = await client.getDocument(metadata._id)
      // const currentTranslations = latestMeta?.translations || []
      // // Check if the translation for 'jp' already exists to avoid duplicates
      // const hasJP = currentTranslations.some((t) => t._key === 'jp')
      // const newTranslations = hasJP
      //   ? currentTranslations.map((t) =>
      //       t._key === 'jp'
      //         ? {
      //             ...t,
      //             value: {
      //               _type: 'reference',
      //               _ref: sanityDoc1._id,
      //             },
      //           }
      //         : t,
      //     )
      //   : [
      //       ...currentTranslations,
      //       {
      //         _type: 'internationalizedArrayReferenceValue',
      //         _key: 'jp',
      //         value: {
      //           _type: 'reference',
      //           _ref: sanityDoc1._id,
      //         },
      //       },
      //     ]
      // const checkPatch = await client
      //   .patch(metadata._id)
      //   .set({
      //     translations: newTranslations,
      //   })
      //   .commit()
      // console.log('🚀 ~ fetchCategories ~ checkPatch:', checkPatch)
      // await client.patch(sanityDoc._id).set({
      //   i18n_refs: [{_ref: sanityDoc1._id, _type: 'reference'}],
      // })
      // await client.createOrReplace(sanityDocUpdate)
      // console.log('✅ Created', sanityDoc._id)
    } catch (err) {
      console.log('🚀 ~ fetchCategories ~ err:', err)
      // console.error('❌ Failed to create', sanityDoc._id, err)
    }

    const categories = await client.fetch(query)
    const categories1 = await client.fetch(query2)
    const categories2 = await client.fetch(query3)
    //  create a static to test

    // 🔹 Save result to JSON
    const outputPath = path.join(process.cwd(), 'categories.json')
    const outputPath1 = path.join(process.cwd(), 'categories1.json')
    const outputPath2 = path.join(process.cwd(), 'categories2.json')
    fs.writeFileSync(outputPath, JSON.stringify(categories, null, 2), 'utf-8')
    fs.writeFileSync(outputPath1, JSON.stringify(categories1, null, 2), 'utf-8')
    fs.writeFileSync(outputPath2, JSON.stringify(categories2, null, 2), 'utf-8')

    console.log(`✅ Categories exported to ${outputPath}`)
  } catch (err) {
    console.error('❌ Error fetching categories:', err.message)
  }
}

// Run when called directly
// if (import.meta.url === `file://${process.argv[1]}`) {
// fetchCategories()
// }

async function fetchData() {
  try {
    // 🔹 Query all categories
    // @sanity/document-internationalization adds "language", "i18n_base", "i18n_refs"
//     const query = `*[_type == "page"]{
//   ...
// }`

const query = `*[_type == "page" && _id == $id][0]{
  ...
}`
const params = { id: "7YAPOpJafhVNDYflc9dtTb" }
    const result = await client.fetch(query, params)

    const outputPath = path.join(process.cwd(), 'queryRes.json')
    fs.writeFileSync(outputPath, JSON.stringify(result, null, 2), 'utf-8')
  } catch (err) {
    console.error('❌ Error fetching categories:', err.message)
  }
}

// eslint-disable-next-line no-unused-expressions
fetchData()

// [
//   {
//     _type: 'deviceImages',
//     imageXL: {
//       _type: 'image',
//       asset: {
//         _ref: 'image-6af30a5797fe4cbeef2c37860ecdf10c465095f6-100x100-svg',
//         _type: 'reference',
//       },
//     },
//     links: [],
//   }
// ]

// [
//   {
//     _type: 'deviceImages',
//     imageXL: {
//       _type: 'image',
//       asset: {
//         _ref: 'image-13e19d79ac61c117e9168f968448e13635daac39-100x100-svg',
//         _type: 'reference',
//       },
//     },
//     links: [],
//   }
// ]
