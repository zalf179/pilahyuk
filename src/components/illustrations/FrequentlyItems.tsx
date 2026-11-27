import canIllustration from '../../assets/can.png'

type IllustrationProps = {
  width?: number
  height?: number
  className?: string
}

const INK = '#16301F'
const CREAM = '#FFFDF6'
const GRAY = '#E7E5E0'

function svgProps({ width, height, className }: IllustrationProps) {
  return {
    width,
    height,
    className: `block ${className ?? 'h-auto w-full'}`,
    'aria-hidden': true as const,
    xmlns: 'http://www.w3.org/2000/svg',
  }
}

/** Tisu bekas tergumpal — residu, tidak bisa didaur ulang. */
export function Tissue({ width = 44, height = 44, className }: IllustrationProps) {
  return (
    <svg {...svgProps({ width, height, className })} viewBox="0 0 72 72" fill="none">
      <path
        d="M14 36 C9 24 21 11 34 13 C44 5 60 13 58 27 C67 35 61 53 49 55 C41 65 23 63 17 53 C9 49 8 41 14 36 Z"
        fill={CREAM}
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* lipatan */}
      <path d="M20 24 C27 19 34 19 39 23" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.9" />
      <path d="M22 30 C28 34 32 42 31 51" stroke={INK} strokeWidth="2" opacity="0.35" strokeLinecap="round" />
      <path d="M45 22 C41 29 41 37 46 44" stroke={INK} strokeWidth="2" opacity="0.35" strokeLinecap="round" />
      {/* bintik kotor */}
      <circle cx="38" cy="34" r="3" fill={GRAY} stroke={INK} strokeWidth="1.5" />
    </svg>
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
