import { Link, useLocation } from 'react-router-dom'

const LINKS = [
  { to: '/', label: 'Beranda' },
  { to: '/admin', label: 'Admin' },
]

export function Navbar() {
  const { pathname } = useLocation()

  return (
    <nav className="sticky top-0 z-40 border-b-2 border-[var(--color-text)] bg-[var(--color-bg)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex shrink-0 items-center" aria-label="PilahYuk — Beranda">
          <img src="/pilahyuk-mascot.svg" alt="PilahYuk" className="h-12 w-auto" />
        </Link>

        <div className="flex items-center gap-1">
          {LINKS.map((link) => {
            const active = pathname === link.to
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`rounded-lg px-3 py-2 font-heading text-sm font-bold transition-colors duration-200 ${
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
