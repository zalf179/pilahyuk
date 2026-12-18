import mysql from 'mysql2/promise'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

// Muat .env untuk dev lokal (Docker sudah inject env via compose).
const __dirname = path.dirname(fileURLToPath(import.meta.url))
for (const envPath of [
  path.join(__dirname, '.env'),
  path.join(__dirname, '..', '.env'),
]) {
  if (fs.existsSync(envPath)) {
    process.loadEnvFile(envPath)
    break
  }
}

const {
  DB_HOST = 'localhost',
  DB_PORT = '3306',
  DB_USER = 'root',
  DB_PASSWORD = 'jusapelenak',
  DB_NAME = 'pilahyuk',
} = process.env

const baseConfig = {
  host: DB_HOST,
  port: Number(DB_PORT),
  user: DB_USER,
  password: DB_PASSWORD,
  waitForConnections: true,
  connectionLimit: 10,
  namedPlaceholders: true,
  // MySQL 8+ default auth (caching_sha2_password) needs this for non-TLS local/docker connections.
  allowPublicKeyRetrieval: process.env.DB_ALLOW_PUBLIC_KEY_RETRIEVAL !== 'false',
}

export const pool = mysql.createPool({
  ...baseConfig,
  database: DB_NAME,
})

export async function ensureDatabase(retries = 10, delayMs = 2000) {
  for (let i = 0; i < retries; i++) {
    try {
      const conn = await mysql.createConnection({
        host: DB_HOST,
        port: Number(DB_PORT),
        user: DB_USER,
        password: DB_PASSWORD,
        allowPublicKeyRetrieval: process.env.DB_ALLOW_PUBLIC_KEY_RETRIEVAL !== 'false',
      })
      await conn.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME.replace(/`/g, '')}\``)
      await conn.end()
      return
    } catch (err) {
      const left = retries - i - 1
      console.error(`[db] ensureDatabase failed (${left} retries left): ${err.message}`)
      if (left === 0) throw err
      await new Promise((r) => setTimeout(r, delayMs))
    }
  }
}

export async function pingWithRetry(retries = 10, delayMs = 2000) {
  for (let i = 0; i < retries; i++) {
    try {
      const conn = await pool.getConnection()
      await conn.ping()
      conn.release()
      return
    } catch (err) {
      const left = retries - i - 1
      console.error(`[db] connection failed (${left} retries left): ${err.message}`)
      if (left === 0) throw err
      await new Promise((r) => setTimeout(r, delayMs))
    }
  }
}
