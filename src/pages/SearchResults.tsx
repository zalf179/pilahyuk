import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Select } from '../components/ui/Select'
import { Checkbox } from '../components/ui/Checkbox'
import { Skeleton } from '../components/ui/Skeleton'
import { gsap, useGSAP } from '../lib/gsap'
import { search } from '../lib/api'
import type { Sampah } from '../types/sampah'
import { useDebounce } from '../hooks/useDebounce'
import { illustrationForName } from '../components/illustrations/getIllustration'
import { jenisBadgeVariant } from '../lib/categoryStyle'

export function SearchResults() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') || '')
  const debouncedQuery = useDebounce(query, 300)
  const [kategori, setKategori] = useState<string>(searchParams.get('kategori') || '')
  const [bisaDaurUlang, setBisaDaurUlang] = useState<boolean | null>(null)
  const [results, setResults] = useState<Sampah[]>([])
  // `display` = daftar yang sedang tampil, supaya hasil lama bisa dianimasikan keluar
  const [display, setDisplay] = useState<Sampah[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setSearchParams({
      q: query,
      ...(kategori && { kategori }),
      ...(bisaDaurUlang !== null && { daur: bisaDaurUlang ? '1' : '0' }),
    })
  }, [query, kategori, bisaDaurUlang, setSearchParams])

  useEffect(() => {
    const fetch = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await search(debouncedQuery, kategori || undefined, bisaDaurUlang ?? undefined)
        setResults(res)
      } catch {
        setError('Gagal memuat hasil pencarian')
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [debouncedQuery, kategori, bisaDaurUlang])

  useEffect(() => {
    if (!loading) setDisplay(results)
  }, [loading, results])

  // Keluar: hasil lama memudar saat pencarian baru dimulai
  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('[data-result-card]')
        if (!loading || !cards.length) return

        gsap.to(cards, {
          opacity: 0,
          y: -12,
          duration: 0.2,
          stagger: 0.02,
          overwrite: true,
        })
      })

      return () => mm.revert()
    },
    { scope: listRef, dependencies: [loading] },
  )

  // Masuk: kartu hasil baru fade-up berurutan
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('[data-result-card]')
        if (!cards.length) return
        gsap.fromTo(
          cards,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: 'power3.out',
            stagger: 0.05,
            overwrite: true,
            clearProps: 'transform,opacity',
          },
        )
      })
      return () => mm.revert()
    },
    { scope: listRef, dependencies: [display] },
  )

  const highlight = (text: string, term: string) => {
    if (!term) return text
    const regex = new RegExp(`(${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi')
    return text.split(regex).map((part, i) =>
      i % 2 === 1 ? (
        <mark key={i} className="bg-[var(--color-accent)] text-[var(--color-text)] px-0.5 rounded-sm">
          {part}
        </mark>
      ) : (
        part
      ),
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col gap-4">
        <h1 className="font-heading text-2xl font-extrabold md:text-3xl">
          Hasil pencarian {query ? <span className="marker-bg">“{query}”</span> : 'semua sampah'}
        </h1>

        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="flex w-full items-center overflow-hidden rounded-xl border-2 border-[var(--color-text)] bg-[var(--color-surface)] md:max-w-md">
            <span className="pl-4 text-[var(--color-text-muted)]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </span>
            <label htmlFor="search-input" className="sr-only">
              Cari sampah
            </label>
            <input
              type="text"
              id="search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama barang, material, atau deskripsi"
              className="w-full bg-transparent py-3 pl-3 pr-4 text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/80 focus:outline-none"
              aria-label="Kata kunci pencarian"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Select value={kategori} onChange={(e) => setKategori(e.target.value)} aria-label="Filter kategori">
              <option value="">Semua kategori</option>
              <option value="Organik">Organik</option>
              <option value="Anorganik">Anorganik</option>
              <option value="B3">B3</option>
              <option value="Residu">Residu</option>
            </Select>
            <Checkbox
              checked={bisaDaurUlang === true}
              onChange={(e) => setBisaDaurUlang(e.target.checked ? true : null)}
              label="Bisa didaur ulang"
            />
          </div>
        </div>

        {loading && display.length > 0 && (
          <p className="text-sm text-[var(--color-text-muted)]">Mencari ulang…</p>
        )}
      </section>

      <section ref={listRef} className="flex flex-col gap-3">
        {loading && display.length === 0 && (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-28 w-full" />
            ))}
          </div>
        )}

        {error && <p className="text-sm text-[var(--color-b3)]">{error}</p>}

        {!loading && !error && display.length === 0 && (
          <div className="flex flex-col items-start gap-4 py-10">
            <h2 className="font-heading text-xl font-bold">Belum ada yang cocok</h2>
            <p className="text-[var(--color-text-muted)]">
              Coba kata kunci lain, atau mulai dari yang ini:
            </p>
            <div className="flex flex-wrap gap-2">
              {['botol plastik', 'kaleng', 'baterai', 'kardus'].map((sug) => (
                <Button key={sug} variant="outline" size="sm" onClick={() => setQuery(sug)}>
                  {sug}
                </Button>
              ))}
            </div>
          </div>
        )}

        {display.length > 0 && (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {display.map((item) => (
              <Link
                key={item.id_sampah}
                data-result-card
                to={`/sampah/${item.id_sampah}`}
                className="card-hover-lift flex gap-4 rounded-xl border-2 border-[var(--color-text)] bg-[var(--color-surface)] p-4 shadow-[3px_3px_0_0_var(--color-text)]"
              >
                <div className="w-12 shrink-0 self-start">
                  {illustrationForName(item.nama_sampah, 56)}
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-heading text-base font-bold">
                      {highlight(item.nama_sampah, debouncedQuery)}
                    </h3>
                    <Badge variant={jenisBadgeVariant(item.kategori)}>{item.kategori}</Badge>
                  </div>
                  <p className="text-sm text-[var(--color-text-muted)]">
                    {highlight(item.deskripsi, debouncedQuery)}
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)]/80">Material: {item.material}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
