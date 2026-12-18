import { Link } from 'react-router-dom'
import { enterFullscreen } from '../../utils/fullscreen.js'

export function Footer() {
  return (
    <footer className="mt-4 bg-[var(--color-text)] text-[var(--color-bg)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <img src="/pilahyuk-mascot-dark.svg" alt="PilahYuk" className="h-14 w-auto" />
          <p className="mt-1 max-w-sm text-sm text-[var(--color-bg)]/75">
            Panduan pilah sampah rumah tangga — biar nggak ada lagi yang salah tempat.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-heading text-sm font-bold">
          <Link to="/" className="underline decoration-2 underline-offset-4 hover:text-[var(--color-accent)]">
            Beranda
          </Link>
          <Link to="/cari" className="underline decoration-2 underline-offset-4 hover:text-[var(--color-accent)]">
            Cari sampah
          </Link>
          <Link to="/panduan" className="underline decoration-2 underline-offset-4 hover:text-[var(--color-accent)]">
            Panduan pilah
          </Link>
          <Link to="/kuis" className="underline decoration-2 underline-offset-4 hover:text-[var(--color-accent)]">
            Kuis pilah
          </Link>
          <Link to="/game" onClick={() => void enterFullscreen()} className="underline decoration-2 underline-offset-4 hover:text-[var(--color-accent)]">
            Main game
          </Link>
        </div>
      </div>

      <div className="border-t border-[var(--color-bg)]/20">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-[var(--color-bg)]/70">
          © {new Date().getFullYear()} PilahYuk · Data contoh untuk keperluan demo.
        </p>
      </div>
    </footer>
  )
}
