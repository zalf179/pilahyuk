import { useEffect, useRef } from 'react'
import { ScrollTrigger } from '../lib/gsap'
import { mountGame } from '../game/main.js'
import { exitFullscreen } from '../utils/fullscreen.js'
import '../game/game.css'

export default function Game() {
  const containerRef = useRef<HTMLDivElement>(null)
  const joystickRef = useRef<HTMLDivElement>(null)
  const knobRef = useRef<HTMLDivElement>(null)
  const lookAreaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const joystickEl = joystickRef.current
    const knobEl = knobRef.current
    const lookAreaEl = lookAreaRef.current
    if (!container || !joystickEl || !knobEl || !lookAreaEl) return
    container.querySelector('.game-loading')?.classList.remove('is-ready')

    // Kunci scroll halaman saat di /game
    const prevHtmlOverflow = document.documentElement.style.overflow
    const prevBodyOverflow = document.body.style.overflow
    const prevBodyOverscroll = document.body.style.overscrollBehavior
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    document.body.style.overscrollBehavior = 'none'

    // Jika ScrollSmoother aktif (belum dipakai sekarang), hentikan sementara
    const smoother = (globalThis as unknown as {
      ScrollSmoother?: { get?: () => { paused?: (v: boolean) => void } | null }
    }).ScrollSmoother?.get?.()
    smoother?.paused?.(true)

    // Buat canvas secara imperatif agar cleanup bisa hapus canvas dari DOM
    const canvas = document.createElement('canvas')
    canvas.className = 'game-canvas'
    container.prepend(canvas)

    const destroy = mountGame({
      container,
      canvas,
      joystickEl,
      knobEl,
      lookAreaEl,
    })

    return () => {
      destroy()
      void exitFullscreen()
      try { screen.orientation?.unlock?.() } catch {}
      // Hapus canvas dari DOM
      if (canvas.parentNode) {
        canvas.parentNode.removeChild(canvas)
      }

      // Pulihkan scroll
      document.documentElement.style.overflow = prevHtmlOverflow
      document.body.style.overflow = prevBodyOverflow
      document.body.style.overscrollBehavior = prevBodyOverscroll

      // Pulihkan ScrollSmoother bila ada
      const smootherAfter = (globalThis as unknown as {
        ScrollSmoother?: { get?: () => { paused?: (v: boolean) => void } | null }
      }).ScrollSmoother?.get?.()
      smootherAfter?.paused?.(false)

      // Refresh ScrollTrigger agar animasi halaman lain normal saat kembali
      ScrollTrigger.refresh()
    }
  }, [])

  return (
    <div className="game-page" ref={containerRef}>
      {/* HUD minimal */}
      <div className="game-loading" role="status">Memuat game...</div>
      <div className="game-hud">
        <p className="game-hud-title">
          Pilah Yuk <span>Rush</span>
        </p>
        <p className="game-hud-hint">WASD / panah untuk bergerak</p>
      </div>

      {/* Joystick virtual (mobile) */}
      <div ref={joystickRef} className="game-joystick" aria-hidden="true">
        <div className="game-joystick-base">
          <div ref={knobRef} className="game-joystick-knob" />
        </div>
      </div>

      {/* Area sentuh kanan untuk putar kamera (mobile) */}
      <div ref={lookAreaRef} className="game-look-area" aria-hidden="true" />
    </div>
  )
}
