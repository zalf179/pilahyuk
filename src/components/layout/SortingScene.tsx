import { useRef } from 'react'
import type { ComponentType, ReactElement } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { kategoriStyle } from '../../lib/categoryStyle'
import type { KategoriSampah } from '../../types/sampah'
import { Banana, PlasticBottle, Battery } from '../illustrations/HeroItems'
import { Tissue } from '../illustrations/FrequentlyItems'
import { OrganicBin, AnorganikBin, B3Bin, ResiduBin } from '../illustrations/WasteBins'

type SceneEntry = {
  category: KategoriSampah
  item: string
  caption: string
  illustration: ReactElement
  Bin: ComponentType<{ width?: number; height?: number; className?: string }>
}

const ENTRIES: SceneEntry[] = [
  { category: 'Organik', item: 'banana', caption: 'Kulit pisang → Organik', illustration: <Banana width={58} height={58} />, Bin: OrganicBin },
  { category: 'Anorganik', item: 'bottle', caption: 'Botol PET → Anorganik', illustration: <PlasticBottle width={44} height={62} />, Bin: AnorganikBin },
  { category: 'B3', item: 'battery', caption: 'Baterai → B3', illustration: <Battery width={40} height={62} />, Bin: B3Bin },
  { category: 'Residu', item: 'tissue', caption: 'Tisu → Residu', illustration: <Tissue width={54} height={54} />, Bin: ResiduBin },
]

export function SortingScene() {
  const sceneRef = useRef<HTMLElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    const q = gsap.utils.selector(sceneRef)
    const items = q<HTMLElement>('[data-sort-item]')
    const binVisuals = q<HTMLElement>('[data-sort-bin-visual]')
    const binLids = q<SVGGElement>('[data-bin-lid]')
    const highlights = q<HTMLElement>('[data-sort-highlight]')
    const captions = q<HTMLElement>('[data-sort-caption]')
    const fullMotionQuery = import.meta.env.DEV ? 'all' : '(prefers-reduced-motion: no-preference)'
    const reducedMotionQuery = import.meta.env.DEV ? 'not all' : '(prefers-reduced-motion: reduce)'

    const dropY = (index: number) => {
      const itemRect = items[index].getBoundingClientRect()
      const binSvg = binVisuals[index].querySelector('svg')
      const binRect = (binSvg ?? binVisuals[index]).getBoundingClientRect()
      return binRect.top + binRect.height * 0.43 - (itemRect.top + itemRect.height / 2)
    }

    const setFinalState = () => {
      gsap.set(captions, { opacity: 0 })
      gsap.set(items, {
        y: (index) => dropY(index),
        scale: 0.72,
        transformOrigin: '50% 50%',
      })
      gsap.set(highlights, { scaleX: 1, transformOrigin: 'left center' })
    }

    mm.add(fullMotionQuery, () => {
      gsap.set(items, { y: 0, scale: 1, transformOrigin: '50% 50%' })
      gsap.set(binVisuals, { y: 0, scaleY: 1, transformOrigin: '50% 100%' })
      gsap.set(binLids, { rotation: 0, transformOrigin: '50% 100%' })
      gsap.set(highlights, { scaleX: 0, transformOrigin: 'left center' })
      gsap.set(captions, { opacity: 0 })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sceneRef.current,
          start: 'top top',
          end: () => window.matchMedia('(max-width: 767px)').matches ? '+=1100' : '+=1600',
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      ENTRIES.forEach((_, index) => {
        const at = index * 1.12
        if (index > 0) tl.to(captions[index - 1], { opacity: 0, duration: 0.12, ease: 'none' }, at)
        tl.to(captions[index], { opacity: 1, duration: 0.12, ease: 'none' }, at)
        tl.to(binLids[index], { rotation: -32, duration: 0.12, ease: 'none' }, at + 0.04)
        tl.to(items[index], { y: () => dropY(index), scale: 0.72, duration: 0.64, ease: 'none' }, at + 0.16)
        tl.to(binLids[index], { rotation: 0, duration: 0.12, ease: 'none' }, at + 0.82)
        tl.to(binVisuals[index], { y: -10, scaleY: 0.96, duration: 0.12, ease: 'none' }, at + 0.8)
        tl.to(binVisuals[index], { y: 0, scaleY: 1.04, duration: 0.12, ease: 'none' }, at + 0.92)
        tl.to(binVisuals[index], { scaleY: 1, duration: 0.08, ease: 'none' }, at + 1)
        tl.to(highlights[index], { scaleX: 1, duration: 0.16, ease: 'none' }, at + 0.92)
      })
    }, sceneRef)

    mm.add(reducedMotionQuery, setFinalState, sceneRef)

    return () => mm.revert()
  }, { scope: sceneRef })

  return (
    <section ref={sceneRef} className="sorting-scene relative flex h-[100svh] min-h-[36rem] flex-col justify-center overflow-hidden px-1 pt-16 md:pt-20">
      <div className="flex flex-col items-center gap-2 text-center">
        <h2 className="font-heading text-2xl font-extrabold tracking-tight sm:text-3xl md:text-4xl">
          Lihat sampah masuk ke tempatnya
        </h2>
        <div aria-hidden="true" className="relative h-8 w-full max-w-lg text-sm font-bold sm:text-base">
          {ENTRIES.map((entry) => (
            <p key={entry.item} data-sort-caption className="absolute inset-x-0 top-0">
              {entry.caption}
            </p>
          ))}
        </div>
      </div>

      <div className="sorting-stage mt-1 grid h-[64svh] min-h-[22rem] flex-none grid-cols-2 grid-rows-2 items-stretch gap-x-1 gap-y-0 sm:gap-x-3 md:grid-cols-4 md:grid-rows-1">
        {ENTRIES.map((entry) => {
          const style = kategoriStyle[entry.category]
          const Bin = entry.Bin
          return (
            <div key={entry.item} data-sort-lane className="relative flex min-w-0 flex-col items-center justify-end">
              <div
                data-sort-item
                className="absolute left-1/2 top-[5%] z-0 flex h-14 w-14 -translate-x-1/2 items-center justify-center will-change-transform sm:h-16 sm:w-16"
                aria-hidden="true"
              >
                {entry.illustration}
              </div>
              <div className="relative z-10 flex w-full flex-col items-center">
                <div data-sort-bin-visual className="flex w-full justify-center will-change-transform">
                  <Bin className="h-auto w-[clamp(3.8rem,11vw,7.2rem)]" />
                </div>
                <div className="relative mt-1.5 overflow-hidden rounded-full bg-[var(--color-surface-2)] px-2.5 py-1 text-[10px] font-bold sm:mt-2 sm:px-3 sm:py-1.5 sm:text-xs">
                  <span className="relative z-0 whitespace-nowrap">{style.label}</span>
                  <span
                    data-sort-highlight
                    className="absolute inset-0 z-10 flex items-center justify-center whitespace-nowrap px-2.5 py-1 text-[10px] font-bold will-change-transform sm:px-3 sm:py-1.5 sm:text-xs"
                    style={{ backgroundColor: style.bg, color: style.fg }}
                    aria-hidden="true"
                  >
                    {style.label}
                  </span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
