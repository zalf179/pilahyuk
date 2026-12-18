import { useRef } from 'react'
import type { ComponentType } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { enterFullscreen } from '../../utils/fullscreen.js'
import { gsap, useGSAP } from '../../lib/gsap'
import { kategoriStyle } from '../../lib/categoryStyle'
import { SearchBar } from '../SearchBar'
import { OrganicBin, AnorganikBin, B3Bin, ResiduBin } from '../illustrations/WasteBins'
import type { KategoriSampah } from '../../types/sampah'

type Slot = {
  kategori: KategoriSampah
}

const SLOTS: Slot[] = [
  { kategori: 'Organik' },
  { kategori: 'Anorganik' },
  { kategori: 'B3' },
  { kategori: 'Residu' },
]

const BIN_COMPONENTS: Record<
  KategoriSampah,
  ComponentType<{ width?: number; height?: number; className?: string }>
> = {
  Organik: OrganicBin,
  Anorganik: AnorganikBin,
  B3: B3Bin,
  Residu: ResiduBin,
}

const CHIPS = ['botol plastik', 'baterai', 'kardus', 'kulit pisang']

export function Hero() {
  const navigate = useNavigate()
  const heroRef = useRef<HTMLElement>(null)

  const goToSearch = (q: string) => navigate(`/cari?q=${encodeURIComponent(q.trim())}`)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      const q = gsap.utils.selector(heroRef)
      const fullMotionQuery = import.meta.env.DEV ? 'all' : '(prefers-reduced-motion: no-preference)'
      const reducedMotionQuery = import.meta.env.DEV ? 'not all' : '(prefers-reduced-motion: reduce)'

      mm.add(fullMotionQuery, () => {
        const headlineWords = q('[data-hero-headline-word]')
        const headline = gsap.timeline({ defaults: { ease: 'power3.out' } })

        headline.fromTo(
          q('[data-anim="hero-intro"]'),
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, clearProps: 'transform,opacity' },
          0,
        )
        headline.fromTo(
          headlineWords,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.45, stagger: 0.06, clearProps: 'transform,opacity' },
          0,
        )
        headline.fromTo(
          q('[data-hero-marker]'),
          { scaleX: 0 },
          { scaleX: 1, duration: 0.36, ease: 'power2.out', transformOrigin: 'left center' },
          0.95,
        )
        headline.fromTo(
          q('[data-hero-bin]'),
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.58,
            ease: 'back.out(1.4)',
            stagger: 0.12,
            clearProps: 'transform,opacity',
          },
          1.35,
        )

      })

      // Lids wiggle only when reduced motion is not requested.
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          q('[data-bin-lid]'),
          { rotation: -4 },
          {
            rotation: 0,
            duration: 0.25,
            ease: 'power1.out',
            repeat: -1,
            repeatDelay: 3.7,
            stagger: 0.16,
            delay: 2.25,
            transformOrigin: '50% 100%',
          },
        )
      })

      mm.add(reducedMotionQuery, () => {
        gsap.set(q('[data-hero-headline-word]'), { opacity: 1, y: 0 })
        gsap.set(q('[data-hero-marker]'), { scaleX: 1, transformOrigin: 'left center' })
        gsap.set(q('[data-anim="hero-intro"]'), { opacity: 1, y: 0 })
        gsap.set(q('[data-hero-bin]'), { opacity: 1, y: 0 })
      })

      return () => mm.revert()
    },
    { scope: heroRef },
  )

  return (
    <section ref={heroRef} className="relative">
      <div className="grid items-center gap-7 py-6 md:py-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8">
        {/* Kolom kiri: judul + pencarian */}
        <div
          data-layer="text"
          className="flex flex-col items-start gap-5 will-change-transform"
        >
          <p
            data-anim="hero-intro"
            className="inline-block -rotate-2 rounded-md border-2 border-[var(--color-text)] bg-[var(--color-accent)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--color-accent-foreground)] shadow-[3px_3px_0_0_var(--color-text)]"
          >
            Panduan pilah sampah rumah tangga
          </p>

          <h1
            aria-label="Bingung buang sampah ke mana? Semua ada tempatnya."
            className="font-heading text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl"
          >
            <span data-hero-headline-word aria-hidden="true" className="hero-headline-word will-change-transform">Bingung</span>{' '}
            <span data-hero-headline-word aria-hidden="true" className="hero-headline-word will-change-transform">buang</span>{' '}
            <span data-hero-headline-word aria-hidden="true" className="hero-headline-word will-change-transform">sampah</span>{' '}
            <span data-hero-headline-word aria-hidden="true" className="hero-headline-word will-change-transform">ke</span>{' '}
            <span data-hero-headline-word aria-hidden="true" className="hero-headline-word will-change-transform">mana?</span>{' '}
            <br className="hidden md:inline" />
            <span data-hero-headline-word aria-hidden="true" className="hero-headline-word will-change-transform">Semua</span>{' '}
            <span data-hero-headline-word aria-hidden="true" className="hero-headline-word will-change-transform">ada</span>{' '}
            <span data-hero-headline-word aria-hidden="true" className="hero-headline-word will-change-transform">
              <span className="relative inline-block">
                <span
                  data-hero-marker
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-[0.08em] h-[0.56em] origin-left bg-[var(--color-accent)]"
                />
                <span className="relative">tempatnya.</span>
              </span>
            </span>
          </h1>

          <p data-anim="hero-intro" className="max-w-xl text-base leading-relaxed text-[var(--color-text-muted)] sm:text-lg">
            Ketik nama barangnya — botol, baterai, kulit pisang — langsung kelihatan masuk
            tempat sampah mana dan harus diapakan berikutnya.
          </p>

          <div data-anim="hero-intro" className="w-full">
            <SearchBar onSearch={goToSearch} />
          </div>

          <div data-anim="hero-intro" className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
              Coba:
            </span>
            {CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => goToSearch(chip)}
                className="rounded-full border-2 border-[var(--color-text)]/20 bg-[var(--color-surface)] px-4 py-1.5 text-sm font-semibold text-[var(--color-text)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-text)] hover:shadow-[2px_2px_0_0_var(--color-text)]"
              >
                {chip}
              </button>
            ))}
          </div>

          <div data-anim="hero-intro">
            <Link
              to="/game"
              onClick={() => void enterFullscreen()}
              className="inline-flex items-center gap-2 rounded-md border-2 border-[var(--color-text)] bg-[var(--color-accent)] px-4 py-2 text-sm font-bold text-[var(--color-accent-foreground)] shadow-[3px_3px_0_0_var(--color-text)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_var(--color-text)]"
            >
              Main Game Pilah Yuk Rush
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        {/* Kolom kanan: empat tempat sampah */}
        <div
          aria-hidden="true"
          className="hero-illustration relative mx-auto w-full max-w-[380px] sm:max-w-[420px] lg:max-w-none"
        >
          <div className="flex items-end justify-center gap-0.5 sm:gap-2 md:gap-4">
            {SLOTS.map((slot) => {
              const Bin = BIN_COMPONENTS[slot.kategori]
              const style = kategoriStyle[slot.kategori]
              return (
                <div key={slot.kategori} data-hero-bin className="flex min-w-0 flex-1 flex-col items-center will-change-transform">
                  <div className="w-full scale-[1.06]">
                    <Bin className="h-auto w-full" />
                  </div>
                  <span
                    className="mt-1.5 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider sm:text-xs"
                    style={{ backgroundColor: style.soft, color: '#16301F' }}
                  >
                    {style.label}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
