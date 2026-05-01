import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('twh-consent')
    if (!consent) setVisible(true)
  }, [])

  function accept() {
    localStorage.setItem('twh-consent', 'all')
    setVisible(false)
  }

  function necessary() {
    localStorage.setItem('twh-consent', 'necessary')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="cookie-banner"
    >
      <p className="text-sm text-text-muted mb-3">
        We use cookies to improve your experience.{' '}
        <Link to="/legal" className="text-accent underline">Learn more</Link>.
      </p>
      <div className="flex gap-3 flex-wrap">
        <button onClick={accept} className="btn-primary" style={{ padding: '0.6rem 1.25rem', fontSize: '0.85rem' }}>
          Accept All
        </button>
        <button onClick={necessary} className="btn-outline" style={{ padding: '0.6rem 1.25rem', fontSize: '0.85rem' }}>
          Necessary Only
        </button>
      </div>
    </div>
  )
}
