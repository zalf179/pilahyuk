import type { KategoriSampah, Sampah } from '../types/sampah'

export type TipeSoal = 'kategori' | 'daur-ulang'

export type OpsiSoal = {
  value: string
  label: string
  caption: string
  kategori?: KategoriSampah
}

export type SoalKuis = {
  id: string
  item: Sampah
  tipe: TipeSoal
  pertanyaan: string
  opsi: OpsiSoal[]
  jawaban: string
  penjelasan: string
}

const KATEGORI: KategoriSampah[] = ['Organik', 'Anorganik', 'B3', 'Residu']

const CAPTION_KATEGORI: Record<KategoriSampah, string> = {
  Organik: 'Bisa jadi kompos',
  Anorganik: 'Masih ada nilainya',
  B3: 'Butuh penanganan khusus',
  Residu: 'Bungkus rapat, buang ke TPA',
}

const OPSI_KATEGORI: OpsiSoal[] = KATEGORI.map((kategori) => ({
  value: kategori,
  label: kategori,
  caption: CAPTION_KATEGORI[kategori],
  kategori,
}))

const OPSI_DAUR_ULANG: OpsiSoal[] = [
  { value: 'ya', label: 'Bisa didaur ulang', caption: 'Masih bisa jadi bahan baru' },
  { value: 'tidak', label: 'Tidak bisa', caption: 'Lewat jalur lain, bukan daur ulang' },
]

/** Urutan soal sengaja dicampur: ada yang mudah, ada yang jebakan umum. */
const SUSUNAN: { id: number; tipe: TipeSoal }[] = [
  { id: 1, tipe: 'kategori' },
  { id: 2, tipe: 'daur-ulang' },
  { id: 4, tipe: 'kategori' },
  { id: 5, tipe: 'kategori' },
  { id: 3, tipe: 'kategori' },
  { id: 10, tipe: 'kategori' },
  { id: 7, tipe: 'daur-ulang' },
  { id: 8, tipe: 'kategori' },
  { id: 6, tipe: 'daur-ulang' },
  { id: 9, tipe: 'kategori' },
  // Item baru (disamakan dengan data web/DB)
  { id: 11, tipe: 'kategori' },
  { id: 12, tipe: 'kategori' },
  { id: 13, tipe: 'daur-ulang' },
  { id: 14, tipe: 'kategori' },
  { id: 15, tipe: 'kategori' },
  { id: 16, tipe: 'daur-ulang' },
  { id: 17, tipe: 'kategori' },
  { id: 18, tipe: 'daur-ulang' },
  { id: 19, tipe: 'kategori' },
  { id: 20, tipe: 'kategori' },
  { id: 21, tipe: 'daur-ulang' },
  { id: 22, tipe: 'kategori' },
  { id: 23, tipe: 'kategori' },
  { id: 24, tipe: 'daur-ulang' },
]

function buatSoal(items: Sampah[], { id, tipe }: { id: number; tipe: TipeSoal }): SoalKuis | null {
  const item = items.find((sampah) => sampah.id_sampah === id)
  if (!item) return null

  if (tipe === 'kategori') {
    return {
      id: `kategori-${id}`,
      item,
      tipe,
      pertanyaan: `Ke mana ${item.nama_sampah.toLowerCase()} harus dibuang?`,
      opsi: OPSI_KATEGORI,
      jawaban: item.kategori,
      penjelasan: `${item.nama_sampah} masuk ke tempat sampah ${item.kategori}. ${item.deskripsi}`,
    }
  }

  return {
    id: `daur-ulang-${id}`,
    item,
    tipe,
    pertanyaan: `Bisakah ${item.nama_sampah.toLowerCase()} didaur ulang?`,
    opsi: OPSI_DAUR_ULANG,
    jawaban: item.dapat_didaur_ulang ? 'ya' : 'tidak',
    penjelasan: `${item.nama_sampah} ${item.dapat_didaur_ulang ? 'bisa' : 'tidak bisa'} didaur ulang. ${item.tips}`,
  }
}

export function buildSoalKuis(items: Sampah[]): SoalKuis[] {
  return SUSUNAN.map((s) => buatSoal(items, s)).filter((soal): soal is SoalKuis => soal !== null)
}
