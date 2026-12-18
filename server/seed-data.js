export const sampahList = [
  {
    id_sampah: 1,
    nama_sampah: 'Kulit Pisang',
    kategori: 'Organik',
    material: 'Biomassa',
    dapat_didaur_ulang: false,
    cara_pengelolaan:
      '1. Pisahkan dari sampah plastik/kertas. 2. Buang ke tempat sampah organik atau buat kompos sendiri. 3. Hindari membuang bersama sampah campuran ke TPA jika bisa dikompos.',
    dampak_lingkungan:
      'Dapat terurai alami namun jika dibuang ke TPA dalam kondisi tertutup (anaerob) akan menghasilkan gas metana yang berkontribusi terhadap pemanasan global.',
    tips: 'Cincang kecil untuk mempercepat proses pengomposan. Bisa juga digunakan sebagai pupuk cair setelah difermentasi.',
    deskripsi: 'Cincang kecil untuk mempercepat proses pengomposan, atau buang ke tempat sampah organik.',
  },
  {
    id_sampah: 2,
    nama_sampah: 'Botol Plastik PET',
    kategori: 'Anorganik',
    material: 'Polietilena Tereftalat (PET)',
    dapat_didaur_ulang: true,
    cara_pengelolaan:
      '1. Bilas, lepas tutup dan label. 2. Pipihkan. 3. Setor ke bank sampah.',
    dampak_lingkungan:
      'Butuh ratusan tahun untuk terurai. Berpotensi menjadi mikroplastik yang mencemari tanah, sungai, laut dan rantai makanan.',
    tips: 'Kempiskan botol untuk menghemat ruang saat dikumpulkan. Jangan bakar karena melepaskan senyawa berbahaya.',
    deskripsi: 'Bilas, lepas tutup dan label, pipihkan, setor ke bank sampah.',
  },
  {
    id_sampah: 3,
    nama_sampah: 'Kaleng Minuman Aluminium',
    kategori: 'Anorganik',
    material: 'Aluminium',
    dapat_didaur_ulang: true,
    cara_pengelolaan:
      '1. Kosongkan dan bilas bersih. 2. Jangan dibengkokkan berlebihan jika akan disalurkan ke jalur daur ulang tertentu. 3. Kumpulkan terpisah dan serahkan ke bank sampah.',
    dampak_lingkungan:
      'Aluminium tidak terurai secara hayati. Proses penambangan bauksit untuk aluminium memiliki dampak besar terhadap lingkungan.',
    tips: 'Daur ulang aluminium menghemat energi jauh lebih besar dibandingkan memproduksi dari bijih baru.',
    deskripsi: 'Bilas bersih, kumpulkan terpisah, serahkan ke bank sampah.',
  },
  {
    id_sampah: 4,
    nama_sampah: 'Baterai Kering',
    kategori: 'B3',
    material: 'Logam berat (merkuri, kadmium, timbal, litium)',
    dapat_didaur_ulang: true,
    cara_pengelolaan:
      '1. Jangan dibakar atau dipanaskan. 2. Jangan dibuka atau dihancurkan. 3. Kumpulkan terpisah dalam wadah kedap dan aman. 4. Antar ke drop point B3 resmi.',
    dampak_lingkungan:
      'Mengandung logam berat beracun. Dapat mencemari tanah dan air jika bocor atau dibuang sembarangan.',
    tips: 'Simpan baterai bekas di tempat kering dan jauh dari jangkauan anak. Hindari menumpuk dengan benda logam.',
    deskripsi: 'Jangan dibuang ke tempat sampah biasa. Kumpulkan di wadah tertutup, antar ke drop point B3.',
  },
  {
    id_sampah: 5,
    nama_sampah: 'Tisu Bekas',
    kategori: 'Residu',
    material: 'Serat selulosa yang telah terkontaminasi',
    dapat_didaur_ulang: false,
    cara_pengelolaan:
      '1. Buang ke tempat sampah residu (sampah tidak terdaur ulang). 2. Jangan dibuang ke tempat sampah organik jika terkontaminasi bahan kimia, darah, lendir atau obat.',
    dampak_lingkungan:
      'Jika terkontaminasi, sulit untuk dikompos dengan aman. Akan menumpuk di TPA jika tidak dikelola dengan baik.',
    tips: 'Gunakan tisu secukupnya. Pilih tisu ramah lingkungan jika memungkinkan.',
    deskripsi: 'Buang ke tempat sampah residu, terutama jika terkontaminasi.',
  },
  {
    id_sampah: 6,
    nama_sampah: 'Kardus Bekas',
    kategori: 'Anorganik',
    material: 'Kertas olahan (karton)',
    dapat_didaur_ulang: true,
    cara_pengelolaan:
      '1. Bersihkan dari sisa makanan/minyak. 2. Pipihkan agar menghemat ruang. 3. Pisahkan dari plastik pembungkus (bubble wrap, lakban tebal). 4. Serahkan ke bank sampah atau pengepul kertas.',
    dampak_lingkungan:
      'Jika tercampur sampah basah, nilai daur ulang menurun. Dapat terurai tetapi proses daur ulang lebih efisien.',
    tips: 'Lepaskan staples kecil jika mudah. Hindari kardus yang sangat kotor berminyak (sebaiknya masuk residu).',
    deskripsi: 'Bersihkan dari sisa makanan, pipihkan, pisahkan dari plastik pembungkus.',
  },
  {
    id_sampah: 7,
    nama_sampah: 'Styrofoam (EPS)',
    kategori: 'Residu',
    material: 'Polistirena ekspansi',
    dapat_didaur_ulang: false,
    cara_pengelolaan:
      '1. Bersihkan seperlunya. 2. Buang ke tempat sampah residu. 3. Jangan dibakar. 4. Hindari membuang ke lingkungan terbuka.',
    dampak_lingkungan:
      'Sangat ringan, mudah terbawa angin ke sungai/lautan. Menghasilkan mikroplastik dan sulit terurai.',
    tips: 'Batasi penggunaan styrofoam. Pilih kemasan alternatif yang dapat didaur ulang.',
    deskripsi: 'Bersihkan seperlunya, buang ke residu — jangan dibakar.',
  },
  {
    id_sampah: 8,
    nama_sampah: 'Lampu Neon (TL)',
    kategori: 'B3',
    material: 'Kaca, merkuri uap',
    dapat_didaur_ulang: true,
    cara_pengelolaan:
      '1. Jangan dipatahkan atau dihancurkan. 2. Simpan dalam kemasan asli atau wadah berisi busa untuk mencegah pecah. 3. Serahkan ke titik pengumpulan limbah B3 (dealer lampu, fasilitas khusus).',
    dampak_lingkungan:
      'Mengandung merkuri dalam jumlah kecil. Jika pecah, uap merkuri dapat tersebar dan berbahaya.',
    tips: 'Pilih lampu LED sebagai pengganti untuk mengurangi limbah B3 di masa depan.',
    deskripsi: 'Jangan dipatahkan. Simpan di kemasan asli, setor ke titik B3.',
  },
  {
    id_sampah: 9,
    nama_sampah: 'Popok Bekas',
    kategori: 'Residu',
    material: 'Kain nonwoven, plastik, superabsorben',
    dapat_didaur_ulang: false,
    cara_pengelolaan:
      '1. Bungkus rapat dalam kantong tertutup. 2. Buang ke tempat sampah residu. 3. Jangan dibuang terbuka ke sungai atau kebun.',
    dampak_lingkungan:
      'Terdiri dari berbagai material yang sulit dipisahkan. Potensi membawa patogen jika tidak dibungkus dengan baik.',
    tips: 'Pertimbangkan popok kain yang bisa dicuci ulang untuk penggunaan jangka panjang.',
    deskripsi: 'Bungkus rapat di kantong tertutup, langsung buang ke residu.',
  },
  {
    id_sampah: 10,
    nama_sampah: 'Daun Kering',
    kategori: 'Organik',
    material: 'Biomassa',
    dapat_didaur_ulang: false,
    cara_pengelolaan:
      '1. Kumpulkan terpisah. 2. Dapat dikompos bersama sampah organik lain. 3. Bisa juga digunakan sebagai mulsa di kebun.',
    dampak_lingkungan:
      'Dapat terurai alami. Pengomposan mengurangi volume sampah dan menghasilkan pupuk organik.',
    tips: 'Campur dengan bahan basah (sisa sayur) untuk keseimbangan C/N saat kompos.',
    deskripsi: 'Kumpulkan terpisah, kompos atau tabur jadi mulsa kebun.',
  },
  {
    id_sampah: 11,
    nama_sampah: 'Sisa Nasi',
    kategori: 'Organik',
    material: 'Sisa makanan (karbohidrat)',
    dapat_didaur_ulang: false,
    cara_pengelolaan:
      '1. Pisahkan dari kemasan/plastik. 2. Tiriskan cairan berlebih. 3. Masukkan ke wadah organik untuk dikompos atau diserahkan ke pengelola sampah organik.',
    dampak_lingkungan:
      'Jika menumpuk di TPA, sisa makanan menghasilkan gas metana dan air lindi yang mencemari lingkungan.',
    tips: 'Ambil nasi secukupnya untuk mengurangi sisa. Sisa nasi juga bisa diolah ulang menjadi pakan/kompos.',
    deskripsi: 'Pisahkan dari kemasan, buang ke wadah organik untuk dikompos.',
  },
  {
    id_sampah: 12,
    nama_sampah: 'Kulit Telur',
    kategori: 'Organik',
    material: 'Kalsium karbonat (cangkang telur)',
    dapat_didaur_ulang: false,
    cara_pengelolaan:
      '1. Bilas singkat agar tidak berbau. 2. Remukkan agar cepat terurai. 3. Masukkan ke kompos atau sampah organik.',
    dampak_lingkungan:
      'Mudah terurai secara alami. Jika dikompos, kandungan kalsiumnya bermanfaat untuk tanah.',
    tips: 'Cangkang telur yang diremukkan bagus sebagai campuran kompos atau media tanam.',
    deskripsi: 'Bilas, remukkan, lalu masukkan ke kompos atau sampah organik.',
  },
  {
    id_sampah: 13,
    nama_sampah: 'Ampas Kopi',
    kategori: 'Organik',
    material: 'Sisa seduhan kopi (biomassa)',
    dapat_didaur_ulang: false,
    cara_pengelolaan:
      '1. Kumpulkan ampas kopi secara terpisah. 2. Tiriskan kelebihan air. 3. Masukkan ke kompos atau sampah organik.',
    dampak_lingkungan:
      'Terurai alami dan dapat memperkaya kompos. Jika dibuang bercampur plastik, potensinya sebagai kompos terbuang.',
    tips: 'Ampas kopi bisa dicampur ke kompos sebagai sumber nitrogen atau dipakai sebagai pengusir hama alami.',
    deskripsi: 'Tiriskan, lalu buang ke kompos atau sampah organik.',
  },
  {
    id_sampah: 14,
    nama_sampah: 'Kulit Jeruk',
    kategori: 'Organik',
    material: 'Kulit buah (biomassa)',
    dapat_didaur_ulang: false,
    cara_pengelolaan:
      '1. Pisahkan dari kemasan. 2. Potong kecil agar lebih cepat terurai. 3. Masukkan ke sampah organik/kompos.',
    dampak_lingkungan:
      'Dapat terurai alami. Minyak alami pada kulit jeruk dapat memperlambat kompos jika terlalu banyak, tapi tetap aman untuk organik.',
    tips: 'Potong kecil-kecil sebelum dikompos. Bisa juga dipakai sebagai pembersih alami atau pewangi.',
    deskripsi: 'Potong kecil, lalu buang ke sampah organik atau kompos.',
  },
  {
    id_sampah: 15,
    nama_sampah: 'Ranting Kayu',
    kategori: 'Organik',
    material: 'Kayu alami (biomassa)',
    dapat_didaur_ulang: false,
    cara_pengelolaan:
      '1. Kumpulkan terpisah dari sampah lain. 2. Potong kecil jika memungkinkan. 3. Masukkan ke kompos, jadikan mulsa, atau buang ke sampah organik.',
    dampak_lingkungan:
      'Terurai alami namun lebih lambat dari sisa makanan. Dapat dimanfaatkan kembali sebagai bahan kompos.',
    tips: 'Patahkan/ranting kecil lebih cepat terurai. Cocok sebagai bahan "cokelat" (karbon) pada kompos.',
    deskripsi: 'Kumpulkan dan komposkan, atau buang ke sampah organik.',
  },
  {
    id_sampah: 16,
    nama_sampah: 'Kertas',
    kategori: 'Anorganik',
    material: 'Serat selulosa (kertas)',
    dapat_didaur_ulang: true,
    cara_pengelolaan:
      '1. Pastikan kertas kering dan tidak berminyak. 2. Lipat/pipihkan. 3. Pisahkan dari kertas yang terkontaminasi makanan. 4. Serahkan ke bank sampah.',
    dampak_lingkungan:
      'Kertas bisa didaur ulang beberapa kali. Jika kotor/berminyak, kualitas daur ulang turun dan bisa berakhir di TPA.',
    tips: 'Jangan gabungkan kertas bersih dengan kertas berminyak. Simpan di tempat kering agar tidak jamur.',
    deskripsi: 'Pastikan kering dan bersih, lalu setor ke bank sampah untuk didaur ulang.',
  },
  {
    id_sampah: 17,
    nama_sampah: 'Botol Kaca',
    kategori: 'Anorganik',
    material: 'Kaca (silikat)',
    dapat_didaur_ulang: true,
    cara_pengelolaan:
      '1. Kosongkan dan bilas bersih. 2. Lepas tutup jika berbeda material. 3. Bungkus aman jika ada risiko pecah. 4. Serahkan ke bank sampah/pengepul kaca.',
    dampak_lingkungan:
      'Kaca tidak terurai secara hayati tetapi bisa didaur ulang berulang kali tanpa menurunkan kualitas.',
    tips: 'Hati-hati saat menangani botol kaca pecah. Bungkus pecahan dalam koran sebelum dibuang/diantar.',
    deskripsi: 'Bilas bersih, amankan dari pecah, lalu setor ke bank sampah.',
  },
  {
    id_sampah: 18,
    nama_sampah: 'Kaleng Makanan',
    kategori: 'Anorganik',
    material: 'Baja/kaleng berlapis',
    dapat_didaur_ulang: true,
    cara_pengelolaan:
      '1. Kosongkan sisa makanan. 2. Bilas hingga bersih agar tidak bau. 3. Pipihkan jika memungkinkan. 4. Kumpulkan untuk bank sampah.',
    dampak_lingkungan:
      'Kaleng logam butuh waktu lama terurai. Daur ulang logam menghemat energi dan sumber daya tambang.',
    tips: 'Pastikan kaleng bersih dan kering sebelum disetor agar tidak menarik hama.',
    deskripsi: 'Bilas bersih, keringkan, lalu setor ke bank sampah.',
  },
  {
    id_sampah: 19,
    nama_sampah: 'Obat Kedaluwarsa',
    kategori: 'B3',
    material: 'Senyawa farmasi/kimia obat',
    dapat_didaur_ulang: false,
    cara_pengelolaan:
      '1. Jangan buang ke toilet, wastafel, atau tempat sampah biasa. 2. Simpan dalam kemasan asli jika ada. 3. Serahkan ke apotek/fasilitas kesehatan yang menerima obat kedaluwarsa.',
    dampak_lingkungan:
      'Zat aktif obat dapat mencemari air tanah dan air permukaan, serta membahayakan organisme air.',
    tips: 'Cek program pengembalian obat di apotek terdekat. Jangan berbagi obat kedaluwarsa ke orang lain.',
    deskripsi: 'Jangan buang sembarangan; kembalikan ke apotek/fasilitas kesehatan.',
  },
  {
    id_sampah: 20,
    nama_sampah: 'Kaleng Semprot (Aerosol)',
    kategori: 'B3',
    material: 'Logam bertekanan + propelan kimia',
    dapat_didaur_ulang: false,
    cara_pengelolaan:
      '1. Jangan dilubangi, dipanaskan, atau dibakar. 2. Pastikan isi habis sesuai petunjuk produk. 3. Kumpulkan terpisah dan serahkan ke pengelola limbah B3.',
    dampak_lingkungan:
      'Kaleng bertekanan dapat meledak jika dipanaskan. Sisa propelan/kimia bisa mencemari lingkungan.',
    tips: 'Gunakan isi hingga habis sebelum dibuang. Simpan jauh dari sumber panas.',
    deskripsi: 'Jangan dilubangi/dibakar; serahkan sebagai limbah B3.',
  },
  {
    id_sampah: 21,
    nama_sampah: 'Charger Rusak',
    kategori: 'B3',
    material: 'Komponen elektronik (e-waste), kabel tembaga, plastik',
    dapat_didaur_ulang: true,
    cara_pengelolaan:
      '1. Jangan buang ke tempat sampah biasa. 2. Kumpulkan bersama e-waste lain. 3. Serahkan ke drop point e-waste atau program pengumpulan elektronik.',
    dampak_lingkungan:
      'Mengandung komponen elektronik yang bisa melepas zat berbahaya jika dibuang sembarangan ke TPA.',
    tips: 'Simpan e-waste kecil dalam satu kotak sampai cukup banyak untuk disetor ke drop point.',
    deskripsi: 'Kumpulkan sebagai e-waste, lalu setor ke drop point elektronik/B3.',
  },
  {
    id_sampah: 22,
    nama_sampah: 'Puntung Rokok',
    kategori: 'Residu',
    material: 'Filter selulosa asetat + residu kimia',
    dapat_didaur_ulang: false,
    cara_pengelolaan:
      '1. Pastikan api sudah benar-benar padam. 2. Bungkus rapat. 3. Buang ke tempat sampah residu, jangan ke saluran air atau tanah.',
    dampak_lingkungan:
      'Filter rokok sulit terurai dan dapat melepaskan zat kimia beracun ke tanah dan air.',
    tips: 'Jangan membuang puntung rokok sembarangan. Sediakan wadah khusus jika diperlukan.',
    deskripsi: 'Pastikan padam, bungkus, lalu buang ke sampah residu.',
  },
  {
    id_sampah: 23,
    nama_sampah: 'Plastik Kresek Kotor',
    kategori: 'Residu',
    material: 'Plastik terkontaminasi minyak/makanan',
    dapat_didaur_ulang: false,
    cara_pengelolaan:
      '1. Jika sangat kotor/berminyak, jangan dicampur ke daur ulang. 2. Tiriskan sisa cairan. 3. Buang ke tempat sampah residu.',
    dampak_lingkungan:
      'Plastik kotor sulit didaur ulang dan dapat mencemari aliran daur ulang. Di lingkungan, plastik terurai menjadi mikroplastik.',
    tips: 'Kurangi penggunaan kresek sekali pakai. Jika masih bersih dan kering, pisahkan untuk daur ulang.',
    deskripsi: 'Karena kotor/berminyak, buang ke residu (bukan daur ulang).',
  },
  {
    id_sampah: 24,
    nama_sampah: 'Masker Bekas',
    kategori: 'Residu',
    material: 'Kain nonwoven (polipropilena) terkontaminasi',
    dapat_didaur_ulang: false,
    cara_pengelolaan:
      '1. Gunting/potong tali masker. 2. Lipat bagian dalam ke dalam. 3. Bungkus rapat dalam kantong. 4. Buang ke tempat sampah residu.',
    dampak_lingkungan:
      'Masker sekali pakai adalah limbah plastik yang sulit terurai dan berpotensi menyebar kontaminan jika dibuang sembarangan.',
    tips: 'Potong tali sebelum dibuang untuk mengurangi risiko membelit satwa. Pertimbangkan masker kain yang bisa dicuci.',
    deskripsi: 'Potong tali, lipat, bungkus rapat, lalu buang ke residu.',
  },
]
