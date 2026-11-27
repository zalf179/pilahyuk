import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Sampah } from '../../types/sampah'
import { getPopular } from '../../lib/api'
import { ItemCard } from './ItemCard'

export function FrequentlySearched() {
  const [items, setItems] = useState<Sampah[]>([])

  useEffect(() => {
    getPopular(6).then(setItems)
  }, [])

  const [featured, ...rest] = items

  return (
    <section className="py-14 md:py-16">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="max-w-xl font-heading text-3xl font-extrabold tracking-tight md:text-4xl">
          Barang yang paling <span className="marker-bg">sering</span> dicari
        </h2>
        <Link
          to="/cari"
          className="font-heading text-sm font-bold underline decoration-2 underline-offset-4 hover:decoration-[var(--color-accent)]"
        >
          Lihat semua →
        </Link>
      </div>

      {/* Grid tidak seragam: satu kartu besar, sisanya kartu biasa */}
      <div
        className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 md:auto-rows-[minmax(160px,auto)]"
      >
        {featured && <ItemCard item={featured} featured className="col-span-2 md:row-span-2" />}
        {rest.map((item, i) => (
          <ItemCard
            key={item.id_sampah}
            item={item}
            className={i === rest.length - 1 ? 'col-span-2 md:col-span-1' : undefined}
          />
        ))}
      </div>
    </section>
  )
}
