import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, useGSAP } from '../../lib/gsap'

const STEPS = [
  {
    title: 'Ketik nama barangnya',
    body: 'Tulis di kolom pencarian, misalnya “baterai” atau “kulit pisang”. Hasilnya langsung muncul, nggak perlu daftar akun.',
  },
  {
    title: 'Lihat masuk tempat sampah mana',
    body: 'Setiap barang sudah punya kategori: organik, anorganik, B3, atau residu — lengkap dengan warna tempat sampahnya.',
  },
  {
    title: 'Ikuti langkah singkatnya',
    body: 'Bilas, pipihkan, pisahkan, lalu setor ke bank sampah atau drop point terdekat. Selesai dalam hitungan menit.',
  },
]

export function Timeline() {
  const timelineRef = useRef<HTMLElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    const q = gsap.utils.selector(timelineRef)
    const fullMotionQuery = import.meta.env.DEV ? 'all' : '(prefers-reduced-motion: no-preference)'
    const reducedMotionQuery = import.meta.env.DEV ? 'not all' : '(prefers-reduced-motion: reduce)'

    mm.add(fullMotionQuery, () => {
      const line = q<HTMLElement>('[data-timeline-line]')[0]
      const numbers = q<HTMLElement>('[data-step-number]')
      const copies = q<HTMLElement>('[data-step-copy]')
      if (!line) return

      gsap.set(line, { scaleY: 0, transformOrigin: 'top center' })
      gsap.set(numbers, { scale: 0.6, transformOrigin: '50% 50%' })
      gsap.set(copies, { opacity: 0, y: 20 })

      gsap.to(line, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: timelineRef.current,
          start: 'top 70%',
          end: 'bottom 70%',
          scrub: true,
        },
      })

      numbers.forEach((number, index) => {
        const copy = copies[index]
        const step = number.closest('li')
        if (!step || !copy) return

        const trigger = {
          trigger: step,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        } as const
        gsap.to(number, { scale: 1, duration: 0.45, ease: 'back.out(1.7)', scrollTrigger: trigger })
        gsap.to(copy, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out', scrollTrigger: trigger })
      })
    }, timelineRef)

    mm.add(reducedMotionQuery, () => {
      gsap.set(q('[data-timeline-line]'), { scaleY: 1, transformOrigin: 'top center' })
      gsap.set(q('[data-step-number]'), { scale: 1 })
      gsap.set(q('[data-step-copy]'), { opacity: 1, y: 0 })
    }, timelineRef)

    return () => mm.revert()
  }, { scope: timelineRef })

  return (
    <section ref={timelineRef} className="py-14 md:py-16">
      <div className="mb-10 max-w-2xl">
        <h2 className="font-heading text-3xl font-extrabold tracking-tight md:text-4xl">
          Tiga langkah, <span className="marker-bg">nggak</span> sampai lima menit
        </h2>
        <p className="mt-3 text-[var(--color-text-muted)]">
          Kalau bingung harus mulai dari mana, urutannya sesederhana ini.
        </p>
      </div>

      <div className="relative">
        <span
          aria-hidden="true"
          data-timeline-line
          className="absolute bottom-8 left-[20px] top-2 w-[3px] origin-top bg-[#16301F]"
        />
        <ol className="relative flex flex-col gap-9 md:gap-11">
          {STEPS.map((step, i) => (
            <li key={step.title} className="relative pl-14 md:pl-16">
              <span
                data-step-number
                className="absolute left-0 top-0 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[var(--color-text)] bg-[var(--color-accent)] font-heading text-lg font-extrabold text-[var(--color-accent-foreground)] shadow-[2px_2px_0_0_var(--color-text)] will-change-transform"
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <div data-step-copy className="will-change-transform">
                <h3 className="font-heading text-lg font-bold md:text-xl">{step.title}</h3>
                <p className="mt-1.5 max-w-2xl leading-relaxed text-[var(--color-text-muted)]">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-10">
        <Link
          to="/cari"
          className="inline-block rounded-xl border-2 border-[var(--color-text)] bg-[var(--color-accent)] px-6 py-3 font-heading font-bold text-[var(--color-accent-foreground)] shadow-[3px_3px_0_0_var(--color-text)] transition-transform duration-200 hover:-translate-y-0.5"
        >
          Mulai cari barangmu →
        </Link>
      </div>
    </section>
  )
}
