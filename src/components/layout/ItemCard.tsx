import { Link } from 'react-router-dom'
import type { Sampah } from '../../types/sampah'
import { kategoriStyle } from '../../lib/categoryStyle'
import { cn } from '../../lib/utils'
import { illustrationForName } from '../illustrations/getIllustration'

type ItemCardProps = {
  item: Sampah
  featured?: boolean
  className?: string
}

function KategoriBadge({ kategori, className }: { kategori: Sampah['kategori']; className?: string }) {
  const style = kategoriStyle[kategori]
  return (
    <span
      className={cn('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold', className)}
      style={{ backgroundColor: style.bg, color: style.fg }}
    >
      {style.label}
    </span>
  )
}

/**
 * Kartu barang. `featured` membuat versi besar dengan ilustrasi lebih besar —
 * dipakai sekali di antara kartu biasa supaya gridnya tidak seragam.
 */
export function ItemCard({ item, featured = false, className }: ItemCardProps) {
  const style = kategoriStyle[item.kategori]

  if (featured) {
    return (
      <Link
        to={`/sampah/${item.id_sampah}`}
        data-item-card
        className={cn(
          'card-hover-lift group relative flex flex-col justify-between overflow-hidden rounded-xl border-2 border-[var(--color-text)] p-5 shadow-[4px_4px_0_0_var(--color-text)] sm:p-7',
          className,
        )}
        style={{ backgroundColor: style.soft }}
      >
        <span
          className="absolute right-4 top-4 inline-flex items-center rounded-full px-3 py-1 text-xs font-bold"
          style={{ backgroundColor: style.bg, color: style.fg }}
        >
          {style.label}
        </span>

        <div className="flex h-32 items-center transition-transform duration-300 group-hover:-rotate-2 sm:h-40">
          {illustrationForName(item.nama_sampah, 144, 'h-full w-auto')}
        </div>

        <div className="mt-4 flex flex-col gap-2">
          <h3 className="text-balance font-heading text-xl font-extrabold leading-tight sm:text-2xl">
            {item.nama_sampah}
          </h3>
          <p className="max-w-md text-sm leading-relaxed text-[var(--color-text)]/80 sm:text-base">
            {item.deskripsi}
          </p>
          <span className="mt-1 font-heading text-sm font-bold underline decoration-2 underline-offset-4">
            Lihat cara pilahnya →
          </span>
        </div>
      </Link>
    )
  }

  return (
    <Link
      to={`/sampah/${item.id_sampah}`}
      data-item-card
      className={cn(
        'card-hover-lift group relative flex flex-col gap-3 overflow-hidden rounded-xl border-2 border-[var(--color-text)] bg-[var(--color-surface)] p-4 shadow-[3px_3px_0_0_var(--color-text)]',
        className,
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex h-12 shrink-0 items-center transition-transform duration-300 group-hover:rotate-2 sm:h-14">
          {illustrationForName(item.nama_sampah, 56, 'h-full w-auto')}
        </div>
        <KategoriBadge kategori={item.kategori} />
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="text-balance font-heading text-sm font-bold leading-snug sm:text-base">
          {item.nama_sampah}
        </h3>
        <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
          {item.deskripsi}
        </p>
      </div>

      {/* pita warna kategori di kaki kartu */}
      <span
        className="absolute bottom-0 left-0 h-1.5 w-full"
        style={{ backgroundColor: style.bg }}
        aria-hidden="true"
      />
    </Link>
  )
}
