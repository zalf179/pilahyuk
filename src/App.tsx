import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from './components/ui/Layout'
import { Toaster } from './components/ui/Toast'
import { Home } from './pages/Home'
import { SearchResults } from './pages/SearchResults'
import { Detail } from './pages/Detail'
import { Quiz } from './pages/Quiz'
import { Panduan } from './pages/Panduan'

const Game = lazy(() => import('./pages/Game'))

function AppShell() {
  return (
    <>
      <Layout>
        <Suspense
          fallback={
            <div className="flex h-full min-h-[40vh] items-center justify-center font-heading text-sm font-bold text-[var(--color-text-muted)]">
              Memuat game...
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cari" element={<SearchResults />} />
            <Route path="/panduan" element={<Panduan />} />
            <Route path="/sampah/:id" element={<Detail />} />
            <Route path="/kuis" element={<Quiz />} />
            <Route path="/game" element={<Game />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </Layout>
      <Toaster />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}

export default App
