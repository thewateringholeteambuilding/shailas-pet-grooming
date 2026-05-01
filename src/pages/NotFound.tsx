import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | Shaila's Pet Grooming & Spa</title>
        <meta name="description" content="This page doesn't exist. Head back to Shaila's Pet Grooming & Spa homepage." />
      </Helmet>

      <div className="pt-24 pb-20 bg-cream min-h-[70vh] flex items-center">
        <div className="max-w-lg mx-auto px-4 sm:px-6 text-center">
          <p className="text-6xl font-bold text-accent/20 mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            404
          </p>
          <h1 className="text-2xl font-bold text-navy mb-3">
            This page wandered off.
          </h1>
          <p className="text-text-muted mb-8">
            The page you are looking for does not exist or has been moved.
          </p>
          <Link
            to="/"
            className="btn-primary inline-flex"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
        </div>
      </div>
    </>
  )
}
