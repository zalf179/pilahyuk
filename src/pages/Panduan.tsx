import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Search, X } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Badge } from '../components/ui/Badge'
import { VideoEdukasi } from '../components/layout/VideoEdukasi'
import { illustrationForName } from '../components/illustrations/getIllustration'
import { AnorganikBin, B3Bin, OrganicBin, ResiduBin } from '../components/illustrations/WasteBins'
import { kategoriStyle, jenisBadgeVariant } from '../lib/categoryStyle'
import { getAll } from '../lib/api'
import { JEBAKAN_PANDUAN, PANDUAN_KATEGORI } from '../data/panduanData'
import type { KategoriSampah, Sampah } from '../types/sampah'

const BIN: Record<KategoriSampah, typeof OrganicBin> = {
  Organik: OrganicBin,
  Anorganik: AnorganikBin,
  B3: B3Bin,
  Residu: ResiduBin,
}

const URUTAN_KATEGORI: KategoriSampah[] = ['Organik', 'Anorganik', 'B3', 'Residu']

const LANGKAH = [
  {
    judul: 'Siapkan empat wadah',
    isi: 'Beri label jelas di dapur: organik, anorganik, B3, dan residu. Bisa pakai ember, box, atau kantong bekas.',
  },
  {
    judul: 'Pilah di sumbernya',
    isi: 'Putuskan di tempat sampah dibuang, bukan nanti di TPA. Pisahkan sejak barang masih di tangan.',
  },
  {
    judul: 'Bersihkan yang bisa',
    isi: 'Bilas botol dan kaleng, pipihkan kardus, dan lepas tutup bila perlu. Keringkan agar tidak berbau.',
  },
  {
    judul: 'Serahkan ke jalur yang tepat',
    isi: 'Kompos untuk organik, bank sampah untuk anorganik, drop point untuk B3, dan pengangkutan untuk residu.',
  },
]

function HeroPanduan() {
  return (
    <section className="grid items-center gap-8 py-6 md:py-10 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="flex flex-col items-start gap-5">
        <span className="-rotate-2 rounded-md border-2 border-[var(--color-text)] bg-[var(--color-accent)] px-3 py-1 font-heading text-[11px] font-bold uppercase tracking-[0.14em] shadow-[3px_3px_0_0_var(--color-text)]">
          Panduan lengkap
        </span>
        <h1 className="font-heading text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
          Panduan <span className="marker-bg">milah</span> sampah dari dapur
        </h1>
        <p className="max-w-xl text-base leading-relaxed text-[var(--color-text-muted)] sm:text-lg">
          Empat wadah, satu kebiasaan kecil. Kenali isi masing-masing tempat sampah, cara menyiapkan barangnya,
          dan jebakan yang sering bikin salah pilih.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link to="/kuis">
            <Button size="lg" className="shadow-[4px_4px_0_0_var(--color-text)]">
              Uji dengan kuis <ArrowRight size={18} />
            </Button>
          </Link>
          <Link to="/cari">
            <Button variant="outline" size="lg" className="shadow-[4px_4px_0_0_var(--color-text)]">
              <Search size={18} /> Cari barang
            </Button>
          </Link>
        </div>
      </div>

      <div aria-hidden="true" className="relative mx-auto w-full max-w-md pb-6 pr-4 pt-4">
        <div className="quiz-grid-bg relative rotate-1 rounded-2xl border-2 border-[var(--color-text)] bg-[var(--color-surface)] p-5 shadow-[8px_8px_0_0_var(--color-text)]">
          <p className="border-b-2 border-dashed border-[var(--color-text)]/25 pb-3 font-heading text-xs font-bold uppercase tracking-widest">
            Empat wadah, empat warna
          </p>
          <div className="mt-5 grid grid-cols-4 gap-2">
            {URUTAN_KATEGORI.map((kategori) => {
              const Bin = BIN[kategori]
              const style = kategoriStyle[kategori]
              return (
                <div key={kategori} className="flex flex-col items-center gap-2">
                  <Bin className="h-auto w-full" />
                  <span
                    className="whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-bold"
                    style={{ backgroundColor: style.soft }}
                  >
                    {style.label}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
        <span className="absolute -left-3 top-8 -rotate-12 rounded-full border-2 border-[var(--color-text)] bg-[var(--color-surface-2)] px-3 py-1 font-heading text-xs font-extrabold shadow-[3px_3px_0_0_var(--color-text)]">
          Mulai dari dapur
        </span>
      </div>
    </section>
  )
}

function LangkahPanduan() {
  return (
    <section className="py-8">
      <div className="mb-6 max-w-2xl">
        <h2 className="font-heading text-2xl font-extrabold tracking-tight md:text-4xl">
          Langkahnya <span className="marker-bg">empat</span> saja
        </h2>
        <p className="mt-2 text-[var(--color-text-muted)]">Lakukan berurutan sampai jadi kebiasaan otomatis.</p>
      </div>
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {LANGKAH.map((langkah, i) => (
          <li
            key={langkah.judul}
            className="card-hover-lift flex flex-col gap-3 rounded-xl border-2 border-[var(--color-text)] bg-[var(--color-surface)] p-5 shadow-[3px_3px_0_0_var(--color-text)]"
          >
            <span className="grid h-10 w-10 place-items-center rounded-lg border-2 border-[var(--color-text)] bg-[var(--color-accent)] font-heading text-lg font-extrabold">
              {i + 1}
            </span>
            <h3 className="font-heading text-lg font-extrabold leading-tight">{langkah.judul}</h3>
            <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">{langkah.isi}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

function DetailKategori({ items }: { items: Sampah[] }) {
  const [aktif, setAktif] = useState<KategoriSampah>('Organik')
  const panduan = PANDUAN_KATEGORI.find((item) => item.kategori === aktif) ?? PANDUAN_KATEGORI[0]
  const style = kategoriStyle[aktif]
  const Bin = BIN[aktif]
  const contoh = items.filter((item) => item.kategori === aktif)

  return (
    <section className="py-8">
      <div className="mb-6 max-w-2xl">
        <h2 className="font-heading text-2xl font-extrabold tracking-tight md:text-4xl">
          Isi <span className="marker-bg">masing-masing</span> tempat sampah
        </h2>
        <p className="mt-2 text-[var(--color-text-muted)]">Klik warnanya untuk melihat isi, langkah, dan contoh barangnya.</p>
      </div>

      <div role="group" aria-label="Pilih kategori sampah" className="flex flex-wrap gap-2">
        {URUTAN_KATEGORI.map((kategori) => {
          const pilihan = kategoriStyle[kategori]
          const dipilih = kategori === aktif
          return (
            <button
              key={kategori}
              type="button"
              onClick={() => setAktif(kategori)}
              aria-pressed={dipilih}
              className="rounded-full border-2 border-[var(--color-text)] px-4 py-2 font-heading text-sm font-bold shadow-[3px_3px_0_0_var(--color-text)] transition-transform duration-200 hover:-translate-y-0.5"
              style={{ backgroundColor: dipilih ? pilihan.bg : pilihan.soft, color: dipilih ? pilihan.fg : '#16301F' }}
            >
              {pilihan.label}
            </button>
          )
        })}
      </div>

      <div className="mt-5 overflow-hidden rounded-2xl border-2 border-[var(--color-text)] bg-[var(--color-surface)] shadow-[6px_6px_0_0_var(--color-text)]">
        <div className="grid gap-5 p-5 sm:p-7 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
          <div className="flex flex-col items-center gap-3 rounded-xl border-2 border-dashed border-[var(--color-text)]/25 p-4" style={{ backgroundColor: style.soft }}>
            <Bin className="h-28 w-auto" />
            <p className="text-center text-sm leading-relaxed text-[var(--color-text-muted)]">{panduan.ringkas}</p>
          </div>

          <div className="flex flex-col gap-4">
            <div>
              <h3 className="font-heading text-2xl font-extrabold">{panduan.kategori}</h3>
              <p className="mt-1 text-xs font-bold uppercase tracking-widest text-[var(--color-text-muted)]">
                Cara mengelolanya
              </p>
              <ul className="mt-2 space-y-1.5">
                {panduan.langkah.map((langkah) => (
                  <li key={langkah} className="flex items-start gap-2 text-sm leading-relaxed">
                    <Check size={16} className="mt-1 shrink-0" style={{ color: style.bg }} aria-hidden="true" />
                    <span>{langkah}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border-2 border-[var(--color-text)]/15 bg-[var(--color-surface-2)]/60 p-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Hati-hati</p>
              <p className="mt-1 text-sm leading-relaxed">{panduan.perhatian}</p>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                Contoh di database ({contoh.length})
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {contoh.map((item) => (
                  <Link
                    key={item.id_sampah}
                    to={`/sampah/${item.id_sampah}`}
                    className="flex items-center gap-2 rounded-full border-2 border-[var(--color-text)]/20 bg-[var(--color-surface)] py-1 pl-1 pr-3 text-xs font-bold transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-text)] hover:shadow-[2px_2px_0_0_var(--color-text)]"
                  >
                    <span className="grid h-7 w-7 place-items-center">
                      {illustrationForName(item.nama_sampah, 28, 'h-full w-auto max-w-full object-contain')}
                    </span>
                    {item.nama_sampah}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function JebakanPanduan({ items }: { items: Sampah[] }) {
  return (
    <section className="py-8">
      <div className="mb-6 max-w-2xl">
        <h2 className="font-heading text-2xl font-extrabold tracking-tight md:text-4xl">
          Jebakan yang sering bikin <span className="marker-bg">salah</span>
        </h2>
        <p className="mt-2 text-[var(--color-text-muted)]">Empat barang yang paling sering tertukar tempatnya.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {JEBAKAN_PANDUAN.map((jebakan) => {
          const item = items.find((sampah) => sampah.id_sampah === jebakan.id)
          if (!item) return null
          return (
            <article
              key={jebakan.id}
              className="rounded-xl border-2 border-[var(--color-text)] bg-[var(--color-surface)] p-4 shadow-[3px_3px_0_0_var(--color-text)]"
            >
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 shrink-0 place-items-center">
                  {illustrationForName(item.nama_sampah, 48, 'h-full w-auto max-w-full object-contain')}
                </div>
                <div>
                  <h3 className="font-heading text-base font-extrabold leading-tight">{item.nama_sampah}</h3>
                  <Badge variant={jenisBadgeVariant(item.kategori)} className="mt-1">
                    {item.kategori}
                  </Badge>
                </div>
              </div>
              <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                <X size={16} className="mt-1 shrink-0 text-[#C62828]" aria-hidden="true" />
                {jebakan.salah}
              </p>
              <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed">
                <Check size={16} className="mt-1 shrink-0 text-[#2E7D32]" aria-hidden="true" />
                {jebakan.benar}
              </p>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export function Panduan() {
  const [items, setItems] = useState<Sampah[]>([])

  useEffect(() => {
    let active = true
    getAll({ pageSize: 100 })
      .then((res) => {
        if (active) setItems(res.items)
      })
      .catch(() => {
        // Panduan statis tetap bisa ditampilkan; contoh dari DB hanya pelengkap.
      })
    return () => {
      active = false
    }
  }, [])

  return (
    <div className="flex flex-col">
      <HeroPanduan />
      <LangkahPanduan />
      <DetailKategori items={items} />
      <JebakanPanduan items={items} />

      <section className="mt-6 flex flex-col items-start gap-4 rounded-2xl border-2 border-[var(--color-text)] bg-[var(--color-accent)] p-6 shadow-[6px_6px_0_0_var(--color-text)] sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-heading text-2xl font-extrabold tracking-tight">Sudah siap praktik?</h2>
          <p className="mt-1 max-w-lg text-sm leading-relaxed text-[var(--color-text-muted)]">
            Coba kuis 10 soal untuk menguji pemahamanmu, atau cari nama barang tertentu kalau masih ragu.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/kuis">
            <Button className="border-2 border-[var(--color-text)] shadow-[3px_3px_0_0_var(--color-text)]">
              Kerjakan kuis <ArrowRight size={17} />
            </Button>
          </Link>
          <Link to="/cari">
            <Button variant="secondary" className="border-2 border-[var(--color-text)] shadow-[3px_3px_0_0_var(--color-text)]">
              Cari sampah
            </Button>
          </Link>
        </div>
      </section>

      <VideoEdukasi />
    </div>
  )
}
