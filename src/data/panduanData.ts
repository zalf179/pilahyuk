import type { KategoriSampah } from '../types/sampah'

export type PanduanKategori = {
  kategori: KategoriSampah
  ringkas: string
  langkah: string[]
  perhatian: string
}

export const PANDUAN_KATEGORI: PanduanKategori[] = [
  {
    kategori: 'Organik',
    ringkas: 'Sisa makhluk hidup yang bisa membusuk dan dijadikan kompos.',
    langkah: [
      'Pisahkan dari sampah plastik, kertas, dan logam.',
      'Masukkan ke wadah organik atau langsung ke komposter.',
      'Cincang kecil agar lebih cepat terurai.',
    ],
    perhatian: 'Tisu bekas dan popok bukan sampah organik, meski berasal dari tubuh manusia.',
  },
  {
    kategori: 'Anorganik',
    ringkas: 'Plastik, kertas, kaca, dan logam yang masih bernilai ekonomi.',
    langkah: [
      'Kosongkan dan bilas agar tidak mengotori barang lain.',
      'Lepaskan tutup atau label bila jalur daur ulang memintanya.',
      'Kumpulkan terpisah, lalu setor ke bank sampah atau pengepul.',
    ],
    perhatian: 'Kardus yang sangat kotor berminyak sebaiknya masuk residu.',
  },
  {
    kategori: 'B3',
    ringkas: 'Bahan berbahaya dan beracun yang perlu penanganan khusus.',
    langkah: [
      'Jangan dibuka, dipanaskan, atau dibakar.',
      'Simpan di wadah tertutup dan kering, jauh dari anak.',
      'Antar ke titik pengumpulan B3 resmi atau pengumpul elektronik.',
    ],
    perhatian: 'Baterai dan lampu neon tidak boleh ikut sampah rumah tangga biasa.',
  },
  {
    kategori: 'Residu',
    ringkas: 'Sisa yang tidak bisa dikompos maupun didaur ulang.',
    langkah: [
      'Bungkus rapat supaya tidak mengeluarkan bau atau cairan.',
      'Masukkan ke tempat sampah residu tertutup.',
      'Serahkan ke pengangkutan sampah yang bertanggung jawab.',
    ],
    perhatian: 'Styrofoam dan tisu bekas termasuk residu, bukan sampah organik.',
  },
]

export type JebakanPanduan = {
  id: number
  salah: string
  benar: string
}

export const JEBAKAN_PANDUAN: JebakanPanduan[] = [
  {
    id: 5,
    salah: 'Sering dikira organik karena bahannya kertas.',
    benar: 'Tisu bekas sudah terkontaminasi → residu, terutama jika terkena cairan.',
  },
  {
    id: 7,
    salah: 'Sering dimasukkan ke anorganik karena bentuknya plastik.',
    benar: 'Styrofoam (EPS) sulit didaur ulang → residu, jangan dibakar.',
  },
  {
    id: 4,
    salah: 'Sering dibuang bersama sampah dapur.',
    benar: 'Baterai mengandung logam berat → kumpulkan terpisah, antar ke drop point B3.',
  },
  {
    id: 9,
    salah: 'Sering ikut dikompos bersama sisa makanan.',
    benar: 'Popok bekas sulit dipisahkan materialnya → bungkus rapat, buang ke residu.',
  },
]
