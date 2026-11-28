import { Link, useLocation } from 'react-router-dom'

const LINKS = [
  { to: '/', label: 'Beranda' },
  { to: '/panduan', label: 'Panduan' },
  { to: '/kuis', label: 'Kuis' },
]

export function Navbar() {
  const { pathname } = useLocation()

  return (
    <nav className="sticky top-0 z-40 border-b-2 border-[var(--color-text)] bg-[var(--color-bg)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex shrink-0 items-center" aria-label="PilahYuk — Beranda">
          <img src="/pilahyuk-mascot.svg" alt="PilahYuk" className="h-9 w-auto sm:h-12" />
        </Link>

        <div className="flex items-center gap-0.5 sm:gap-1">
          {LINKS.map((link) => {
            const active = pathname === link.to
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`rounded-lg px-2 py-2 font-heading text-xs font-bold transition-colors duration-200 sm:px-3 sm:text-sm ${
                  active
                    ? 'bg-[var(--color-text)] text-[var(--color-bg)]'
                    : 'text-[var(--color-text-muted)] hover:bg-[var(--color-surface-2)] hover:text-[var(--color-text)]'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
