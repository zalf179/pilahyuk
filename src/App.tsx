import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from './components/ui/Layout'
import { Toaster } from './components/ui/Toast'
import { Home } from './pages/Home'
import { SearchResults } from './pages/SearchResults'
import { Detail } from './pages/Detail'
import { Quiz } from './pages/Quiz'
import { Panduan } from './pages/Panduan'

function AppShell() {
  return (
    <>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cari" element={<SearchResults />} />
          <Route path="/panduan" element={<Panduan />} />
          <Route path="/sampah/:id" element={<Detail />} />
          <Route path="/kuis" element={<Quiz />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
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
