import { Link } from 'react-router-dom'
import type { ComponentType } from 'react'
import type { KategoriSampah } from '../../types/sampah'
import { kategoriStyle } from '../../lib/categoryStyle'
import { OrganicBin, AnorganikBin, B3Bin, ResiduBin } from '../illustrations/WasteBins'

type Bento = {
  kategori: KategoriSampah
  blurb: string
  bin: ComponentType<{ width?: number; height?: number; className?: string }>
  span: string
  big?: boolean
}

const CATEGORIES: Bento[] = [
  {
    kategori: 'Organik',
    blurb: 'Sisa makan, kulit buah, daun. Semuanya bisa jadi kompos di rumah.',
    bin: OrganicBin,
    span: 'col-span-2 row-span-2',
    big: true,
  },
  {
    kategori: 'Anorganik',
    blurb: 'Plastik, kertas, logam. Masih bernilai kalau dipilah dulu.',
    bin: AnorganikBin,
    span: 'col-span-1 row-span-1',
  },
  {
    kategori: 'B3',
    blurb: 'Baterai, lampu, elektronik kecil. Jangan dicampur sampah biasa.',
    bin: B3Bin,
    span: 'col-span-1 row-span-2',
  },
  {
    kategori: 'Residu',
    blurb: 'Sisanya yang nggak bisa didaur ulang. Bungkus rapat, buang ke TPA.',
    bin: ResiduBin,
    span: 'col-span-1 row-span-1',
  },
]

export function CategoryBento() {
  return (
    <section className="py-14 md:py-16">
      <div className="mb-8 max-w-2xl">
        <h2 className="font-heading text-3xl font-extrabold tracking-tight md:text-4xl">
          Empat tempat sampah, <span className="marker-bg">empat</span> isi berbeda
        </h2>
        <p className="mt-3 text-[var(--color-text-muted)]">
          Kenali warnanya dulu. Setelah hafal, milah sampah jadi kebiasaan lima detik.
        </p>
      </div>

      <div
        className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 md:auto-rows-[minmax(140px,auto)]"
      >
        {CATEGORIES.map((cat) => {
          const style = kategoriStyle[cat.kategori]
          const Bin = cat.bin
          return (
            <Link
              key={cat.kategori}
              to={`/cari?kategori=${cat.kategori}`}
              className={`${cat.span} card-hover-lift group relative flex min-h-[164px] flex-col overflow-hidden rounded-xl border-2 border-[var(--color-text)] p-4 shadow-[3px_3px_0_0_var(--color-text)] md:min-h-[188px] md:p-5 ${
                cat.big ? '' : 'bg-[var(--color-surface)]'
              }`}
              style={cat.big ? { backgroundColor: style.soft } : undefined}
            >
              {/* Teks selalu di atas, tidak pernah tertimpa ilustrasi */}
              <div className="flex flex-col gap-1.5">
                <h3 className="font-heading text-lg font-extrabold md:text-xl">
                  {style.label}
                </h3>
                <p
                  className={`text-xs leading-relaxed text-[var(--color-text)]/75 md:text-sm ${
                    cat.big ? 'max-w-xs' : ''
                  }`}
                >
                  {cat.blurb}
                </p>
              </div>

              {/* Ilustrasi di bawah teks, menempel ke dasar kartu (mt-auto) */}
              <div
                className={`mt-auto flex pt-3 transition-transform duration-300 group-hover:-rotate-2 ${
                  cat.big ? 'justify-center' : 'justify-end'
                }`}
              >
                {cat.big ? (
                  <Bin className="h-auto w-24 sm:w-28 md:w-32" />
                ) : (
                  <Bin className="h-14 w-auto md:h-16" />
                )}
              </div>

              <span
                className="absolute bottom-0 left-0 h-1.5 w-full"
                style={{ backgroundColor: style.bg }}
                aria-hidden="true"
              />
            </Link>
          )
        })}
      </div>
    </section>
  )
}
