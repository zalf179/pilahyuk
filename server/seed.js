import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { pool } from './db.js'
import { sampahList } from './seed-data.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export async function migrateAndSeed() {
  const schemaPath = path.join(__dirname, 'schema.sql')
  const schema = fs.readFileSync(schemaPath, 'utf8')
  await pool.query(schema)

  const [existing] = await pool.query('SELECT id_sampah FROM sampah')
  const existingIds = new Set(existing.map((r) => Number(r.id_sampah)))
  const missing = sampahList.filter((s) => !existingIds.has(s.id_sampah))

  if (missing.length === 0) {
    console.log(`[seed] skip: all ${sampahList.length} seed items already exist`)
    return { seeded: false, total: existing.length }
  }

  const values = missing.map((s) => [
    s.id_sampah,
    s.nama_sampah,
    s.kategori,
    s.material,
    s.dapat_didaur_ulang ? 1 : 0,
    s.cara_pengelolaan,
    s.dampak_lingkungan,
    s.tips,
    s.deskripsi,
  ])

  await pool.query(
    `INSERT INTO sampah
      (id_sampah, nama_sampah, kategori, material, dapat_didaur_ulang, cara_pengelolaan, dampak_lingkungan, tips, deskripsi)
     VALUES ?`,
    [values],
  )

  console.log(`[seed] inserted ${values.length} new rows into "sampah" (total now ${existing.length + values.length})`)
  return { seeded: true, total: existing.length + values.length }
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
if (isMain) {
  migrateAndSeed()
    .then(() => pool.end())
    .catch((err) => {
      console.error('[seed] failed:', err)
      pool.end().finally(() => process.exit(1))
    })
}
