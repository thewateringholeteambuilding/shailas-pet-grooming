import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
]

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all"
      style={{
        backgroundColor: scrolled ? 'hsla(42, 30%, 97%, 0.97)' : 'hsla(42, 30%, 97%, 0.92)',
        backdropFilter: 'blur(8px)',
        borderBottom: scrolled ? '1px solid var(--color-border)' : '1px solid transparent',
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <Link to="/" className="font-bold text-lg tracking-tight text-navy" style={{ fontFamily: 'var(--font-display)' }}>
          Shaila's Pet Grooming
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-sm font-medium transition-colors"
              style={{
                color: location.pathname === link.path ? 'var(--color-accent)' : 'var(--color-navy-light)',
              }}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="tel:+17872355163"
            className="btn-primary"
            style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}
          >
            <Phone size={14} />
            (787) 235-5163
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t"
          style={{ borderColor: 'var(--color-border)', backgroundColor: 'var(--color-cream)' }}
        >
          <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-sm font-medium py-2"
                style={{
                  color: location.pathname === link.path ? 'var(--color-accent)' : 'var(--color-navy-light)',
                }}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:+17872355163"
              className="btn-primary mt-2 justify-center"
            >
              <Phone size={14} />
              Call (787) 235-5163
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
