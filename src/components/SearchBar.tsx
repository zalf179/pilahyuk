import { useState } from 'react'

type SearchBarProps = {
  onSearch: (query: string) => void
  placeholder?: string
  className?: string
}

/**
 * Kotak pencarian gabungan (input + tombol jadi satu baris),
 * dipakai di hero. Tombol submit langsung menjalankan pencarian.
 */
export function SearchBar({
  onSearch,
  placeholder = 'Contoh: botol plastik, baterai, kardus...',
  className = '',
}: SearchBarProps) {
  const [query, setQuery] = useState('')

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const q = query.trim()
    if (q) onSearch(q)
  }

  return (
    <form onSubmit={submit} className={`w-full max-w-xl ${className}`} role="search">
      <div className="flex w-full border-2 border-[var(--color-text)] bg-[var(--color-surface)] rounded-xl overflow-hidden transition-shadow duration-200 focus-within:shadow-[4px_4px_0_0_var(--color-accent)]">
        <label htmlFor="hero-search-input" className="sr-only">
          Cari sampah
        </label>
        <div className="relative flex-1">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </span>
          <input
            type="text"
            id="hero-search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className="w-full bg-transparent py-3.5 pl-12 pr-4 text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/80 focus:outline-none text-base"
            aria-label="Cari sampah"
          />
        </div>
        <button
          type="submit"
          className="shrink-0 border-l-2 border-[var(--color-text)] bg-[var(--color-accent)] px-5 sm:px-7 font-heading font-bold text-[var(--color-accent-foreground)] hover:bg-[#DDA100] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--color-text)] transition-colors duration-200 text-base"
        >
          Cari
        </button>
      </div>
    </form>
  )
}
