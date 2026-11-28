import canIllustration from '../../assets/can.png'
import usedTissueIllustration from '../../assets/used-tissue.png'

type IllustrationProps = {
  width?: number
  height?: number
  className?: string
}

/** Tisu bekas — residu, tidak bisa didaur ulang. */
export function Tissue({ width = 44, height = 44, className }: IllustrationProps) {
  return (
    <img
      src={usedTissueIllustration}
      width={width}
      height={height}
      className={`block ${className ?? 'h-auto w-full'}`}
      alt=""
      aria-hidden="true"
    />
  )
}

/** Can illustration from the local asset. */
export function Can({ width = 44, height = 64, className }: IllustrationProps) {
  return (
    <img
      src={canIllustration}
      width={width}
      height={height}
      className={`block ${className ?? 'h-auto w-full'}`}
      alt=""
      aria-hidden="true"
    />
  )
}

// Semua ilustrasi barang dipakai dari satu tempat
export { PlasticBottle, Banana, Battery, Cardboard } from './HeroItems';
