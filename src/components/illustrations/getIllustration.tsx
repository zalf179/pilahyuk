import type { ReactElement } from 'react'
import { Banana, PlasticBottle, Battery, Cardboard, NeonLamp, FoodContainer, DryLeaf, UsedDiaper } from './HeroItems'
import { Tissue, Can } from './FrequentlyItems'

/**
 * Pilih ilustrasi SVG berdasarkan nama sampah.
 * Dipakai bersama oleh kartu, hasil pencarian, dan halaman detail
 * supaya satu barang selalu bergambar sama di seluruh situs.
 *
 * @param size perkiraan lebar dalam px (dipakai sebagai fallback intrinsik;
 * ukuran sebenarnya ditentukan oleh pembungkusnya)
 */
export function illustrationForName(nama: string, size = 48, className?: string): ReactElement | null {
  const n = nama.toLowerCase()
  const props = { width: size, height: size, className }

  if (n.includes('pisang') || n.includes('kulit buah')) return <Banana {...props} />
  if (n.includes('botol') || n.includes('plastik') || n.includes('pet')) return <PlasticBottle {...props} />
  if (n.includes('kaleng') || n.includes('aluminium')) return <Can {...props} />
  if (n.includes('lampu neon') || n.includes('neon')) return <NeonLamp {...props} />
  if (n.includes('styrofoam') || n.includes('styro fo')) return <FoodContainer {...props} />
  if (n.includes('daun kering') || n.includes('dry leaf')) return <DryLeaf {...props} />
  if (n.includes('popok') || n.includes('diaper')) return <UsedDiaper {...props} />
  if (n.includes('baterai')) return <Battery {...props} />
  if (n.includes('tisu')) return <Tissue {...props} />
  if (n.includes('kardus') || n.includes('karton')) return <Cardboard {...props} />
  // No generic placeholder: leave unprovided item illustrations empty.
  return null
}
