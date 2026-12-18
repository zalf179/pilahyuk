import type { ReactElement } from 'react'

import { Battery, UsedDiaper } from './HeroItems'

import bananaImg from '../../assets/banana-flaticon.png'
import plasticBottleImg from '../../assets/plastic-bottle.png'
import canImg from '../../assets/can.png'
import neonImg from '../../assets/neon.png'
import styrofoamImg from '../../assets/food-container.png'
import dryLeafImg from '../../assets/dry-leaf.png'
import tissueImg from '../../assets/used-tissue.png'
import boxImg from '../../assets/box.png'
import sisaNasiImg from '../../assets/Leftover_Rice_Alert_Bowl.png'
import kulitTelurImg from '../../assets/Cute_Broken_Eggshelle_Sticker.png'
import ampasKopiImg from '../../assets/Spilled_Coffee_Grounds_Sticker.png'
import kulitJerukImg from '../../assets/Cartoon_Orange_Peel_Sticker.png'
import rantingKayuImg from '../../assets/Cartoon_Branches_and_Leaves_Sticker.png'
import kertasImg from '../../assets/Crumpled_Paper_Notes_Stack.png'
import botolKacaImg from '../../assets/Broken_Green_Glass_Bottle.png'
import kalengMakananImg from '../../assets/Crushed_Tomato_Can_Icon.png'
import obatKedaluwarsaImg from '../../assets/Expired_Medicine_Waste_Sticker.png'
import kalengSemprotImg from '../../assets/Cartoon_Bug_Spray_Can_Spraying_Mist.png'
import chargerRusakImg from '../../assets/Damaged_Charger_and_Frayed_Cable_Sticker.png'
import puntungRokokImg from '../../assets/Crushed_Cigarette_Butt_Sticker.png'
import plastikKresekKotorImg from '../../assets/Dirty_Crumpled_Plastic_Shopping_Bag.png'
import maskerBekasImg from '../../assets/Dirty_Crumpled_Blue_Surgical_Mask.png'

type ImgProps = { src: string; alt: string; size: number; className?: string }

function ItemImage({ src, alt, size, className }: ImgProps) {
  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      loading="lazy"
      className={className ?? 'h-full w-auto max-w-full object-contain'}
      style={{ width: size, height: size, objectFit: 'contain' }}
      draggable={false}
    />
  )
}

/**
 * Pilih gambar berdasarkan nama sampah.
 * Dipakai bersama oleh kartu, hasil pencarian, dan halaman detail
 * supaya satu barang selalu bergambar sama di seluruh situs.
 */
export function illustrationForName(nama: string, size = 48, className?: string): ReactElement | null {
  const n = nama.toLowerCase()

  const pick = (src: string) => <ItemImage src={src} alt={nama} size={size} className={className} />

  if (n.includes('pisang')) return pick(bananaImg)
  if (n.includes('daun kering')) return pick(dryLeafImg)
  if (n.includes('sisa nasi')) return pick(sisaNasiImg)
  if (n.includes('kulit telur') || n.includes('cangkang telur') || n.includes('telur')) return pick(kulitTelurImg)
  if (n.includes('ampas kopi') || n.includes('kopi')) return pick(ampasKopiImg)
  if (n.includes('kulit jeruk') || n.includes('jeruk')) return pick(kulitJerukImg)
  if (n.includes('ranting') || n.includes('kayu')) return pick(rantingKayuImg)

  if (n.includes('botol plastik') || n.includes('pet')) return pick(plasticBottleImg)
  if (n.includes('botol kaca') || n.includes('kaca')) return pick(botolKacaImg)
  if (n.includes('kaleng minuman') || n.includes('aluminium')) return pick(canImg)
  if (n.includes('kaleng makanan')) return pick(kalengMakananImg)
  if (n.includes('kaleng semprot') || n.includes('aerosol')) return pick(kalengSemprotImg)
  if (n.includes('kardus') || n.includes('karton')) return pick(boxImg)
  if (n.includes('kertas')) return pick(kertasImg)

  if (n.includes('baterai')) return <Battery width={size} height={size} className={className} />
  if (n.includes('lampu neon') || n.includes('lampu')) return pick(neonImg)
  if (n.includes('obat')) return pick(obatKedaluwarsaImg)
  if (n.includes('charger') || n.includes('elektronik')) return pick(chargerRusakImg)

  if (n.includes('tisu')) return pick(tissueImg)
  if (n.includes('styrofoam') || n.includes('sterofoam')) return pick(styrofoamImg)
  if (n.includes('popok') || n.includes('diaper')) return <UsedDiaper width={size} height={size} className={className} />
  if (n.includes('puntung') || n.includes('rokok')) return pick(puntungRokokImg)
  if (n.includes('kresek') || n.includes('kantong plastik')) return pick(plastikKresekKotorImg)
  if (n.includes('masker')) return pick(maskerBekasImg)

  // fallback lama
  if (n.includes('botol') || n.includes('plastik')) return pick(plasticBottleImg)
  if (n.includes('kaleng')) return pick(canImg)

  return null
}
