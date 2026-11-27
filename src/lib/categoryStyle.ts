import type { KategoriSampah } from '../types/sampah'

/**
 * Warna tempat sampah sungguhan — dipakai konsisten di badge, kartu, ilustrasi.
 * `fg` dipilih agar kontras teks memenuhi WCAG AA di atas `bg` (≥ 4.5:1).
 */
export const kategoriStyle: Record<
  KategoriSampah,
  { bg: string; fg: string; soft: string; label: string }
> = {
  Organik: {
    bg: '#2E7D32',
    fg: '#FFFFFF',
    soft: '#E3EEDF',
    label: 'Organik',
  },
  Anorganik: {
    bg: '#F9A825',
    fg: '#16301F',
    soft: '#FBEDC7',
    label: 'Anorganik',
  },
  B3: {
    bg: '#C62828',
    fg: '#FFFFFF',
    soft: '#F6DEDE',
    label: 'B3',
  },
  Residu: {
    bg: '#616161',
    fg: '#FFFFFF',
    soft: '#E7E5E0',
    label: 'Residu',
  },
}

/** Varian warna untuk komponen Badge. */
export function jenisBadgeVariant(
  kategori: KategoriSampah,
): 'organic' | 'anorganik' | 'b3' | 'residu' {
  switch (kategori) {
    case 'Organik':
      return 'organic'
    case 'Anorganik':
      return 'anorganik'
    case 'B3':
      return 'b3'
    default:
      return 'residu'
  }
}
