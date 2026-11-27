import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from './components/ui/Layout'
import { Toaster } from './components/ui/Toast'
import { Home } from './pages/Home'
import { SearchResults } from './pages/SearchResults'
import { Detail } from './pages/Detail'
import { AdminDashboard } from './pages/admin/Dashboard'
import { AdminData } from './pages/admin/Data'

function AppShell() {
  return (
    <>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cari" element={<SearchResults />} />
          <Route path="/sampah/:id" element={<Detail />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/data" element={<AdminData />} />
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
