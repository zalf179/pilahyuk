import { sampahList } from '../data/mockData'
import type { Sampah } from '../types/sampah'

let data: Sampah[] = [...sampahList]

export type ListOptions = {
  q?: string
  kategori?: string
  bisaDaurUlang?: boolean
  sortBy?: 'nama' | 'kategori'
  sortOrder?: 'asc' | 'desc'
  page?: number
  pageSize?: number
}

export async function getAll(options: ListOptions = {}): Promise<{ items: Sampah[]; total: number }> {
  let result = [...data]

  if (options.q) {
    const q = options.q.toLowerCase()
    result = result.filter(
      (item) =>
        item.nama_sampah.toLowerCase().includes(q) ||
        item.material.toLowerCase().includes(q) ||
        item.deskripsi.toLowerCase().includes(q),
    )
  }

  if (options.kategori) {
    result = result.filter((item) => item.kategori === options.kategori)
  }

  if (typeof options.bisaDaurUlang === 'boolean') {
    result = result.filter((item) => item.dapat_didaur_ulang === options.bisaDaurUlang)
  }

  if (options.sortBy) {
    result.sort((a, b) => {
      const key = options.sortBy! as keyof Sampah
      const aVal = String(a[key]).toLowerCase()
      const bVal = String(b[key]).toLowerCase()
      if (aVal < bVal) return options.sortOrder === 'desc' ? 1 : -1
      if (aVal > bVal) return options.sortOrder === 'desc' ? -1 : 1
      return 0
    })
  }

  const total = result.length
  const page = options.page ?? 1
  const pageSize = options.pageSize ?? 10
  const start = (page - 1) * pageSize
  const items = result.slice(start, start + pageSize)

  return { items, total }
}

export async function search(q: string, kategori?: string, bisaDaurUlang?: boolean): Promise<Sampah[]> {
  let result = [...data]
  if (q) {
    const query = q.toLowerCase()
    result = result.filter(
      (item) =>
        item.nama_sampah.toLowerCase().includes(query) ||
        item.material.toLowerCase().includes(query) ||
        item.deskripsi.toLowerCase().includes(query),
    )
  }
  if (kategori) {
    result = result.filter((item) => item.kategori === kategori)
  }
  if (typeof bisaDaurUlang === 'boolean') {
    result = result.filter((item) => item.dapat_didaur_ulang === bisaDaurUlang)
  }
  return result
}

export async function getById(id: number): Promise<Sampah | undefined> {
  return data.find((item) => item.id_sampah === id)
}

export async function getRelated(id: number, limit = 3): Promise<Sampah[]> {
  const item = await getById(id)
  if (!item) return []
  return data
    .filter((s) => s.id_sampah !== id && s.kategori === item.kategori)
    .slice(0, limit)
}

export async function create(payload: Omit<Sampah, 'id_sampah'>): Promise<Sampah> {
  const newId = data.length ? Math.max(...data.map((d) => d.id_sampah)) + 1 : 1
  const newItem: Sampah = { ...payload, id_sampah: newId }
  data = [...data, newItem]
  return newItem
}

export async function update(id: number, payload: Partial<Omit<Sampah, 'id_sampah'>>): Promise<Sampah | undefined> {
  const idx = data.findIndex((item) => item.id_sampah === id)
  if (idx === -1) return undefined
  data[idx] = { ...data[idx], ...payload }
  return data[idx]
}

export async function remove(id: number): Promise<boolean> {
  const idx = data.findIndex((item) => item.id_sampah === id)
  if (idx === -1) return false
  data = data.filter((item) => item.id_sampah !== id)
  return true
}

export async function countByKategori(): Promise<Record<string, number>> {
  return data.reduce<Record<string, number>>((acc, item) => {
    acc[item.kategori] = (acc[item.kategori] || 0) + 1
    return acc
  }, {})
}

export async function getPopular(limit = 6): Promise<Sampah[]> {
  return data.slice(0, limit)
}
