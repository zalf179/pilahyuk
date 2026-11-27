import type { ReactNode } from 'react'
import { Navbar } from '../layout/Navbar'
import { Footer } from '../layout/Footer'

type LayoutProps = {
  children: ReactNode
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="mx-auto w-full max-w-6xl px-4 py-6">{children}</div>
      </main>
      <Footer />
    </div>
  )
}
