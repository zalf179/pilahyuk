import express from 'express'
import cors from 'cors'
import { pool, pingWithRetry, ensureDatabase } from './db.js'
import { migrateAndSeed } from './seed.js'

const app = express()
const PORT = Number(process.env.PORT || 3001)

app.use(cors())
app.use(express.json())

function normalize(row) {
  if (!row) return row
  return { ...row, dapat_didaur_ulang: Boolean(row.dapat_didaur_ulang) }
}

function isValidKategori(k) {
  return ['Organik', 'Anorganik', 'B3', 'Residu'].includes(k)
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

// List + search + filter
app.get('/api/sampah', async (req, res, next) => {
  try {
    const { q, kategori, bisaDaurUlang, sortBy, sortOrder, page, pageSize, limit } = req.query

    const where = []
    const params = []

    if (q && String(q).trim()) {
      const like = `%${String(q).toLowerCase()}%`
      where.push('(LOWER(nama_sampah) LIKE ? OR LOWER(material) LIKE ? OR LOWER(deskripsi) LIKE ?)')
      params.push(like, like, like)
    }

    if (kategori && isValidKategori(String(kategori))) {
      where.push('kategori = ?')
      params.push(String(kategori))
    }

    if (bisaDaurUlang === 'true' || bisaDaurUlang === 'false') {
      where.push('dapat_didaur_ulang = ?')
      params.push(bisaDaurUlang === 'true' ? 1 : 0)
    }

    const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : ''

    const allowedSort = { nama: 'nama_sampah', kategori: 'kategori' }
    const sortCol = allowedSort[String(sortBy)] || null
    const order = String(sortOrder).toLowerCase() === 'desc' ? 'DESC' : 'ASC'
    const orderSql = sortCol ? `ORDER BY ${sortCol} ${order}` : 'ORDER BY id_sampah ASC'

    const [countRows] = await pool.query(`SELECT COUNT(*) AS total FROM sampah ${whereSql}`, params)
    const total = Number(countRows[0].total)

    const pageNum = Math.max(1, Number(page) || 1)
    const pageSizeNum = Math.max(1, Math.min(100, Number(pageSize) || Number(limit) || total || 10))
    const offset = (pageNum - 1) * pageSizeNum

    const [rows] = await pool.query(
      `SELECT * FROM sampah ${whereSql} ${orderSql} LIMIT ? OFFSET ?`,
      [...params, pageSizeNum, offset],
    )

    res.json({ items: rows.map(normalize), total })
  } catch (err) {
    next(err)
  }
})

app.get('/api/sampah/popular', async (req, res, next) => {
  try {
    const limit = Math.max(1, Math.min(50, Number(req.query.limit) || 6))
    const [rows] = await pool.query('SELECT * FROM sampah ORDER BY id_sampah ASC LIMIT ?', [limit])
    res.json(rows.map(normalize))
  } catch (err) {
    next(err)
  }
})

app.get('/api/sampah/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id)
    if (!Number.isFinite(id)) return res.status(400).json({ error: 'Invalid id' })
    const [rows] = await pool.query('SELECT * FROM sampah WHERE id_sampah = ? LIMIT 1', [id])
    if (!rows.length) return res.status(404).json({ error: 'Not found' })
    res.json(normalize(rows[0]))
  } catch (err) {
    next(err)
  }
})

app.get('/api/sampah/:id/related', async (req, res, next) => {
  try {
    const id = Number(req.params.id)
    const limit = Math.max(1, Math.min(20, Number(req.query.limit) || 3))
    if (!Number.isFinite(id)) return res.status(400).json({ error: 'Invalid id' })

    const [currentRows] = await pool.query('SELECT kategori FROM sampah WHERE id_sampah = ? LIMIT 1', [id])
    if (!currentRows.length) return res.json([])

    const kategori = currentRows[0].kategori
    const [rows] = await pool.query(
      'SELECT * FROM sampah WHERE kategori = ? AND id_sampah <> ? ORDER BY id_sampah ASC LIMIT ?',
      [kategori, id, limit],
    )
    res.json(rows.map(normalize))
  } catch (err) {
    next(err)
  }
})

// Create
app.post('/api/sampah', async (req, res, next) => {
  try {
    const b = req.body || {}
    const required = ['nama_sampah', 'kategori', 'material', 'cara_pengelolaan', 'dampak_lingkungan', 'tips', 'deskripsi']
    for (const k of required) {
      if (!b[k] || typeof b[k] !== 'string') return res.status(400).json({ error: `Field "${k}" is required` })
    }
    if (!isValidKategori(b.kategori)) return res.status(400).json({ error: 'Invalid kategori' })

    const [result] = await pool.query(
      `INSERT INTO sampah (nama_sampah, kategori, material, dapat_didaur_ulang, cara_pengelolaan, dampak_lingkungan, tips, deskripsi)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        b.nama_sampah,
        b.kategori,
        b.material,
        b.dapat_didaur_ulang ? 1 : 0,
        b.cara_pengelolaan,
        b.dampak_lingkungan,
        b.tips,
        b.deskripsi,
      ],
    )
    const [rows] = await pool.query('SELECT * FROM sampah WHERE id_sampah = ?', [result.insertId])
    res.status(201).json(normalize(rows[0]))
  } catch (err) {
    next(err)
  }
})

// Update
app.put('/api/sampah/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id)
    if (!Number.isFinite(id)) return res.status(400).json({ error: 'Invalid id' })
    const [existing] = await pool.query('SELECT * FROM sampah WHERE id_sampah = ?', [id])
    if (!existing.length) return res.status(404).json({ error: 'Not found' })

    const current = existing[0]
    const b = req.body || {}
    const nextRow = {
      nama_sampah: b.nama_sampah ?? current.nama_sampah,
      kategori: b.kategori ?? current.kategori,
      material: b.material ?? current.material,
      dapat_didaur_ulang:
        typeof b.dapat_didaur_ulang === 'boolean' ? (b.dapat_didaur_ulang ? 1 : 0) : current.dapat_didaur_ulang,
      cara_pengelolaan: b.cara_pengelolaan ?? current.cara_pengelolaan,
      dampak_lingkungan: b.dampak_lingkungan ?? current.dampak_lingkungan,
      tips: b.tips ?? current.tips,
      deskripsi: b.deskripsi ?? current.deskripsi,
    }
    if (!isValidKategori(nextRow.kategori)) return res.status(400).json({ error: 'Invalid kategori' })

    await pool.query(
      `UPDATE sampah SET nama_sampah=?, kategori=?, material=?, dapat_didaur_ulang=?, cara_pengelolaan=?, dampak_lingkungan=?, tips=?, deskripsi=? WHERE id_sampah=?`,
      [
        nextRow.nama_sampah,
        nextRow.kategori,
        nextRow.material,
        nextRow.dapat_didaur_ulang,
        nextRow.cara_pengelolaan,
        nextRow.dampak_lingkungan,
        nextRow.tips,
        nextRow.deskripsi,
        id,
      ],
    )
    const [rows] = await pool.query('SELECT * FROM sampah WHERE id_sampah = ?', [id])
    res.json(normalize(rows[0]))
  } catch (err) {
    next(err)
  }
})

// Delete
app.delete('/api/sampah/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id)
    if (!Number.isFinite(id)) return res.status(400).json({ error: 'Invalid id' })
    const [result] = await pool.query('DELETE FROM sampah WHERE id_sampah = ?', [id])
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Not found' })
    res.json({ ok: true })
  } catch (err) {
    next(err)
  }
})

app.use((err, _req, res, _next) => {
  console.error(err)
  res.status(500).json({ error: 'Internal server error' })
})

async function start() {
  await ensureDatabase()
  await pingWithRetry()
  await migrateAndSeed()
  app.listen(PORT, () => {
    console.log(`[server] listening on http://localhost:${PORT}`)
  })
}

start().catch((err) => {
  console.error('[server] failed to start:', err)
  process.exit(1)
})
