# Prompt membuat flowchart PilahYuk

Gunakan prompt di bawah ini kalau ingin membuat ulang / memodifikasi flowchart dengan bantuan AI lain. Output yang diharapkan adalah file `.drawio` yang bisa langsung dibuka di <https://app.diagrams.net/>.

## Prompt lengkap (copy–paste)

```text
Buatkan flowchart alur aplikasi web PilahYuk sebagai file XML draw.io (.drawio) yang valid dan siap dibuka di https://app.diagrams.net/.

Konteks aplikasi:
- React + TypeScript + Vite + React Router (BrowserRouter).
- Rute: "/" (Beranda), "/panduan", "/kuis", "/cari", "/sampah/:id", dan catch-all "*" yang redirect ke "/".
- Layout global: Navbar (Beranda, Panduan, Kuis), Footer (Panduan, Kuis), Toaster.
- Beranda: hero pencarian + chip contoh, animasi "Lihat sampah masuk ke tempatnya" untuk 4 kategori (Organik, Anorganik, B3, Residu), kartu barang paling sering dicari, timeline 3 langkah. TIDAK ada seksi bento grid "Empat tempat sampah".
- Halaman /cari: input kata kunci dengan useDebounce 300 ms, filter kategori + checkbox "bisa didaur ulang", sinkron query param q/kategori/daur, fungsi search() dari lib/api.ts berbasis mockData, skeleton saat loading, highlight kata kunci, empty state dengan saran kata kunci, kartu hasil menuju /sampah/:id.
- Halaman /sampah/:id: getById + getRelated, menampilkan material, status daur ulang, cara pengelolaan, dampak lingkungan, tips, dan "sampah serupa" yang menuju detail lain. Jika error/tidak ditemukan → tombol kembali ke beranda.
- Halaman /panduan: 4 langkah praktis, tab kategori interaktif, jebakan yang sering bikin salah, CTA ke /kuis dan /cari, serta video edukasi.
- Halaman /kuis: state machine useQuiz dengan fase intro → bermain → hasil. Mulai kuis mengacak 10 soal dan urutan opsi. Saat bermain: pilih jawaban via klik atau angka 1-9, feedback benar/salah langsung muncul, tautan "Lihat detail" hanya untuk jawaban salah, lanjut via tombol/Enter/Spasi. Hasil menampilkan skor, predikat, review 10 jawaban, tombol "Ulangi kuis", dan "Cari sampah lain".
- Video edukasi PHINLA ("Yuk, Memilah Sampah") dipakai ulang di /kuis dan /panduan dengan iframe lazy-load dari youtube-nocookie.com.

Instruksi diagram:
- Buat 3 tab/halaman: "Alur Navigasi", "Alur Cari & Detail", "State Kuis".
- Gunakan ellipse untuk node awal, rhombus untuk keputusan, cylinder untuk penyimpanan/data, note untuk catatan global, dan rounded rectangle untuk proses biasa.
- Gunakan panah orthogonal berlabel (label singkat dalam Bahasa Indonesia) di atas panah.
- Warna: hijau untuk awal, kuning untuk keputusan/catatan, putih untuk proses, ungu untuk data, garis hitam tebal.
- Sertakan panah balik/loop: "coba lagi" dari saran kata kunci, "pilih serupa" dari detail, "acak ulang" dari hasil kuis, dan "kembali" dari fallback route.
- Output HANYA file .drawio berupa elemen <mxfile> berisi satu atau lebih <diagram> dengan <mxGraphModel><root> ... </root></mxGraphModel>. Jangan sertakan penjelasan di luar XML.
- Pastikan XML well-formed, semua id unik, dan setiap edge memiliki atribut source serta target yang merujuk ke node yang ada.
```

## Prompt singkat (versi cepat)

```text
Buat file .drawio valid untuk PilahYuk dengan 3 tab: Alur Navigasi, Alur Cari & Detail, State Kuis. Rute: /, /panduan, /kuis, /cari, /sampah/:id, fallback * → /. Alur cari: debounce 300 ms → filter → search(mockData) → hasil/kosong → detail; detail punya getRelated dan loop "sampah serupa". Alur kuis: intro → acak 10 soal → pilih jawaban (1-9) → feedback (Lihat detail hanya jika salah) → lanjut → hasil → ulangi/cari. Beranda punya animasi pilah 4 kategori dan kartu populer, tanpa bento grid. Label Bahasa Indonesia, panah orthogonal berlabel, XML rapi dan siap dibuka di draw.io.
```

## File yang sudah dihasilkan

- `docs/flowchart-pilahyuk.drawio` — 3 tab, XML tervalidasi (id unik, semua panah punya sumber/tujuan).

Cara buka: <https://app.diagrams.net/> → **File → Open From → Device** → pilih file tersebut. Bisa juga dibuka langsung dari VS Code dengan ekstensi Draw.io Integration.
