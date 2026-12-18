# PilahYuk

PilahYuk adalah aplikasi web edukasi pemilahan sampah rumah tangga. Pengguna bisa mencari nama barang untuk mengetahui kategori sampahnya, memahami cara mengelolanya, mempelajari panduan langkah demi langkah, dan menguji pemahaman lewat kuis interaktif.

Antarmuka memakai gaya visual *hand-drawn*/kertas dengan warna cerah, ilustrasi lokal, dan animasi ringan (GSAP).

## Fitur utama

- **Pencarian sampah** — cari berdasarkan nama, material, atau deskripsi; filter kategori dan status daur ulang; sinkron dengan query parameter URL.
- **Detail sampah** — kategori, material, status daur ulang, cara pengelolaan, dampak lingkungan, tips, dan barang serupa.
- **Animasi pemilahan** — ilustrasi sampah masuk ke empat tempat sampah: Organik, Anorganik, B3, dan Residu.
- **Panduan pemilahan** — empat langkah praktis, tab penjelasan per kategori, contoh barang, dan jebakan yang sering bikin salah pilih.
- **Kuis interaktif** — 10 soal acak (7 kategori + 3 daur ulang), umpan balik langsung, skor, predikat, dan review jawaban.
- **Multimedia** — video edukasi “Yuk, Memilah Sampah” dari Divers Clean Action Indonesia, dimuat secara lazy dengan iframe `youtube-nocookie.com`.
- **Navigasi global** — navbar (Beranda, Panduan, Kuis), footer, dan notifikasi Toast. Rute yang tidak dikenal otomatis kembali ke beranda.

## Halaman dan rute

| Rute | Halaman | Isi |
| --- | --- | --- |
| `/` | Beranda | Pencarian, chip contoh, animasi pemilahan, kartu barang populer, timeline 3 langkah |
| `/cari` | Hasil pencarian | Input dengan debounce 300 ms, filter, highlight kata kunci, hasil/detail kosong |
| `/panduan` | Panduan pemilahan | Langkah, tab kategori, jebakan, CTA kuis/pencarian, video edukasi |
| `/kuis` | Kuis | Intro → bermain → hasil, review jawaban, video edukasi |
| `/sampah/:id` | Detail sampah | Informasi lengkap satu barang + sampah serupa |
| `*` | Fallback | Redirect ke `/` |

Halaman admin sudah tidak tersedia.

## Teknologi

- React 19 + TypeScript
- Vite 8
- React Router 7
- Tailwind CSS 4
- GSAP + `@gsap/react` untuk animasi
- Lucide React untuk ikon
- Oxlint untuk linting
- Express 5 + MySQL (`mysql2`) untuk API & database data sampah
- Docker + Nginx untuk deployment

## Menjalankan secara lokal

Butuh Node.js 22, npm, dan MySQL yang sudah berjalan.

1. Siapkan database MySQL (contoh pakai Docker):

```bash
docker compose up -d db
```

2. Jalankan backend API (terminal 1):

```bash
cd server
npm install
npm run dev
```

Backend berjalan di `http://localhost:3001`. Saat start, backend otomatis membuat tabel `sampah` dan mengisi data awal (seed) jika tabel masih kosong.

3. Jalankan frontend (terminal 2):

```bash
npm ci
npm run dev
```

Frontend tersedia di `http://localhost:5173`. Request `/api/*` dari Vite akan diproxy ke backend (`localhost:3001`).

Konfigurasi database backend bisa diubah lewat environment variable: `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `PORT`.

Perintah lain:

```bash
npm run build     # type-check + build produksi ke dist/
npm run lint      # Oxlint
npm run preview   # pratinjau hasil build
```

## Menjalankan dengan Docker

```bash
docker compose up -d --build
```

- Frontend: <http://localhost:5173> (Nginx port 80 dipetakan ke 5173, `/api` diproxy ke backend)
- Backend API: <http://localhost:3001>
- MySQL: port `3306`

Kalau ingin membangun ulang image dan mengganti container yang lama:

```bash
docker compose up -d --build --force-recreate
```

> Data sampah sekarang disimpan di MySQL (tabel `sampah`). Backend Express (`server/`) menangani API dan melakukan migrasi + seed data awal secara otomatis saat start.

## Struktur singkat

```text
src/
├── pages/          # Home, SearchResults, Detail, Panduan, Quiz
├── components/
│   ├── layout/     # Hero, SortingScene, FrequentlySearched, Navbar, Footer, VideoEdukasi
│   ├── illustrations/ # ilustrasi sampah dan tempat sampah
│   └── ui/         # Button, Badge, Layout, Toast, dll.
├── data/           # quizData, panduanData
├── hooks/          # useQuiz, useDebounce
└── lib/            # api (HTTP client), gsap, categoryStyle, utils
server/
├── index.js        # Express API (/api/sampah)
├── db.js           # koneksi MySQL (mysql2 pool)
├── schema.sql      # skema tabel `sampah`
├── seed-data.js    # data awal sampah
└── seed.js         # migrasi + seed otomatis
docs/
├── flowchart-pilahyuk.drawio   # diagram alur aplikasi
└── prompt-flowchart.md         # prompt untuk membuat/mengubah diagram
```

## Diagram alur

File `docs/flowchart-pilahyuk.drawio` berisi tiga tab: **Alur Navigasi**, **Alur Cari & Detail**, dan **State Kuis**. Buka di <https://app.diagrams.net/> via **File → Open From → Device**. Prompt untuk membuat ulang diagram ada di `docs/prompt-flowchart.md`.

## Kredit video

Video edukasi yang dipakai: [Yuk, Memilah Sampah — Video Edukasi PHINLA](https://www.youtube.com/watch?v=37Yj84NjCGU) oleh Divers Clean Action Indonesia.
