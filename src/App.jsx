import { useCallback, useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/layout/Header.jsx'
import Footer from './components/layout/Footer.jsx'
import Toast from './components/common/Toast.jsx'
import Home from './pages/Home.jsx'
import Explore from './pages/Explore.jsx'
import Details from './pages/DestinationDetails.jsx'
import Packages from './pages/Packages.jsx'
import PackageDetail from './pages/PackageDetails.jsx'
import Planner from './pages/PlanTrip.jsx'
import Wishlist from './pages/Wishlist.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Dashboard from './pages/Dashboard.jsx'
import NotFound from './pages/NotFound.jsx'
import { readStore } from './utils/storage.js'
import './App.css'

function App() {
  const [saved, setSaved] = useState(() => readStore('travello-wishlist', []))
  const [toast, setToast] = useState('')
  const location = useLocation()
  const toggle = useCallback((id) => {
    setSaved((current) => {
      const exists = current.includes(id)
      const next = exists ? current.filter((item) => item !== id) : [...current, id]
      localStorage.setItem('travello-wishlist', JSON.stringify(next))
      setToast(exists ? 'Removed from your list' : 'Saved for later')
      return next
    })
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home saved={saved} onToggle={toggle} />} />
        <Route path="/explore" element={<Explore saved={saved} onToggle={toggle} />} />
        <Route path="/destination/:id" element={<Details saved={saved} onToggle={toggle} />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/package/:id" element={<PackageDetail />} />
        <Route path="/plan-trip" element={<Planner />} />
        <Route path="/wishlist" element={<Wishlist saved={saved} onToggle={toggle} />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <Toast message={toast} onClose={() => setToast('')} />
    </>
  )
}

export default App
