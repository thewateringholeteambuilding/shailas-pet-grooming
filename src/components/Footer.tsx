import { Link } from 'react-router-dom'
import { Phone, MapPin, Clock } from 'lucide-react'

const serviceLinks = [
  { label: 'Full Groom', anchor: 'full-groom' },
  { label: 'Bath & Brush', anchor: 'bath-brush' },
  { label: "Puppy's First Groom", anchor: 'puppy-first' },
  { label: 'De-Shedding', anchor: 'de-shedding' },
  { label: 'Nail Trim & Filing', anchor: 'nail-trim' },
  { label: 'Teeth Brushing', anchor: 'teeth-brushing' },
]

export default function Footer() {
  return (
    <footer className="bg-navy text-white/90">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand column */}
          <div>
            <p className="font-bold text-lg mb-3" style={{ fontFamily: 'var(--font-display)' }}>
              Shaila's Pet Grooming & Spa
            </p>
            <p className="text-sm text-white/60 leading-relaxed mb-4">
              Clean coats. Calm pups. Happy owners.
            </p>
            <p className="text-xs text-white/40">
              Serving Tampa, Brandon, Riverview, and Temple Terrace.
            </p>
          </div>

          {/* Services column */}
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-white/40 mb-4">Services</p>
            <ul className="space-y-2">
              {serviceLinks.map((s) => (
                <li key={s.anchor}>
                  <Link
                    to={`/services#${s.anchor}`}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-white/40 mb-4">Contact</p>
            <div className="space-y-3">
              <a href="tel:+17872355163" className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors">
                <Phone size={14} />
                (787) 235-5163
              </a>
              <div className="flex items-start gap-2 text-sm text-white/70">
                <MapPin size={14} className="mt-0.5 shrink-0" />
                <span>3315 S 74th St<br />Tampa, FL 33619</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-white/70">
                <Clock size={14} />
                <span>Mon-Sat 8am-6pm</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} Shaila's Pet Grooming & Spa. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link to="/legal" className="text-xs text-white/40 hover:text-white/70 transition-colors">
              Privacy & Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
