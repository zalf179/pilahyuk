import { useEffect, useMemo, useRef, useState } from 'react'
import type { ComponentType } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Ban, Check, Recycle, RotateCcw, X } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { VideoEdukasi } from '../components/layout/VideoEdukasi'
import { kategoriStyle } from '../lib/categoryStyle'
import { illustrationForName } from '../components/illustrations/getIllustration'
import { BottleCap, Leaf, PaperScrap } from '../components/illustrations/HeroItems'
import { AnorganikBin, B3Bin, OrganicBin, ResiduBin } from '../components/illustrations/WasteBins'
import type { OpsiSoal, SoalKuis } from '../data/quizData'
import { buildSoalKuis } from '../data/quizData'
import { getAll } from '../lib/api'
import { useQuiz } from '../hooks/useQuiz'
import type { KategoriSampah, Sampah } from '../types/sampah'
import './quiz.css'

type IlustrasiProps = { width?: number; height?: number; className?: string }

const BIN: Record<KategoriSampah, ComponentType<IlustrasiProps>> = {
  Organik: OrganicBin,
  Anorganik: AnorganikBin,
  B3: B3Bin,
  Residu: ResiduBin,
}

function labelOpsi(soal: SoalKuis, value: string): string {
  return soal.opsi.find((opsi) => opsi.value === value)?.label ?? value
}

type OpsiJawabanProps = {
  opsi: OpsiSoal
  nomor: number
  pilihan: string | null
  jawaban: string
  onPilih: (value: string) => void
}

function OpsiJawaban({ opsi, nomor, pilihan, jawaban, onPilih }: OpsiJawabanProps) {
  const sudahMenjawab = pilihan !== null
  const benar = opsi.value === jawaban
  const dipilih = opsi.value === pilihan
  const warna = opsi.kategori ? kategoriStyle[opsi.kategori] : null
  const Bin = opsi.kategori ? BIN[opsi.kategori] : null
  const Icon = opsi.value === 'ya' ? Recycle : Ban

  const keadaan = sudahMenjawab
    ? benar
      ? 'border-[#2E7D32] bg-[#E3EEDF]'
      : dipilih
        ? 'border-[#C62828] bg-[#F6DEDE]'
        : 'border-[var(--color-text)]/25 bg-[var(--color-surface)] opacity-55'
    : 'border-[var(--color-text)] bg-[var(--color-surface)] hover:-translate-y-1 hover:shadow-[5px_5px_0_0_var(--color-text)]'

  return (
    <button
      type="button"
      onClick={() => onPilih(opsi.value)}
      disabled={sudahMenjawab}
      aria-pressed={dipilih}
      className={`flex min-h-[104px] flex-col items-start gap-2 rounded-xl border-2 p-3 text-left shadow-[3px_3px_0_0_var(--color-text)] transition-all duration-200 ${keadaan} ${
        sudahMenjawab ? 'cursor-default' : 'cursor-pointer'
      }`}
    >
      <span className="flex w-full items-center justify-between font-heading text-[11px] font-bold tracking-widest text-[var(--color-text-muted)]">
        <span>{String(nomor).padStart(2, '0')}</span>
        {sudahMenjawab && benar && <Check size={18} className="text-[#2E7D32]" aria-label="Jawaban benar" />}
        {sudahMenjawab && dipilih && !benar && <X size={18} className="text-[#C62828]" aria-label="Jawaban salah" />}
      </span>

      <span className="flex w-full items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center">
          {Bin ? <Bin className="h-11 w-auto" /> : <Icon size={30} strokeWidth={2.2} className="text-[var(--color-text)]" />}
        </span>
        <span className="min-w-0">
          <span className="block font-heading text-base font-extrabold leading-tight sm:text-lg">{opsi.label}</span>
          <span className="mt-0.5 block text-[11px] leading-tight text-[var(--color-text-muted)] sm:text-xs">
            {opsi.caption}
          </span>
        </span>
      </span>

      {warna && (
        <span
          aria-hidden="true"
          className="mt-auto h-1 w-full rounded-full"
          style={{ backgroundColor: warna.bg }}
        />
      )}
    </button>
  )
}

function Intro({ onMulai, total }: { onMulai: () => void; total: number }) {
  return (
    <section className="grid items-center gap-10 py-6 md:py-10 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="flex flex-col items-start gap-5">
        <span className="-rotate-2 rounded-md border-2 border-[var(--color-text)] bg-[var(--color-accent)] px-3 py-1 font-heading text-[11px] font-bold uppercase tracking-[0.14em] shadow-[3px_3px_0_0_var(--color-text)]">
          Latihan pilah sampah
        </span>
        <h1 className="font-heading text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
          Seberapa <span className="marker-bg">jago</span> kamu milah sampah?
        </h1>
        <p className="max-w-xl text-base leading-relaxed text-[var(--color-text-muted)] sm:text-lg">
          {total} pertanyaan singkat untuk menguji instingmu: masuk organik, anorganik, B3, atau residu?
          Ada juga soal daur ulangnya. Nilai dan penjelasannya langsung muncul, jadi bisa belajar sambil main.
        </p>

        <ul className="flex flex-wrap gap-2" aria-label="Tentang kuis">
          {['± 2 menit', 'Pilihan ganda', 'Bisa ulang terus'].map((info) => (
            <li
              key={info}
              className="rounded-full border-2 border-[var(--color-text)]/25 bg-[var(--color-surface)] px-3 py-1 text-xs font-bold text-[var(--color-text-muted)]"
            >
              {info}
            </li>
          ))}
        </ul>

        <Button size="lg" onClick={onMulai} className="shadow-[4px_4px_0_0_var(--color-text)]">
          Mulai kuis <ArrowRight size={18} />
        </Button>
        <p className="text-xs text-[var(--color-text-muted)]">Nggak perlu daftar, nilaimu nggak disimpan.</p>
      </div>

      <div aria-hidden="true" className="relative mx-auto w-full max-w-md pb-10 pr-4 pt-4">
        <Leaf className="absolute -left-2 -top-1 h-14 w-14 -rotate-12" />
        <BottleCap className="absolute right-2 top-2 h-10 w-10 rotate-12" />
        <PaperScrap className="absolute bottom-0 left-0 h-14 w-14 rotate-6" />

        <div className="quiz-grid-bg relative rotate-2 rounded-2xl border-2 border-[var(--color-text)] bg-[var(--color-surface)] p-5 shadow-[8px_8px_0_0_var(--color-text)]">
          <div className="flex items-center justify-between border-b-2 border-dashed border-[var(--color-text)]/25 pb-3 font-heading text-[11px] font-bold uppercase tracking-widest">
            <span>Kartu contoh</span>
            <span>01 / {total}</span>
          </div>
          <div className="my-5 flex flex-col items-center gap-3">
            <div className="flex h-24 w-24 items-center justify-center rounded-xl border-2 border-dashed border-[var(--color-text)]/30 bg-[var(--color-surface-2)]">
              {illustrationForName('Kulit Pisang', 80, 'h-full w-auto max-w-full object-contain')}
            </div>
            <p className="text-center font-heading text-lg font-extrabold">Ke mana kulit pisang harus dibuang?</p>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {(['Organik', 'Anorganik', 'B3', 'Residu'] as KategoriSampah[]).map((kategori) => {
              const Bin = BIN[kategori]
              return <Bin key={kategori} className="h-auto w-full" />
            })}
          </div>
        </div>

        <span className="absolute -left-4 top-10 rotate-[-14deg] rounded-full border-2 border-[var(--color-text)] bg-[var(--color-surface-2)] px-3 py-1 font-heading text-xs font-extrabold shadow-[3px_3px_0_0_var(--color-text)]">
          Siap?
        </span>
        <img
          src="/pilahyuk-mascot.svg"
          alt=""
          className="absolute -bottom-6 -right-1 h-16 w-auto max-w-[45%] -rotate-6 drop-shadow-[3px_4px_0_rgba(22,48,31,0.18)] sm:-bottom-8 sm:-right-2 sm:h-20"
        />
      </div>
    </section>
  )
}

type PermainanProps = {
  soal: SoalKuis
  nomor: number
  total: number
  skor: number
  pilihan: string | null
  onJawab: (value: string) => void
  onLanjut: () => void
}

function Permainan({ soal, nomor, total, skor, pilihan, onJawab, onLanjut }: PermainanProps) {
  const judulRef = useRef<HTMLHeadingElement>(null)
  const benar = pilihan !== null && pilihan === soal.jawaban
  const selesai = nomor === total

  useEffect(() => {
    judulRef.current?.focus()
  }, [nomor])

  return (
    <section className="py-6 md:py-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="font-heading text-sm font-extrabold uppercase tracking-widest">
            Soal {String(nomor).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <span className="rounded-full border-2 border-[var(--color-text)]/20 bg-[var(--color-surface)] px-2.5 py-0.5 text-xs font-bold text-[var(--color-text-muted)]">
            {skor} benar
          </span>
        </div>
        <div
          className="flex w-full max-w-xs items-center gap-1"
          role="progressbar"
          aria-valuenow={nomor}
          aria-valuemin={1}
          aria-valuemax={total}
          aria-label="Progres kuis"
        >
          {Array.from({ length: total }, (_, i) => (
            <span
              key={i}
              aria-hidden="true"
              className={`h-2 flex-1 rounded-full border border-[var(--color-text)]/20 ${
                i + 1 < nomor ? 'bg-[var(--color-text)]' : i + 1 === nomor ? 'bg-[var(--color-accent)]' : 'bg-[var(--color-surface-2)]'
              }`}
            />
          ))}
        </div>
      </div>

      <div key={soal.id} className="quiz-card-in overflow-hidden rounded-2xl border-2 border-[var(--color-text)] bg-[var(--color-surface)] shadow-[6px_6px_0_0_var(--color-text)]">
        <div className="quiz-grid-bg grid gap-5 p-5 sm:p-7 md:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] md:gap-8">
          <div className="flex flex-col items-center gap-3 rounded-xl border-2 border-dashed border-[var(--color-text)]/30 bg-[var(--color-surface-2)]/60 p-4">
            <div className="flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
              {illustrationForName(soal.item.nama_sampah, 112, 'h-full w-auto max-w-full object-contain')}
            </div>
            <p className="text-center font-heading text-lg font-extrabold leading-tight">{soal.item.nama_sampah}</p>
            <p className="text-center text-xs leading-relaxed text-[var(--color-text-muted)]">{soal.item.material}</p>
          </div>

          <div className="flex flex-col">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
              {soal.tipe === 'kategori' ? 'Pilih tempat sampah' : 'Pilih jawaban'}
            </span>
            <h2 ref={judulRef} tabIndex={-1} className="mt-1 font-heading text-2xl font-extrabold leading-tight tracking-tight outline-none sm:text-3xl">
              {soal.pertanyaan}
            </h2>
            <p className="mt-2 text-sm text-[var(--color-text-muted)]">
              Tekan angka 1–{soal.opsi.length} atau klik jawaban.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {soal.opsi.map((opsi, i) => (
                <OpsiJawaban
                  key={opsi.value}
                  opsi={opsi}
                  nomor={i + 1}
                  pilihan={pilihan}
                  jawaban={soal.jawaban}
                  onPilih={onJawab}
                />
              ))}
            </div>
          </div>
        </div>

        {pilihan !== null && (
          <div
            role="status"
            aria-live="polite"
            className={`flex flex-col gap-3 border-t-2 border-[var(--color-text)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7 ${
              benar ? 'bg-[#E3EEDF]' : 'bg-[#F6DEDE]'
            }`}
          >
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 font-heading text-base font-extrabold">
                {benar ? <Check size={18} className="text-[#2E7D32]" /> : <X size={18} className="text-[#C62828]" />}
                {benar ? 'Tepat sekali!' : `Belum tepat — jawabannya ${labelOpsi(soal, soal.jawaban)}.`}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[var(--color-text-muted)]">{soal.penjelasan}</p>
              {!benar && (
                <Link
                  to={`/sampah/${soal.item.id_sampah}`}
                  className="mt-2 inline-block text-xs font-bold underline decoration-2 underline-offset-4 hover:text-[var(--color-secondary)]"
                >
                  Lihat detail {soal.item.nama_sampah.toLowerCase()} →
                </Link>
              )}
            </div>
            <Button onClick={onLanjut} className="shrink-0 shadow-[3px_3px_0_0_var(--color-text)]">
              {selesai ? 'Lihat hasil' : 'Soal berikutnya'} <ArrowRight size={18} />
            </Button>
          </div>
        )}
      </div>

      <p className="mt-4 text-center text-xs text-[var(--color-text-muted)]">
        {pilihan === null ? 'Pilih dulu jawabanmu, lalu tekan Enter untuk lanjut.' : 'Tekan Enter untuk melanjutkan.'}
      </p>
    </section>
  )
}

type HasilProps = {
  skor: number
  total: number
  riwayat: { soal: SoalKuis; pilihan: string; benar: boolean }[]
  onUlang: () => void
}

function Hasil({ skor, total, riwayat, onUlang }: HasilProps) {
  const rasio = total > 0 ? skor / total : 0
  const predikat =
    rasio === 1 ? 'Juara Pilah!' : rasio >= 0.8 ? 'Mantap, hampir sempurna!' : rasio >= 0.6 ? 'Lumayan, terus asah!' : 'Yuk, ulang lagi!'

  return (
    <section className="flex flex-col gap-8 py-6 md:py-10">
      <div className="grid gap-5 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div className="quiz-grid-bg relative flex flex-col items-start justify-center overflow-hidden rounded-2xl border-2 border-[var(--color-text)] bg-[var(--color-text)] p-7 text-[var(--color-bg)] shadow-[6px_6px_0_0_var(--color-accent)]">
          <span className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-accent)]">Skor akhir</span>
          <p className="mt-2 font-heading text-7xl font-extrabold leading-none text-[var(--color-accent)] sm:text-8xl">
            {skor}
            <span className="text-3xl text-[var(--color-bg)]/60 sm:text-4xl"> / {total}</span>
          </p>
          <p className="mt-4 font-heading text-2xl font-extrabold">{predikat}</p>
          <PaperScrap className="absolute -bottom-8 -right-4 h-28 w-28 opacity-20" />
        </div>

        <div className="flex flex-col items-start gap-5 rounded-2xl border-2 border-[var(--color-text)] bg-[var(--color-surface)] p-7 shadow-[6px_6px_0_0_var(--color-text)]">
          <div>
            <h1 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">Hasil <span className="marker-bg">pilah</span> kamu</h1>
            <p className="mt-3 max-w-lg text-[var(--color-text-muted)]">
              {rasio >= 0.8
                ? 'Instingmu sudah tajam. Baca review singkat di bawah kalau ada yang masih bikin ragu.'
                : 'Salah jawaban itu justru yang paling berguna. Cek penjelasannya, lalu coba lagi ya.'}
            </p>
          </div>
          <div className="grid w-full grid-cols-2 gap-3">
            <div className="rounded-xl border-2 border-[var(--color-text)]/15 bg-[#E3EEDF] px-4 py-3">
              <p className="font-heading text-2xl font-extrabold text-[#2E7D32]">{skor}</p>
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Benar</p>
            </div>
            <div className="rounded-xl border-2 border-[var(--color-text)]/15 bg-[#F6DEDE] px-4 py-3">
              <p className="font-heading text-2xl font-extrabold text-[#C62828]">{total - skor}</p>
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Perlu dilatih</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button onClick={onUlang} className="shadow-[3px_3px_0_0_var(--color-text)]">
              <RotateCcw size={17} /> Ulangi kuis
            </Button>
            <Link to="/cari">
              <Button variant="outline" className="shadow-[3px_3px_0_0_var(--color-text)]">
                Cari sampah lain
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div>
        <h2 className="font-heading text-2xl font-extrabold tracking-tight md:text-3xl">Review jawaban</h2>
        <ol className="mt-4 grid gap-3 md:grid-cols-2">
          {riwayat.map((jawaban, i) => (
            <li
              key={jawaban.soal.id}
              className="rounded-xl border-2 border-[var(--color-text)] bg-[var(--color-surface)] p-4 shadow-[3px_3px_0_0_var(--color-text)]"
            >
              <div className="flex items-start gap-3">
                <span className="font-heading text-xs font-bold text-[var(--color-text-muted)]">#{String(i + 1).padStart(2, '0')}</span>
                <div className="w-11 shrink-0">{illustrationForName(jawaban.soal.item.nama_sampah, 44)}</div>
                <div className="min-w-0 flex-1">
                  <p className="font-heading text-base font-extrabold leading-tight">{jawaban.soal.item.nama_sampah}</p>
                  <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                    Kamu: <strong>{labelOpsi(jawaban.soal, jawaban.pilihan)}</strong>
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)]">
                    Benar: <strong>{labelOpsi(jawaban.soal, jawaban.soal.jawaban)}</strong>
                  </p>
                </div>
                {jawaban.benar ? (
                  <Check size={20} className="shrink-0 text-[#2E7D32]" aria-label="Benar" />
                ) : (
                  <X size={20} className="shrink-0 text-[#C62828]" aria-label="Salah" />
                )}
              </div>
              <details className="mt-3 border-t border-[var(--color-text)]/15 pt-2">
                <summary className="cursor-pointer font-heading text-xs font-bold underline decoration-2 underline-offset-4">
                  Lihat penjelasan
                </summary>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">{jawaban.soal.penjelasan}</p>
              </details>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Quiz() {
  const [items, setItems] = useState<Sampah[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    setLoading(true)
    getAll({ pageSize: 100 })
      .then((res) => {
        if (!active) return
        setItems(res.items)
        setError(null)
      })
      .catch((err) => {
        if (!active) return
        setError(err instanceof Error ? err.message : 'Gagal memuat data kuis')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const soalKuis = useMemo(() => buildSoalKuis(items), [items])
  const { fase, soalSekarang, indeks, total, totalSesi, pilihan, riwayat, skor, mulai, jawab, lanjut } = useQuiz(soalKuis)

  useEffect(() => {
    if (fase !== 'bermain' || !soalSekarang) return

    const handleKeydown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      if (event.target instanceof HTMLElement && event.target.closest('button, a, input, textarea, select')) return

      if (pilihan === null && /^[1-9]$/.test(event.key)) {
        const opsi = soalSekarang.opsi[Number(event.key) - 1]
        if (opsi) jawab(opsi.value)
      } else if (pilihan !== null && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault()
        lanjut()
      }
    }

    window.addEventListener('keydown', handleKeydown)
    return () => window.removeEventListener('keydown', handleKeydown)
  }, [fase, soalSekarang, pilihan, jawab, lanjut])

  return (
    <>
      {loading ? (
        <section className="py-16 text-center">
          <p className="font-heading text-lg font-bold text-[var(--color-text-muted)]">Memuat soal kuis...</p>
        </section>
      ) : error ? (
        <section className="py-16 text-center">
          <p className="font-heading text-lg font-bold text-[#C62828]">Gagal memuat data kuis</p>
          <p className="mt-2 text-sm text-[var(--color-text-muted)]">{error}</p>
        </section>
      ) : fase === 'intro' || !soalSekarang ? (
        <Intro onMulai={mulai} total={totalSesi} />
      ) : fase === 'hasil' ? (
        <Hasil skor={skor} total={total} riwayat={riwayat} onUlang={mulai} />
      ) : (
        <Permainan
          soal={soalSekarang}
          nomor={indeks + 1}
          total={total}
          skor={skor}
          pilihan={pilihan}
          onJawab={jawab}
          onLanjut={lanjut}
        />
      )}
      <VideoEdukasi />
    </>
  )
}
