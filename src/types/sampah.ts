export type KategoriSampah = 'Organik' | 'Anorganik' | 'B3' | 'Residu'

export type Sampah = {
  id_sampah: number
  nama_sampah: string
  kategori: KategoriSampah
  material: string
  dapat_didaur_ulang: boolean
  cara_pengelolaan: string
  dampak_lingkungan: string
  tips: string
  deskripsi: string
}
