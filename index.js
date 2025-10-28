import { IS_RELATION } from "./config.js"
import { migrateCollection } from "./migration.js"
import { COLLECTION_ORDER, migration } from "./mapping.js"


/* ===========================
   Run migration over ordered collections
   =========================== */
async function runMigration() {
  console.log('Starting migration...')
  for (const collectionName of COLLECTION_ORDER) {
    if (!migration[collectionName]) {
      console.warn(`Skipping ${collectionName} - no mapping found in migration object.`)
      continue
    }
    await migrateCollection(collectionName, IS_RELATION)
  }
  console.log('Migration complete!')
}

/* Execute */
runMigration().catch((err) => {
  console.error('Fatal error during migration:', err)
  process.exit(1)
})