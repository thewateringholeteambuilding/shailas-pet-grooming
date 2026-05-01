import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Phone } from 'lucide-react'
import SkipLink from './components/SkipLink'
import Nav from './components/Nav'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import CookieBanner from './components/CookieBanner'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import Legal from './pages/Legal'
import NotFound from './pages/NotFound'

const NAV_HIDDEN_ROUTES = ['/legal']
const CTA_HIDDEN_ROUTES = ['/contact']

function StickyMobileCTA() {
  const [visible, setVisible] = useState(false)
  const location = useLocation()
  const hide = CTA_HIDDEN_ROUTES.includes(location.pathname)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (hide) return null

  return (
    <a
      href="tel:+17872355163"
      aria-label="Call Shaila's Pet Grooming"
      style={{
        position: 'fixed',
        bottom: '1rem',
        left: '50%',
        transform: `translateX(-50%) translateY(${visible ? '0' : '120%'})`,
        zIndex: 90,
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        backgroundColor: 'var(--color-accent)',
        color: 'white',
        fontFamily: 'var(--font-display)',
        fontSize: '0.85rem',
        fontWeight: 600,
        letterSpacing: '0.02em',
        padding: '0.75rem 1.5rem',
        borderRadius: 'var(--radius-md)',
        textDecoration: 'none',
        boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
        transition: 'transform 300ms cubic-bezier(0.16, 1, 0.3, 1)',
        whiteSpace: 'nowrap',
      }}
      className="md:hidden"
    >
      <Phone size={15} />
      (787) 235-5163
    </a>
  )
}

function Layout() {
  const location = useLocation()
  const showNav = !NAV_HIDDEN_ROUTES.includes(location.pathname)

  return (
    <>
      <SkipLink />
      <ScrollToTop />
      {showNav && <Nav />}
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/legal" element={<Legal />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {showNav && <Footer />}
      <StickyMobileCTA />
      <CookieBanner />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  )
}
