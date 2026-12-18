import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { enterFullscreen } from '../../utils/fullscreen.js'

const LINKS = [
  { to: '/', label: 'Beranda' },
  { to: '/panduan', label: 'Panduan' },
  { to: '/kuis', label: 'Kuis' },
  { to: '/game', label: 'Game' },
]

export function Navbar() {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) {
        setMenuOpen(false)
      }
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const media = window.matchMedia('(min-width: 768px)')
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false)
    }

    document.addEventListener('pointerdown', closeOnOutsidePointer)
    document.addEventListener('keydown', closeOnEscape)
    media.addEventListener('change', closeOnDesktop)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('pointerdown', closeOnOutsidePointer)
      document.removeEventListener('keydown', closeOnEscape)
      media.removeEventListener('change', closeOnDesktop)
    }
  }, [menuOpen])

  const handleLinkClick = (to: string) => {
    if (to === '/game') void enterFullscreen()
    setMenuOpen(false)
  }

  const linkClass = (active: boolean) =>
    `flex min-h-12 items-center rounded-lg px-4 py-3 font-heading text-sm font-bold transition-colors duration-200 md:min-h-0 md:px-3 md:py-2 ${
      active
        ? 'bg-[var(--color-text)] text-[var(--color-bg)]'
        : 'text-[var(--color-text-muted)] hover:bg-[var(--color-surface-2)] hover:text-[var(--color-text)]'
    }`

  return (
    <nav
      ref={navRef}
      className="site-navbar sticky top-0 z-40 border-b-2 border-[var(--color-text)] bg-[var(--color-bg)]"
    >
      <div className="site-navbar-row relative mx-auto flex h-[60px] max-w-6xl items-center justify-between px-4 md:h-auto md:py-3">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex shrink-0 items-center"
          aria-label="PilahYuk — Beranda"
        >
          <img src="/pilahyuk-mascot.svg" alt="PilahYuk" className="site-navbar-logo h-9 w-auto sm:h-12" />
        </Link>

        <div className="hidden items-center gap-0.5 sm:gap-1 md:flex">
          {LINKS.map((link) => {
            const active = pathname === link.to
            return (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => handleLinkClick(link.to)}
                className={linkClass(active)}
                aria-current={active ? 'page' : undefined}
              >
                {link.label}
              </Link>
            )
          })}
        </div>

        <button
          type="button"
          className="relative grid h-11 w-11 place-items-center rounded-lg border-2 border-[var(--color-text)] text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-2)] md:hidden"
          aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={menuOpen}
          aria-controls="pilahyuk-mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={`absolute h-0.5 w-5 bg-current transition-transform duration-200 ${menuOpen ? 'rotate-45' : '-translate-y-1.5'}`} />
          <span className={`absolute h-0.5 w-5 bg-current transition-opacity duration-150 ${menuOpen ? 'opacity-0' : 'opacity-100'}`} />
          <span className={`absolute h-0.5 w-5 bg-current transition-transform duration-200 ${menuOpen ? '-rotate-45' : 'translate-y-1.5'}`} />
        </button>

        <div
          id="pilahyuk-mobile-menu"
          className={`absolute inset-x-0 top-full z-50 overflow-hidden border-x-2 border-b-2 border-[var(--color-text)] bg-[var(--color-bg)] shadow-[5px_5px_0_0_var(--color-text)] transition-[max-height,opacity,padding] duration-200 ease-out md:hidden ${menuOpen ? 'max-h-80 px-4 pb-4 pt-3 opacity-100' : 'max-h-0 border-b-0 px-4 py-0 opacity-0'}`}
          aria-hidden={!menuOpen}
        >
          <div className="grid gap-1">
            {LINKS.map((link) => {
              const active = pathname === link.to
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => handleLinkClick(link.to)}
                  tabIndex={menuOpen ? 0 : -1}
                  className={linkClass(active)}
                  aria-current={active ? 'page' : undefined}
                >
                  {link.label}
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}
