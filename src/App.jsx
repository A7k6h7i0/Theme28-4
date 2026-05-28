import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'
import SmoothScroll from './components/SmoothScroll'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import Product from './pages/Product'
import Features from './pages/Features'
import Design from './pages/Design'
import Gallery from './pages/Gallery'
import Experience from './pages/Experience'

export default function App() {
  const location = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [location.pathname])

  return (
    <SmoothScroll>
      {/* Ambient lighting field */}
      <div className="glow-field" aria-hidden>
        <div className="glow-field__orb glow-field__orb--a" />
        <div className="glow-field__orb glow-field__orb--b" />
        <div className="glow-field__orb glow-field__orb--c" />
      </div>

      <Nav />

      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={location.pathname}>
          <Route path="/"           element={<Home />}       />
          <Route path="/product"    element={<Product />}    />
          <Route path="/features"   element={<Features />}   />
          <Route path="/design"     element={<Design />}     />
          <Route path="/gallery"    element={<Gallery />}    />
          <Route path="/experience" element={<Experience />} />
        </Routes>
      </AnimatePresence>

      <Footer />
    </SmoothScroll>
  )
}
