import bananaIllustration from '../../assets/banana-flaticon.png'
import boxIllustration from '../../assets/box.png'
import neonIllustration from '../../assets/neon.png'
import foodContainerIllustration from '../../assets/food-container.png'
import dryLeafIllustration from '../../assets/dry-leaf.png'
import usedTimeIllustration from '../../assets/used-time.png'
import plasticBottleIllustration from '../../assets/plastic-bottle.png'

type IllustrationProps = {
  width?: number
  height?: number
  className?: string
}

const INK = '#16301F'
const CREAM = '#FFFDF6'
const YELLOW = '#F2B705'
const RED = '#C62828'
const GRAY = '#616161'
const GREEN = '#2E7D32'

function svgProps({ width, height, className }: IllustrationProps) {
  return {
    width,
    height,
    className: `block ${className ?? 'h-auto w-full'}`,
    'aria-hidden': true as const,
    xmlns: 'http://www.w3.org/2000/svg',
  }
}

/** Botol plastik illustration from the project asset. */
export function PlasticBottle({ width = 44, height = 64, className }: IllustrationProps) {
  return (
    <img
      src={plasticBottleIllustration}
      width={width}
      height={height}
      className={`block ${className ?? 'h-auto w-full'}`}
      alt=""
      aria-hidden="true"
    />
  )
}

/** Banana illustration from the requested Flaticon asset. */
export function Banana({ width = 56, height = 56, className }: IllustrationProps) {
  return (
    <img
      src={bananaIllustration}
      width={width}
      height={height}
      className={`block ${className ?? 'h-auto w-full'}`}
      alt=""
      aria-hidden="true"
    />
  )
}

/** Baterai kering — badan krem, pita merah, petir kuning. */
export function Battery({ width = 40, height = 64, className }: IllustrationProps) {
  return (
    <svg {...svgProps({ width, height, className })} viewBox="0 0 56 88" fill="none">
      {/* kutub atas */}
      <rect x="21" y="4" width="14" height="10" rx="3" fill={GRAY} stroke={INK} strokeWidth="2.5" />
      {/* badan */}
      <rect x="9" y="14" width="38" height="68" rx="7" fill="#F8F5E9" stroke={INK} strokeWidth="2.5" />
      <path d="M15 22 V28 M41 22 V28" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      {/* pita merah B3 */}
      <path d="M9.6 32 H46.4 V48 H9.6 Z" fill={RED} stroke={INK} strokeWidth="2.5" />
      {/* petir */}
      <path
        d="M31 54 l-9 12 h6 l-4 11 11 -13 h-6 z"
        fill={YELLOW}
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Ilustrasi kardus bekas dari aset proyek. */
export function Cardboard({ width = 56, height = 44, className }: IllustrationProps) {
  return (
    <img
      src={boxIllustration}
      width={width}
      height={height}
      className={`block ${className ?? 'h-auto w-full'}`}
      alt=""
      aria-hidden="true"
    />
  )
}

/** Lampu neon illustration from the project asset. */
export function NeonLamp({ width = 56, height = 56, className }: IllustrationProps) {
  return (
    <img
      src={neonIllustration}
      width={width}
      height={height}
      className={`block ${className ?? 'h-auto w-full'}`}
      alt=""
      aria-hidden="true"
    />
  )
}

/** Styrofoam food container illustration from the project asset. */
export function FoodContainer({ width = 56, height = 56, className }: IllustrationProps) {
  return (
    <img
      src={foodContainerIllustration}
      width={width}
      height={height}
      className={`block ${className ?? 'h-auto w-full'}`}
      alt=""
      aria-hidden="true"
    />
  )
}

/** Dry leaf illustration from the project asset. */
export function DryLeaf({ width = 56, height = 56, className }: IllustrationProps) {
  return (
    <img
      src={dryLeafIllustration}
      width={width}
      height={height}
      className={`block ${className ?? 'h-auto w-full'}`}
      alt=""
      aria-hidden="true"
    />
  )
}

/** Used diaper illustration from the project asset named used-time.png. */
export function UsedDiaper({ width = 56, height = 56, className }: IllustrationProps) {
  return (
    <img
      src={usedTimeIllustration}
      width={width}
      height={height}
      className={`block ${className ?? 'h-auto w-full'}`}
      alt=""
      aria-hidden="true"
    />
  )
}

/* ── Dekorasi latar hero (bentuk kecil, gaya datar + garis tinta) ── */

/** Daun kecil — dekorasi hijau di belakang tempat sampah. */
export function Leaf({ width = 40, height = 40, className }: IllustrationProps) {
  return (
    <svg {...svgProps({ width, height, className })} viewBox="0 0 48 48" fill="none">
      <path
        d="M8 40 C8 19 19 8 40 8 C40 29 29 40 8 40 Z"
        fill={GREEN}
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M12 36 C20 28 28 20 36 12" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.45" />
    </svg>
  )
}

/** Tutup botol — dekorasi kuning bergerigi. */
export function BottleCap({ width = 32, height = 32, className }: IllustrationProps) {
  return (
    <svg {...svgProps({ width, height, className })} viewBox="0 0 44 44" fill="none">
      <circle cx="22" cy="22" r="15" fill={YELLOW} stroke={INK} strokeWidth="2.5" />
      <circle cx="22" cy="22" r="9" stroke={INK} strokeWidth="2" opacity="0.35" />
      <path
        d="M22 7 V3 M22 37 V41 M7 22 H3 M37 22 H41"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** Potongan kertas — dekorasi krem dengan sudut terlipat. */
export function PaperScrap({ width = 40, height = 40, className }: IllustrationProps) {
  return (
    <svg {...svgProps({ width, height, className })} viewBox="0 0 52 52" fill="none">
      <path
        d="M7 9 H35 L45 19 V43 H7 Z"
        fill={CREAM}
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M35 9 V19 H45" fill={CREAM} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M14 26 H32 M14 32 H27" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.3" />
    </svg>
  )
}
