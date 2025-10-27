import {createClient} from '@sanity/client'
import {
  SANITY_PROJECT_ID,
  SANITY_DATASET,
  SANITY_TOKEN,
} from './config.js'

/* ===========================
   Init Sanity client
   =========================== */
export const client = createClient({
  projectId: SANITY_PROJECT_ID,
  dataset: SANITY_DATASET,
  token: SANITY_TOKEN,
  useCdn: false,
  apiVersion: '2025-01-01',
})