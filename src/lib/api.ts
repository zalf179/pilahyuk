import type { Sampah } from '../types/sampah'

const BASE = import.meta.env.VITE_API_URL || '/api'

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) },
    ...init,
  })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`API ${res.status} ${res.statusText}${text ? `: ${text}` : ''}`)
  }
  return res.json() as Promise<T>
}

export type ListOptions = {
  q?: string
  kategori?: string
  bisaDaurUlang?: boolean
  sortBy?: 'nama' | 'kategori'
  sortOrder?: 'asc' | 'desc'
  page?: number
  pageSize?: number
}

function buildQuery(params: Record<string, string | number | boolean | undefined>) {
  const sp = new URLSearchParams()
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined || v === '') continue
    sp.set(k, String(v))
  }
  const s = sp.toString()
  return s ? `?${s}` : ''
}

export async function getAll(options: ListOptions = {}): Promise<{ items: Sampah[]; total: number }> {
  const query = buildQuery({
    q: options.q,
    kategori: options.kategori,
    bisaDaurUlang: options.bisaDaurUlang,
    sortBy: options.sortBy,
    sortOrder: options.sortOrder,
    page: options.page,
    pageSize: options.pageSize,
  })
  return request<{ items: Sampah[]; total: number }>(`/sampah${query}`)
}

export async function search(q: string, kategori?: string, bisaDaurUlang?: boolean): Promise<Sampah[]> {
  const query = buildQuery({ q, kategori, bisaDaurUlang, page: 1, pageSize: 100 })
  const data = await request<{ items: Sampah[]; total: number }>(`/sampah${query}`)
  return data.items
}

export async function getById(id: number): Promise<Sampah | undefined> {
  try {
    return await request<Sampah>(`/sampah/${id}`)
  } catch (err) {
    if (err instanceof Error && err.message.includes('404')) return undefined
    throw err
  }
}

export async function getRelated(id: number, limit = 3): Promise<Sampah[]> {
  return request<Sampah[]>(`/sampah/${id}/related${buildQuery({ limit })}`)
}

export async function create(payload: Omit<Sampah, 'id_sampah'>): Promise<Sampah> {
  return request<Sampah>('/sampah', { method: 'POST', body: JSON.stringify(payload) })
}

export async function update(id: number, payload: Partial<Omit<Sampah, 'id_sampah'>>): Promise<Sampah | undefined> {
  try {
    return await request<Sampah>(`/sampah/${id}`, { method: 'PUT', body: JSON.stringify(payload) })
  } catch (err) {
    if (err instanceof Error && err.message.includes('404')) return undefined
    throw err
  }
}

export async function remove(id: number): Promise<boolean> {
  try {
    await request<{ ok: boolean }>(`/sampah/${id}`, { method: 'DELETE' })
    return true
  } catch (err) {
    if (err instanceof Error && err.message.includes('404')) return false
    throw err
  }
}

export async function countByKategori(): Promise<Record<string, number>> {
  const data = await getAll({ pageSize: 100 })
  return data.items.reduce<Record<string, number>>((acc, item) => {
    acc[item.kategori] = (acc[item.kategori] || 0) + 1
    return acc
  }, {})
}

export async function getPopular(limit = 6): Promise<Sampah[]> {
  return request<Sampah[]>(`/sampah/popular${buildQuery({ limit })}`)
}
