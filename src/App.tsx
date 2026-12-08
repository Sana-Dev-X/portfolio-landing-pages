import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import PortfolioHome from './pages/PortfolioHome'
import BarbeariaPage from './pages/BarbeariaPage'
import RestaurantePage from './pages/RestaurantePage'
import SorveteriaPage from './pages/SorveteriaPage'
import './styles/portfolio.css'
import './styles/barbearia.css'
import './styles/restaurante.css'
import './styles/sorveteria.css'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<PortfolioHome />} />
        <Route path="/barbearia" element={<BarbeariaPage />} />
        <Route path="/restaurante" element={<RestaurantePage />} />
        <Route path="/sorveteria" element={<SorveteriaPage />} />
        <Route path="*" element={<PortfolioHome />} />
      </Routes>
    </>
  )
}
