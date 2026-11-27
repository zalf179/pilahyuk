import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Skeleton } from '../components/ui/Skeleton'
import { getById, getRelated } from '../lib/api'
import { jenisBadgeVariant } from '../lib/categoryStyle'
import type { Sampah } from '../types/sampah'
import { illustrationForName } from '../components/illustrations/getIllustration'

export function Detail() {
  const { id } = useParams()
  const [item, setItem] = useState<Sampah | null>(null)
  const [related, setRelated] = useState<Sampah[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetch = async () => {
      if (!id) return
      setLoading(true)
      setError(null)
      try {
        const numId = parseInt(id, 10)
        const data = await getById(numId)
        if (!data) {
          setError('Data sampah tidak ditemukan')
          setItem(null)
        } else {
          setItem(data)
          const rel = await getRelated(numId)
          setRelated(rel)
        }
      } catch {
        setError('Gagal memuat detail sampah')
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [id])

  if (loading) {
    return (
      <div className="flex flex-col gap-6">
        <Skeleton className="h-6 w-20 self-start" />
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-4 w-full" />
        <div className="grid gap-4">
          <Skeleton className="h-8 w-1/2" />
          <Skeleton className="h-8 w-1/2" />
          <Skeleton className="h-32 w-full" />
        </div>
      </div>
    )
  }

  if (error || !item) {
    return (
      <div className="flex flex-col items-start gap-4 py-12">
        <h1 className="font-heading text-2xl font-extrabold">Waduh, belum ada di sini</h1>
        <p className="text-[var(--color-text-muted)]">{error || 'Data tidak ditemukan'}</p>
        <Link to="/">
          <Button variant="outline">Kembali ke beranda</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-10">
      <Link
        to="/"
        className="self-start font-heading text-sm font-bold underline decoration-2 underline-offset-4 hover:decoration-[var(--color-accent)]"
      >
        ← Kembali
      </Link>

      {/* Kepala halaman: nama barang + ilustrasi */}
      <header className="flex flex-col gap-6 border-2 border-[var(--color-text)] bg-[var(--color-surface)] p-5 shadow-[4px_4px_0_0_var(--color-text)] rounded-xl sm:flex-row sm:items-center sm:p-7">
        <div className="w-28 shrink-0 sm:w-32">{illustrationForName(item.nama_sampah, 128)}</div>
        <div className="flex flex-col items-start gap-3">
          <Badge variant={jenisBadgeVariant(item.kategori)}>{item.kategori}</Badge>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight md:text-4xl">
            {item.nama_sampah}
          </h1>
          <p className="max-w-xl leading-relaxed text-[var(--color-text-muted)]">{item.deskripsi}</p>
        </div>
      </header>

      <main className="flex flex-col gap-8">
        {/* Info singkat */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border-2 border-[var(--color-text)] bg-[var(--color-surface)] p-5 shadow-[3px_3px_0_0_var(--color-text)]">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
              Material
            </h2>
            <p className="mt-2 font-heading text-lg font-bold">{item.material}</p>
          </div>

          <div className="rounded-xl border-2 border-[var(--color-text)] bg-[var(--color-surface)] p-5 shadow-[3px_3px_0_0_var(--color-text)]">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
              Daur ulang
            </h2>
            <p className="mt-2 font-heading text-lg font-bold">
              {item.dapat_didaur_ulang ? 'Bisa didaur ulang' : 'Tidak bisa didaur ulang'}
            </p>
          </div>
        </div>

        {/* Cara pengelolaan, dampak, tips */}
        <div className="flex flex-col gap-4">
          <section className="rounded-xl border-2 border-[var(--color-text)] bg-[var(--color-surface)] p-5 shadow-[3px_3px_0_0_var(--color-text)]">
            <h2 className="font-heading text-xl font-extrabold">Cara mengelolanya</h2>
            <p className="mt-3 whitespace-pre-line leading-relaxed">{item.cara_pengelolaan}</p>
          </section>

          <section className="rounded-xl border-2 border-[var(--color-text)] bg-[var(--color-surface)] p-5 shadow-[3px_3px_0_0_var(--color-text)]">
            <h2 className="font-heading text-xl font-extrabold">Kalau dibuang sembarangan</h2>
            <p className="mt-3 leading-relaxed text-[var(--color-text-muted)]">
              {item.dampak_lingkungan}
            </p>
          </section>

          <section className="rounded-xl border-2 border-[var(--color-text)] bg-[var(--color-surface)] p-5 shadow-[3px_3px_0_0_var(--color-text)]">
            <h2 className="font-heading text-xl font-extrabold">Tips tambahan</h2>
            <p className="mt-3 leading-relaxed text-[var(--color-text-muted)]">{item.tips}</p>
          </section>
        </div>

        {related.length > 0 && (
          <section className="flex flex-col gap-4">
            <h2 className="font-heading text-2xl font-extrabold">
              Sampah <span className="marker-bg">serupa</span>
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.id_sampah}
                  to={`/sampah/${r.id_sampah}`}
                  className="card-hover-lift flex flex-col gap-3 rounded-xl border-2 border-[var(--color-text)] bg-[var(--color-surface)] p-4 shadow-[3px_3px_0_0_var(--color-text)]"
                >
                  <div className="w-12">{illustrationForName(r.nama_sampah, 56)}</div>
                  <h3 className="font-heading text-base font-bold">{r.nama_sampah}</h3>
                  <p className="line-clamp-2 text-sm text-[var(--color-text-muted)]">{r.deskripsi}</p>
                  <Badge variant={jenisBadgeVariant(r.kategori)} className="self-start">
                    {r.kategori}
                  </Badge>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  )
}
