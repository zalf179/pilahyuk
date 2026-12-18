import type { ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { Navbar } from '../layout/Navbar'
import { Footer } from '../layout/Footer'

type LayoutProps = {
  children: ReactNode
}

export function Layout({ children }: LayoutProps) {
  const { pathname } = useLocation()
  const isGame = pathname === '/game'

  return (
    <div className={`flex flex-col ${isGame ? 'h-dvh min-h-0 overflow-hidden' : 'min-h-screen'}`}>
      <Navbar />
      {isGame ? (
        <main className="min-h-0 flex-1">{children}</main>
      ) : (
        <main className="flex-1">
          <div className="mx-auto w-full max-w-6xl px-4 py-6">{children}</div>
        </main>
      )}
      {!isGame && <Footer />}
    </div>
  )
}
