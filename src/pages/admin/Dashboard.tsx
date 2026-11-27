import { useEffect, useState } from 'react'
import { countByKategori } from '../../lib/api'
import { sampahList } from '../../data/mockData'

export function AdminDashboard() {
  const [counts, setCounts] = useState<Record<string, number>>({})
  const total = sampahList.length

  useEffect(() => {
    countByKategori().then(setCounts)
  }, [])

  const categories = ['Organik', 'Anorganik', 'B3', 'Residu']
  const maxCount = Math.max(total, 1)

  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col gap-4">
        <h1 className="text-2xl font-heading font-bold text-[var(--color-text)] tracking-tighter">
          Dashboard Admin
        </h1>
        <p className="text-sm text-[var(--color-text-muted)]">
          {/* TODO: Tambahkan autentikasi/login di tahap backend */}
          Statistik data sampah (mock data lokal).
        </p>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="flex flex-col gap-2 p-5 border border-[var(--color-border)]/50 rounded-[var(--radius-lg)] bg-[var(--color-surface)]/50 backdrop-blur">
          <span className="text-xs text-[var(--color-text-muted)] uppercase tracking-wider">Total Data</span>
          <span className="text-3xl font-heading font-bold text-[var(--color-text)]">{total}</span>
        </div>
        {categories.map((cat) => (
          <div key={cat} className="flex flex-col gap-2 p-5 border border-[var(--color-border)]/50 rounded-[var(--radius-lg)] bg-[var(--color-surface)]/50 backdrop-blur">
            <span className="text-xs text-[var(--color-text-muted)] uppercase tracking-wider">{cat}</span>
            <span className="text-3xl font-heading font-bold text-[var(--color-text)]">{counts[cat] || 0}</span>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-heading font-semibold text-[var(--color-text)]">Distribusi per Kategori</h2>
        <div className="p-5 border border-[var(--color-border)]/50 rounded-[var(--radius-lg)] bg-[var(--color-surface)]/50 backdrop-blur">
          <div className="flex flex-col gap-4">
            {categories.map((cat) => {
              const count = counts[cat] || 0
              const pct = Math.round((count / maxCount) * 100)
              return (
                <div key={cat} className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[var(--color-text)]">{cat}</span>
                    <span className="text-[var(--color-text-muted)]">{count} ({pct}%)</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-[var(--color-surface-2)]/50 overflow-hidden">
                    <div
                      className="h-full bg-[var(--color-accent)] transition-[width] duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}