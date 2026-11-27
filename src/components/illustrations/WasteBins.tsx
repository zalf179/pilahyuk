type IllustrationProps = {
  width?: number
  height?: number
  className?: string
}

const INK = '#16301F'
const BIN_BODY = '#FFFDF6'

/**
 * Tempat sampah geometris datar — bentuk sama, beda warna tutup & pita
 * sesuai kategori (Organik hijau, Anorganik kuning, B3 merah, Residu abu).
 */
function Bin({
  color,
  kind,
  width = 80,
  height = 104,
  className,
}: IllustrationProps & { color: string; kind: 'leaf' | 'recycle' | 'hazard' | 'residual' }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 96 128"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`block ${className ?? 'h-auto w-full'}`}
      aria-hidden="true"
    >
      <ellipse cx="48" cy="118" rx="31" ry="5" fill={INK} opacity="0.12" />
      <g data-bin-lid>
        <rect x="37" y="6" width="22" height="12" rx="6" fill={color} stroke={INK} strokeWidth="3" />
        <path d="M8 20 Q8 16 13 16 H83 Q88 16 88 20 V29 Q88 34 83 34 H13 Q8 34 8 29 Z" fill={color} stroke={INK} strokeWidth="3" />
      </g>
      <path d="M14 35 H82 L76.5 108 Q76 116 69 116 H27 Q20 116 19.5 108 Z" fill={BIN_BODY} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M19 40 H77" stroke="#FFFFFF" strokeWidth="3" opacity="0.8" strokeLinecap="round" />
      {/* category band */}
      <path d="M17 52 H79 L78.2 69 H17.8 Z" fill={color} />
      <path d="M17 52 H79 M17.8 69 H78.2" stroke={INK} strokeWidth="2.5" />
      {/* category mark */}
      {kind === 'leaf' && <path d="M42 64 C42 57 49 55 55 56 C54 62 50 66 44 66 M44 65 L52 58" fill="none" stroke={BIN_BODY} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />}
      {kind === 'recycle' && <path d="M43 57 L47 54 L50 59 M53 61 L57 62 L54 66 M47 65 L43 66 L44 61" fill="none" stroke={BIN_BODY} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />}
      {kind === 'hazard' && <><path d="M48 55 L57 66 H39 Z" fill="none" stroke={BIN_BODY} strokeWidth="2.5" strokeLinejoin="round" /><path d="M48 59 V62 M48 64 V64.2" stroke={BIN_BODY} strokeWidth="2" strokeLinecap="round" /></>}
      {kind === 'residual' && <path d="M42 58 H54 M45 58 V65 H51 V58 M44 56 H52" fill="none" stroke={BIN_BODY} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />}
      <path d="M34 79 V104 M48 79 V104 M62 79 V104" stroke={INK} strokeWidth="2.5" opacity="0.14" strokeLinecap="round" />
      <circle cx="34" cy="120" r="5" fill={INK} /><circle cx="62" cy="120" r="5" fill={INK} />
    </svg>
  )
}

export function OrganicBin(props: IllustrationProps) {
  return <Bin {...props} color="#2E7D32" kind="leaf" />
}

export function AnorganikBin(props: IllustrationProps) {
  return <Bin {...props} color="#F9A825" kind="recycle" />
}

export function B3Bin(props: IllustrationProps) {
  return <Bin {...props} color="#C62828" kind="hazard" />
}

export function ResiduBin(props: IllustrationProps) {
  return <Bin {...props} color="#616161" kind="residual" />
}
