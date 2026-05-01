import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Award, Shield, Heart, Calendar, Phone } from 'lucide-react'

const credentials = [
  {
    icon: Award,
    title: 'Certified Professional Groomer',
    desc: 'National Dog Groomers Association of America (NDGAA) certified. Trained in breed-specific grooming standards for over 180 recognized breeds.',
  },
  {
    icon: Shield,
    title: 'Pet First Aid Certified',
    desc: 'Current certification in pet first aid and CPR. All grooming sessions have a safety-first protocol in place.',
  },
  {
    icon: Heart,
    title: 'Fear-Free Grooming',
    desc: 'Trained in low-stress handling techniques. Positive reinforcement, go-slow approach, and breaks when your dog needs them.',
  },
]

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Shaila | Shaila's Pet Grooming & Spa, Tampa FL</title>
        <meta name="description" content="Meet Shaila, certified professional groomer in Tampa FL. NDGAA certified, pet first aid trained, fear-free grooming advocate. 6 years serving Tampa pets." />
      </Helmet>

      {/* Hero */}
      <section className="pt-24 pb-16 md:pb-20 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-accent mb-4">About</p>
              <h1 className="text-3xl md:text-4xl font-bold text-navy mb-6" style={{ fontFamily: 'var(--font-display)' }}>
                EVERY DOG GETS MY FULL ATTENTION.
              </h1>
              <p className="text-text-muted leading-relaxed mb-4">
                I started grooming dogs in 2020 after years of watching my own anxious rescue, Nala,
                come home stressed from grooming appointments. I knew there had to be a calmer way.
              </p>
              <p className="text-text-muted leading-relaxed mb-4">
                I spent two years training under NDGAA-certified groomers, got my own certification,
                and opened this shop on S 74th Street in 2021. Since then, I have groomed 2,847 pets,
                most of them repeat clients who come back every 4 to 6 weeks.
              </p>
              <p className="text-text-muted leading-relaxed">
                I work alone. No assembly line. One dog at a time, start to finish. That means I see
                every coat up close, catch skin issues early, and build real trust with your pet over
                multiple visits.
              </p>
            </div>
            <div className="aspect-[4/5] rounded-md overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1625321171045-1fea4ac688e9?w=700&h=875&fit=crop"
                alt="Professional groomer blow-drying a dog at the salon"
                width={700}
                height={875}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Founder credibility strip */}
      <section className="py-10 bg-navy">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-white font-bold text-lg">
                S
              </div>
              <div>
                <p className="text-white font-semibold">Shaila, Owner & Groomer</p>
                <p className="text-white/50 text-sm">NDGAA Certified. Every groom, start to finish.</p>
              </div>
            </div>
            <div className="flex items-center gap-6 text-white/60 text-sm">
              <span>2,847 pets groomed</span>
              <span className="hidden md:inline">|</span>
              <span>Open since 2021</span>
              <span className="hidden md:inline">|</span>
              <span>Tampa, FL</span>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-16 md:py-20 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-bold text-navy mb-10" style={{ fontFamily: 'var(--font-display)' }}>
            TRAINING & CREDENTIALS.
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {credentials.map((cred) => {
              const Icon = cred.icon
              return (
                <div
                  key={cred.title}
                  className="bg-white p-6 rounded-md"
                  style={{ boxShadow: 'var(--shadow-card)' }}
                >
                  <div className="w-10 h-10 rounded-sm bg-accent/10 flex items-center justify-center mb-4">
                    <Icon size={20} className="text-accent" />
                  </div>
                  <h3 className="text-base font-bold text-navy mb-2">{cred.title}</h3>
                  <p className="text-sm text-text-muted leading-relaxed">{cred.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* The Shaila Method */}
      <section className="py-16 md:py-20 bg-cream-dark">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <p className="text-xs font-semibold tracking-widest uppercase text-accent mb-3">THE SHAILA METHOD</p>
          <h2 className="text-3xl font-bold text-navy mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            FOUR STEPS. EVERY VISIT.
          </h2>
          <p className="text-text-muted mb-10 max-w-xl">
            A consistent process your dog learns to expect.
            Familiarity reduces stress. Reduced stress means a better groom.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex gap-4">
                <span className="text-3xl font-bold text-accent/20" style={{ fontFamily: 'var(--font-display)' }}>01</span>
                <div>
                  <h3 className="font-bold text-navy mb-1">Consult</h3>
                  <p className="text-sm text-text-muted">We discuss coat type, skin sensitivities, and what style you want. I check for mats, tangles, or irritation before any water touches the coat.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="text-3xl font-bold text-accent/20" style={{ fontFamily: 'var(--font-display)' }}>02</span>
                <div>
                  <h3 className="font-bold text-navy mb-1">Prep & Bathe</h3>
                  <p className="text-sm text-text-muted">Warm water, coat-specific shampoo (oatmeal for sensitive skin, de-shedding formula for double coats), and a thorough ear cleaning.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="text-3xl font-bold text-accent/20" style={{ fontFamily: 'var(--font-display)' }}>03</span>
                <div>
                  <h3 className="font-bold text-navy mb-1">Style & Finish</h3>
                  <p className="text-sm text-text-muted">Hand-dried with low-heat dryers (never cage dryers). Breed-specific cut or a full brush-out, depending on what your dog needs.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="text-3xl font-bold text-accent/20" style={{ fontFamily: 'var(--font-display)' }}>04</span>
                <div>
                  <h3 className="font-bold text-navy mb-1">Final Check</h3>
                  <p className="text-sm text-text-muted">Nail trim and file, sanitary trim, cologne spritz, and a fresh bandana. I walk through the groom with you at pickup so you see everything we did.</p>
                </div>
              </div>
            </div>
            <div className="aspect-[4/5] rounded-md overflow-hidden hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1581887936036-3f4f7f0b6679?w=600&h=750&fit=crop"
                alt="Freshly groomed dog wrapped in a blue towel"
                width={600}
                height={750}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl font-bold text-navy mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            MEET SHAILA. BRING YOUR PUP.
          </h2>
          <p className="text-text-muted mb-8">
            First-time clients get a complimentary consult to discuss your dog's needs.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/contact" className="btn-primary">
              <Calendar size={16} />
              Book a Groom
            </Link>
            <a href="tel:+17872355163" className="btn-outline">
              <Phone size={16} />
              Call (787) 235-5163
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
