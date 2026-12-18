# PilahYuk

PilahYuk adalah aplikasi web edukasi pemilahan sampah rumah tangga. Pengguna bisa mencari nama barang untuk mengetahui kategori sampahnya, memahami cara mengelolanya, mempelajari panduan langkah demi langkah, menguji pemahaman lewat kuis interaktif, dan bermain game 3D pemilahan sampah.

Antarmuka memakai gaya visual *hand-drawn*/kertas dengan warna cerah, ilustrasi lokal, dan animasi ringan (GSAP).

## Fitur utama

- **Pencarian sampah** — cari berdasarkan nama, material, atau deskripsi; filter kategori dan status daur ulang; sinkron dengan query parameter URL.
- **Detail sampah** — kategori, material, status daur ulang, cara pengelolaan, dampak lingkungan, tips, dan barang serupa.
- **Animasi pemilahan** — ilustrasi sampah masuk ke empat tempat sampah: Organik, Anorganik, B3, dan Residu.
- **Panduan pemilahan** — empat langkah praktis, tab penjelasan per kategori, contoh barang, dan jebakan yang sering bikin salah pilih.
- **Kuis interaktif** — 10 soal acak per sesi dari pool 24 item sampah (campuran soal kategori & daur ulang), umpan balik langsung, skor, predikat, dan review jawaban.
- **Game 3D** — game "Pilah Yuk" untuk latihan memilah sampah secara interaktif.
- **Multimedia** — video edukasi “Yuk, Memilah Sampah” dari Divers Clean Action Indonesia, dimuat secara lazy dengan iframe `youtube-nocookie.com`.
- **Navigasi global** — navbar (Beranda, Panduan, Kuis, Game), footer, dan notifikasi Toast. Rute yang tidak dikenal otomatis kembali ke beranda.

## Halaman dan rute

| Rute | Halaman | Isi |
| --- | --- | --- |
| `/` | Beranda | Pencarian, chip contoh, animasi pemilahan, kartu barang populer, timeline 3 langkah |
| `/cari` | Hasil pencarian | Input dengan debounce 300 ms, filter, highlight kata kunci, hasil/detail kosong |
| `/panduan` | Panduan pemilahan | Langkah, tab kategori, jebakan, CTA kuis/pencarian, video edukasi |
| `/kuis` | Kuis | Intro → bermain → hasil, review jawaban, video edukasi |
| `/game` | Game 3D | Game pemilahan sampah interaktif |
| `/sampah/:id` | Detail sampah | Informasi lengkap satu barang + sampah serupa |
| `*` | Fallback | Redirect ke `/` |

Halaman admin sudah tidak tersedia.

## Teknologi

- React 19 + TypeScript
- Vite 8
- React Router 7
- Tailwind CSS 4
- GSAP + `@gsap/react` untuk animasi
- Three.js untuk game 3D
- Lucide React untuk ikon
- Oxlint untuk linting
- Express 5 + MySQL (`mysql2`) untuk API & database data sampah
- Docker + Nginx untuk deployment

## Data sampah (DB)

- Data sampah disimpan di MySQL tabel `sampah`.
- Backend (`server/`) menyediakan API: `GET/POST/PUT/DELETE /api/sampah`, plus `/api/sampah/popular` dan `/api/sampah/:id/related`.
- Saat backend start, database/tabel dibuat otomatis (`CREATE DATABASE IF NOT EXISTS ...` + `schema.sql`) dan data awal 24 item di-seed jika belum ada.
- Konfigurasi lewat `.env` (lihat `.env.example`). `.env` tidak di-commit.

Contoh `.env`:

```env
MYSQL_ROOT_PASSWORD=jusapelenak
MYSQL_DATABASE=pilahyuk

PORT=3001
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=jusapelenak
DB_NAME=pilahyuk
```

## Menjalankan secara lokal

Butuh Node.js 22, npm, dan MySQL yang sudah berjalan.

1. Siapkan `.env` (bisa salin dari `.env.example`) lalu nyalakan MySQL (contoh pakai Docker):

```bash
cp .env.example .env
docker compose up -d db
```

2. Jalankan backend API (terminal 1):

```bash
cd server
npm install
npm run dev
```

Backend berjalan di `http://localhost:3001`. Saat start, backend otomatis membuat DB/tabel `sampah` dan mengisi data awal jika belum ada.

3. Jalankan frontend (terminal 2):

```bash
npm ci
npm run dev
```

Frontend tersedia di `http://localhost:5173`. Request `/api/*` dari Vite akan diproxy ke backend (`localhost:3001`).

Perintah lain:

```bash
npm run build     # type-check + build produksi ke dist/
npm run lint      # Oxlint
npm run preview   # pratinjau hasil build
```

## Menjalankan dengan Docker

Pastikan file `.env` tersedia (untuk nama DB/password), lalu jalankan:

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

> Data sampah disimpan di MySQL (tabel `sampah`). Backend Express (`server/`) menangani API dan melakukan migrasi + seed data awal secara otomatis saat start.

## Struktur singkat

```text
src/
├── pages/          # Home, SearchResults, Detail, Panduan, Quiz, Game
├── components/
│   ├── layout/     # Hero, SortingScene, FrequentlySearched, Navbar, Footer, VideoEdukasi
│   ├── illustrations/ # ilustrasi/gambar sampah dan tempat sampah
│   └── ui/         # Button, Badge, Layout, Toast, dll.
├── data/           # quizData, panduanData
├── game/           # logika game 3D (Three.js)
├── hooks/          # useQuiz, useDebounce
├── lib/            # api (HTTP client), gsap, categoryStyle, utils
└── utils/          # utilitas (mis. fullscreen)
server/
├── index.js        # Express API (/api/sampah)
├── db.js           # koneksi MySQL (mysql2 pool) + auto-create DB
├── schema.sql      # skema tabel `sampah`
├── seed-data.js    # data awal 24 item sampah
├── seed.js         # migrasi + seed otomatis
└── Dockerfile      # image backend
docs/
├── flowchart-pilahyuk.drawio   # diagram alur aplikasi
└── prompt-flowchart.md         # prompt untuk membuat/mengubah diagram
```

## Diagram alur

File `docs/flowchart-pilahyuk.drawio` berisi tiga tab: **Alur Navigasi**, **Alur Cari & Detail**, dan **State Kuis**. Buka di <https://app.diagrams.net/> via **File → Open From → Device**. Prompt untuk membuat ulang diagram ada di `docs/prompt-flowchart.md`.

## Kredit video

Video edukasi yang dipakai: [Yuk, Memilah Sampah — Video Edukasi PHINLA](https://www.youtube.com/watch?v=37Yj84NjCGU) oleh Divers Clean Action Indonesia.
