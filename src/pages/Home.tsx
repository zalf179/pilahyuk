import { useRef } from 'react'
import { ScrollTrigger, useGSAP } from '../lib/gsap'
import { Hero } from '../components/layout/Hero'
import { SortingScene } from '../components/layout/SortingScene'
import { CategoryBento } from '../components/layout/CategoryBento'
import { FrequentlySearched } from '../components/layout/FrequentlySearched'
import { Timeline } from '../components/layout/Timeline'

export function Home() {
  const rootRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const refresh = () => ScrollTrigger.refresh()
    const frame = requestAnimationFrame(refresh)
    document.fonts.ready.then(refresh)

    const images = Array.from(rootRef.current?.querySelectorAll('img') ?? [])
    Promise.all(images.map((image) => image.decode().catch(() => undefined))).then(refresh)

    return () => cancelAnimationFrame(frame)
  }, { scope: rootRef })

  return (
    <div ref={rootRef}>
      <Hero />
      <SortingScene />
      <CategoryBento />
      <FrequentlySearched />
      <Timeline />
    </div>
  )
}
