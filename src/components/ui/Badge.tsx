import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'
import { kategoriStyle } from '../../lib/categoryStyle'
import type { KategoriSampah } from '../../types/sampah'

type Variant = 'default' | 'organic' | 'anorganik' | 'b3' | 'residu'

type BadgeProps = {
  variant?: Variant
  children: ReactNode
  className?: string
}

const variantKategori: Record<Variant, KategoriSampah | null> = {
  default: null,
  organic: 'Organik',
  anorganik: 'Anorganik',
  b3: 'B3',
  residu: 'Residu',
}

/**
 * Label kategori. Warna mengikuti kategoriStyle (sama seperti kartu &
 * ilustrasi) dan teksnya dipilih supaya kontras WCAG AA.
 */
export function Badge({ variant = 'default', children, className }: BadgeProps) {
  const kategori = variantKategori[variant]
  const style = kategori ? kategoriStyle[kategori] : undefined

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border-2 border-[var(--color-text)] px-3 py-1 text-xs font-semibold',
        !style && 'bg-[var(--color-surface-2)] text-[var(--color-text)]',
        className,
      )}
      style={style ? { backgroundColor: style.bg, color: style.fg } : undefined}
    >
      {children}
    </span>
  )
}
