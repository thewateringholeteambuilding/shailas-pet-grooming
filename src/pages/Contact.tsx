import { useState, FormEvent } from 'react'
import { Helmet } from 'react-helmet-async'
import { Phone, MapPin, Clock, Calendar } from 'lucide-react'

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

export default function Contact() {
  const [status, setStatus] = useState<FormStatus>('idle')

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    const form = e.currentTarget
    const honeypot = (form.elements.namedItem('company_website') as HTMLInputElement)?.value
    if (honeypot) {
      e.preventDefault()
      return
    }

    e.preventDefault()
    setStatus('submitting')

    // Simulate form submission
    setTimeout(() => {
      setStatus('success')
    }, 1200)
  }

  return (
    <>
      <Helmet>
        <title>Contact & Book | Shaila's Pet Grooming & Spa, Tampa FL</title>
        <meta name="description" content="Book a grooming appointment at Shaila's Pet Grooming & Spa. 3315 S 74th St, Tampa FL. Call (787) 235-5163 or fill out our online form." />
      </Helmet>

      <section className="pt-24 pb-16 md:pb-20 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Form column */}
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-accent mb-4">Contact</p>
              <h1 className="text-3xl md:text-4xl font-bold text-navy mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                BOOK YOUR PUP'S NEXT GROOM.
              </h1>
              <p className="text-text-muted mb-8">
                Fill out the form below and we will get back to you within a few hours to confirm your appointment.
                Prefer to call? We pick up.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Honeypot */}
                <input
                  type="text"
                  name="company_website"
                  tabIndex={-1}
                  autoComplete="off"
                  style={{ position: 'absolute', left: '-9999px', opacity: 0 }}
                  aria-hidden="true"
                />

                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-navy mb-1.5">Your Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="w-full px-4 py-2.5 rounded-md border border-border bg-white text-navy text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
                    placeholder="Sarah Mitchell"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-navy mb-1.5">Phone Number</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    className="w-full px-4 py-2.5 rounded-md border border-border bg-white text-navy text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
                    placeholder="(813) 555-0100"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-navy mb-1.5">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="w-full px-4 py-2.5 rounded-md border border-border bg-white text-navy text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
                    placeholder="sarah@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="pet-name" className="block text-sm font-medium text-navy mb-1.5">Pet's Name & Breed</label>
                  <input
                    id="pet-name"
                    name="pet-name"
                    type="text"
                    required
                    className="w-full px-4 py-2.5 rounded-md border border-border bg-white text-navy text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
                    placeholder="Bella, Golden Retriever"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-navy mb-1.5">Service Needed</label>
                  <select
                    id="service"
                    name="service"
                    required
                    className="w-full px-4 py-2.5 rounded-md border border-border bg-white text-navy text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
                  >
                    <option value="">Select a service</option>
                    <option>Full Groom</option>
                    <option>Bath & Brush</option>
                    <option>Puppy's First Groom</option>
                    <option>De-Shedding Treatment</option>
                    <option>Nail Trim & Filing</option>
                    <option>Teeth Brushing</option>
                    <option>Flea & Tick Treatment</option>
                    <option>Ear Cleaning</option>
                    <option>Other / Not Sure</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-navy mb-1.5">Anything We Should Know?</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    className="w-full px-4 py-2.5 rounded-md border border-border bg-white text-navy text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent resize-none"
                    placeholder="Allergies, skin conditions, anxiety triggers, preferred schedule..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="btn-primary w-full justify-center"
                >
                  <Calendar size={16} />
                  {status === 'submitting' ? 'Sending...' : 'Request Appointment'}
                </button>
              </form>

              {/* Form feedback */}
              <div role="status" aria-live="polite" className="mt-4">
                {status === 'success' && (
                  <div className="bg-green-50 border border-green-200 text-green-800 text-sm p-4 rounded-md">
                    Thank you! We received your request and will call you within a few hours to confirm.
                  </div>
                )}
                {status === 'error' && (
                  <div className="bg-red-50 border border-red-200 text-red-800 text-sm p-4 rounded-md">
                    Something went wrong. Please call us directly at (787) 235-5163.
                  </div>
                )}
              </div>
            </div>

            {/* Info column */}
            <div>
              {/* Contact info */}
              <div className="bg-white p-6 rounded-md mb-6" style={{ boxShadow: 'var(--shadow-card)' }}>
                <h2 className="font-bold text-navy mb-4">Get in Touch</h2>
                <div className="space-y-4">
                  <a href="tel:+17872355163" className="flex items-center gap-3 text-sm text-text-muted hover:text-accent transition-colors">
                    <Phone size={16} className="text-accent shrink-0" />
                    (787) 235-5163
                  </a>
                  <div className="flex items-start gap-3 text-sm text-text-muted">
                    <MapPin size={16} className="text-accent shrink-0 mt-0.5" />
                    <span>3315 S 74th St<br />Tampa, FL 33619</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-text-muted">
                    <Clock size={16} className="text-accent shrink-0" />
                    <span>Mon-Sat 8:00 AM - 6:00 PM<br />Sunday: Closed</span>
                  </div>
                </div>
              </div>

              {/* Booking widget placeholder */}
              <div className="bg-white p-6 rounded-md mb-6" style={{ boxShadow: 'var(--shadow-card)' }}>
                <h2 className="font-bold text-navy mb-3">Online Booking</h2>
                <p className="text-sm text-text-muted mb-4">
                  Prefer to book online? Use our scheduling tool to pick a date and time that works for you.
                </p>
                {/* DEPLOY STEP: replace this placeholder with real Calendly or booking widget embed */}
                <div className="bg-cream-dark rounded-md p-8 text-center">
                  <Calendar size={32} className="text-accent mx-auto mb-3" />
                  <p className="text-sm text-text-muted">Booking widget loads here at launch.</p>
                </div>
              </div>

              {/* Map embed */}
              <div className="rounded-md overflow-hidden" style={{ aspectRatio: '16/9' }}>
                <iframe
                  title="Shaila's Pet Grooming & Spa location"
                  src="https://maps.google.com/maps?q=3315+S+74th+St+Tampa+FL+33619&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
