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
- Docker + Nginx untuk deployment

## Menjalankan secara lokal

Butuh Node.js 22 dan npm.

```bash
npm ci
npm run dev
```

Aplikasi tersedia di `http://localhost:5173`.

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

- Frontend: <http://localhost:5173> (Nginx port 80 dipetakan ke 5173)
- MySQL: port `3306`

Kalau ingin membangun ulang image dan mengganti container yang lama:

```bash
docker compose build frontend
docker compose up -d --force-recreate
```

> Saat ini data sampah masih bersumber dari `src/data/mockData.ts` melalui `src/lib/api.ts`. Service MySQL sudah disiapkan di `docker-compose.yml`, tetapi belum dipakai oleh frontend.

## Struktur singkat

```text
src/
├── pages/          # Home, SearchResults, Detail, Panduan, Quiz
├── components/
│   ├── layout/     # Hero, SortingScene, FrequentlySearched, Navbar, Footer, VideoEdukasi
│   ├── illustrations/ # ilustrasi sampah dan tempat sampah
│   └── ui/         # Button, Badge, Layout, Toast, dll.
├── data/           # mockData, quizData, panduanData
├── hooks/          # useQuiz, useDebounce
└── lib/            # api, gsap, categoryStyle, utils
docs/
├── flowchart-pilahyuk.drawio   # diagram alur aplikasi
└── prompt-flowchart.md         # prompt untuk membuat/mengubah diagram
```

## Diagram alur

File `docs/flowchart-pilahyuk.drawio` berisi tiga tab: **Alur Navigasi**, **Alur Cari & Detail**, dan **State Kuis**. Buka di <https://app.diagrams.net/> via **File → Open From → Device**. Prompt untuk membuat ulang diagram ada di `docs/prompt-flowchart.md`.

## Kredit video

Video edukasi yang dipakai: [Yuk, Memilah Sampah — Video Edukasi PHINLA](https://www.youtube.com/watch?v=37Yj84NjCGU) oleh Divers Clean Action Indonesia.
