import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Phone, Calendar, Star, Scissors, Droplets, Heart, ChevronRight } from 'lucide-react'

const stats = [
  { value: '2,847', label: 'Pets Groomed' },
  { value: '5.0', label: 'Google Rating' },
  { value: '38', label: 'Five-Star Reviews' },
  { value: '6', label: 'Years in Tampa' },
]

const servicesPreview = [
  {
    icon: Scissors,
    title: 'Full Groom',
    desc: 'Breed-specific cuts with hand-scissor finishing. Includes bath, blow-dry, ear cleaning, and nail trim.',
    ideal: 'All breeds and coat types',
  },
  {
    icon: Droplets,
    title: 'Bath & Brush',
    desc: 'Deep clean with coat-appropriate shampoo, low-heat hand dry, and thorough brush-out.',
    ideal: 'Double-coated breeds (Huskies, Goldens)',
  },
  {
    icon: Heart,
    title: "Puppy's First Groom",
    desc: 'Gentle 30-minute introduction for puppies under 6 months. Positive reinforcement throughout.',
    ideal: 'Anxious or first-time pups',
  },
]

const testimonials = [
  {
    quote: 'Bella, our Golden, came back looking and smelling amazing. Shaila took her time with the de-shedding and you could tell Bella felt comfortable the entire visit.',
    name: 'Sarah M.',
    pet: 'Golden Retriever',
    date: 'March 2025',
  },
  {
    quote: 'My Yorkie, Peanut, is terrified of groomers. Shaila was patient, went slow, and Peanut actually wagged his tail when we picked him up. First time that has ever happened.',
    name: 'Carlos R.',
    pet: 'Yorkshire Terrier',
    date: 'January 2025',
  },
  {
    quote: "We bring both our dogs here every 6 weeks. The nail filing is so much better than the quick clip we used to get elsewhere. Mochi and Biscuit actually enjoy their spa days now.",
    name: 'Linda T.',
    pet: 'Two Shih Tzus',
    date: 'November 2024',
  },
]

const processSteps = [
  { step: '01', title: 'Consult', desc: 'We discuss your dog\'s coat type, skin sensitivities, and your preferred style.' },
  { step: '02', title: 'Prep & Bathe', desc: 'Coat-appropriate shampoo, warm water rinse, and ear cleaning.' },
  { step: '03', title: 'Style & Finish', desc: 'Hand-dried with low-heat dryers. Breed-specific cut or brush-out.' },
  { step: '04', title: 'Final Check', desc: 'Nail trim, cologne spritz, and a bandana before you pick up.' },
]

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Shaila's Pet Grooming & Spa | Dog Grooming, Tampa FL</title>
        <meta name="description" content="Professional pet grooming in Tampa, FL. Full grooms, bath and brush, puppy first grooms, de-shedding treatments. 5.0 stars from 38 reviews. Call (787) 235-5163." />
      </Helmet>

      {/* Hero */}
      <section className="pt-24 pb-16 md:pb-20 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Text column */}
            <div className="order-2 md:order-1">
              <p className="text-xs font-semibold tracking-widest uppercase text-accent mb-4">
                Tampa, FL
              </p>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight text-navy mb-6" style={{ fontFamily: 'var(--font-display)' }}>
                2,847 PETS. ONE STANDARD.
              </h1>
              <p className="text-base md:text-lg text-text-muted leading-relaxed mb-8 max-w-lg">
                Every groom starts with a one-on-one consult and ends with a final check.
                Hand-dried with low-heat dryers. Breed-specific cuts with hand-scissor finishing.
                Your dog leaves clean, calm, and comfortable.
              </p>

              {/* Dual CTA */}
              <div className="flex flex-wrap gap-3 mb-6">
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

            {/* Photo column */}
            <div className="order-1 md:order-2 relative hidden md:block">
              <div className="aspect-[4/5] rounded-md overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1597852075145-6e31afc637a7?w=800&h=1000&fit=crop&crop=faces"
                  alt="Black and white dog at the grooming salon"
                  width={800}
                  height={1000}
                  loading="eager"
                  fetchPriority="high"
                  className="w-full h-full object-cover ken-burns"
                />
              </div>
              {/* Floating trust badge */}
              <div
                className="absolute bottom-6 right-6 bg-white rounded-md px-4 py-3 flex items-center gap-2"
                style={{ boxShadow: 'var(--shadow-elevated)' }}
              >
                <Star size={18} className="text-yellow-500 fill-yellow-500" />
                <div>
                  <p className="text-sm font-bold text-navy">5.0 Stars</p>
                  <p className="text-xs text-text-muted">38 Google Reviews</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="bg-navy py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl md:text-3xl font-bold text-white" style={{ fontFamily: 'var(--font-display)' }}>
                  {stat.value}
                </p>
                <p className="text-xs text-white/50 mt-1 tracking-wide uppercase">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="py-16 md:py-20 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <p className="text-xs font-semibold tracking-widest uppercase text-accent mb-3">Our Services</p>
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            CLEAN COATS. CALM PUPS.
          </h2>
          <p className="text-text-muted mb-10 max-w-xl">
            Eight grooming services tailored by breed, coat type, and temperament.
            Every service uses hypoallergenic, salon-grade products.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {servicesPreview.map((svc) => {
              const Icon = svc.icon
              return (
                <div
                  key={svc.title}
                  className="service-card bg-white p-6 rounded-md"
                  style={{ boxShadow: 'var(--shadow-card)' }}
                >
                  <div className="w-10 h-10 rounded-sm bg-accent/10 flex items-center justify-center mb-4">
                    <Icon size={20} className="text-accent" />
                  </div>
                  <h3 className="text-lg font-bold text-navy mb-2">{svc.title}</h3>
                  <p className="text-sm text-text-muted leading-relaxed mb-3">{svc.desc}</p>
                  <p className="text-xs text-accent font-medium">Ideal for: {svc.ideal}</p>
                </div>
              )
            })}
          </div>

          <div className="mt-8 text-center">
            <Link to="/services" className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:text-accent-light transition-colors">
              View all 8 services <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* The Shaila Method */}
      <section className="py-16 md:py-20 bg-cream-dark">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <p className="text-xs font-semibold tracking-widest uppercase text-accent mb-3">THE SHAILA METHOD</p>
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-10" style={{ fontFamily: 'var(--font-display)' }}>
            CONSULT. BATHE. STYLE. CHECK.
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            {processSteps.map((s) => (
              <div key={s.step} className="relative">
                <span className="text-5xl font-bold text-accent/10" style={{ fontFamily: 'var(--font-display)' }}>
                  {s.step}
                </span>
                <h3 className="text-base font-bold text-navy mt-2 mb-2">{s.title}</h3>
                <p className="text-sm text-text-muted leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-20 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <p className="text-xs font-semibold tracking-widest uppercase text-accent mb-3">Reviews</p>
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-10" style={{ fontFamily: 'var(--font-display)' }}>
            WHAT PET OWNERS SAY.
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-white p-6 rounded-md"
                style={{ boxShadow: 'var(--shadow-card)' }}
              >
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} className="text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                <p className="text-sm text-navy leading-relaxed mb-4">"{t.quote}"</p>
                <div className="border-t border-border pt-3">
                  <p className="text-sm font-semibold text-navy">{t.name}</p>
                  <p className="text-xs text-text-muted">{t.pet} | {t.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Satisfaction guarantee */}
      <section className="py-12 bg-accent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3" style={{ fontFamily: 'var(--font-display)' }}>
            SATISFACTION GUARANTEE
          </h2>
          <p className="text-white/80 text-sm md:text-base max-w-2xl mx-auto mb-6">
            If you are not completely happy with your pet's groom, bring them back within 48 hours
            and we will re-groom at no additional charge. No questions, no hassle.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-white text-accent font-semibold px-6 py-3 rounded-md hover:bg-cream transition-colors text-sm">
            <Calendar size={16} />
            Book Your First Visit
          </Link>
        </div>
      </section>

      {/* Pre-footer CTA */}
      <section className="py-16 md:py-20 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            READY FOR A FRESH GROOM?
          </h2>
          <p className="text-text-muted mb-8 max-w-lg mx-auto">
            Same-week appointments available for most services.
            Call or book online to get your pup on the schedule.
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
