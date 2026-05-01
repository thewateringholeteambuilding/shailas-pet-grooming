import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function Legal() {
  return (
    <>
      <Helmet>
        <title>Privacy & Terms | Shaila's Pet Grooming & Spa</title>
        <meta name="description" content="Privacy policy and terms of service for Shaila's Pet Grooming & Spa, Tampa FL." />
      </Helmet>

      <div className="pt-12 pb-20 bg-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm text-accent hover:text-accent-light transition-colors mb-8"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>

          <h1 className="text-3xl font-bold text-navy mb-10" style={{ fontFamily: 'var(--font-display)' }}>
            Privacy & Terms
          </h1>

          {/* Privacy Policy */}
          <section className="mb-12">
            <h2 className="text-xl font-bold text-navy mb-4">Privacy Policy</h2>
            <div className="text-sm text-text-muted leading-relaxed space-y-4">
              <p>
                Shaila's Pet Grooming & Spa ("we", "our") respects your privacy.
                This policy explains what information we collect and how we use it.
              </p>
              <p>
                <strong className="text-navy">Information we collect:</strong> When you fill out our contact form,
                we collect your name, phone number, email address, pet information, and any notes you provide.
                We use this information to schedule your appointment and communicate about your pet's grooming.
              </p>
              <p>
                <strong className="text-navy">Analytics:</strong> We use Google Analytics 4 to understand how visitors
                use our website. GA4 collects anonymized usage data. You can opt out of analytics tracking via the
                cookie consent banner.
              </p>
              <p>
                <strong className="text-navy">Data sharing:</strong> We do not sell, rent, or share your personal
                information with third parties except as required by law.
              </p>
              <p>
                <strong className="text-navy">Contact:</strong> For privacy questions, call us at (787) 235-5163.
              </p>
            </div>
          </section>

          {/* Terms of Service */}
          <section>
            <h2 className="text-xl font-bold text-navy mb-4">Terms of Service</h2>
            <div className="text-sm text-text-muted leading-relaxed space-y-4">
              <p>
                By using this website, you agree to the following terms.
              </p>
              <p>
                <strong className="text-navy">Appointments:</strong> Submitting the contact form constitutes a request,
                not a confirmed appointment. We will contact you to confirm date, time, and service details.
              </p>
              <p>
                <strong className="text-navy">Cancellations:</strong> Please give at least 24 hours notice if you need
                to cancel or reschedule. Late cancellations may be subject to a fee.
              </p>
              <p>
                <strong className="text-navy">Pet health:</strong> Please inform us of any medical conditions, allergies,
                or behavioral concerns before the grooming session. We reserve the right to stop a grooming session
                if your pet shows signs of distress.
              </p>
              <p>
                <strong className="text-navy">Satisfaction guarantee:</strong> If you are not satisfied with the groom,
                bring your pet back within 48 hours and we will re-groom at no additional charge.
              </p>
              <p>
                <strong className="text-navy">Liability:</strong> While we take every precaution to ensure your pet's
                safety, grooming inherently involves some risk. We are not liable for pre-existing conditions discovered
                during the grooming process.
              </p>
            </div>
          </section>
        </div>
      </div>
    </>
  )
}
