import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Calendar, Phone } from 'lucide-react'

const services = [
  {
    id: 'full-groom',
    num: '01',
    title: 'Full Groom',
    hook: 'The coat determines the cut.',
    desc: 'Breed-specific haircut with hand-scissor finishing. Includes warm-water bath with coat-appropriate shampoo, low-heat hand dry, ear cleaning, nail trim and file, sanitary trim, and cologne spritz.',
    ideal: 'All breeds and coat types',
    time: '90-120 min',
    from: 'From $65',
  },
  {
    id: 'bath-brush',
    num: '02',
    title: 'Bath & Brush',
    hook: 'A clean coat sheds less and smells better.',
    desc: 'Deep clean with warm water and coat-specific shampoo (oatmeal, hypoallergenic, or de-shedding formula). Thorough brush-out to remove loose undercoat. Hand-dried with low-heat dryers.',
    ideal: 'Double-coated breeds (Huskies, Goldens, Samoyeds)',
    time: '60-75 min',
    from: 'From $40',
  },
  {
    id: 'puppy-first',
    num: '03',
    title: "Puppy's First Groom",
    hook: 'First impressions shape a lifetime of grooming visits.',
    desc: 'Gentle 30-minute introduction for puppies under 6 months. Light bath, face trim, nail clip, and lots of positive reinforcement. We go at your puppy\'s pace with plenty of treat breaks.',
    ideal: 'Puppies under 6 months, anxious or first-time pups',
    time: '30 min',
    from: '$35',
  },
  {
    id: 'de-shedding',
    num: '04',
    title: 'De-Shedding Treatment',
    hook: 'Loose undercoat is the source of 90% of shedding on furniture.',
    desc: 'Specialized de-shedding shampoo and conditioner followed by high-velocity blow-out and thorough brush-out with de-shedding tools. Removes up to 80% of loose undercoat in a single session.',
    ideal: 'Double-coated breeds, heavy shedders (Labs, Shepherds, Corgis)',
    time: '75-90 min',
    from: 'From $55',
  },
  {
    id: 'nail-trim',
    num: '05',
    title: 'Nail Trim & Filing',
    hook: 'Overgrown nails change how your dog walks.',
    desc: 'Careful trim with sharp clippers followed by Dremel filing to smooth edges. We check for split nails and apply styptic powder if needed. Quick-sensitive dogs get extra patience.',
    ideal: 'All dogs, especially those with dark nails',
    time: '15-20 min',
    from: '$15',
  },
  {
    id: 'teeth-brushing',
    num: '06',
    title: 'Teeth Brushing',
    hook: 'Dental health affects more than the mouth.',
    desc: 'Enzymatic toothpaste applied with a soft-bristle brush designed for dogs. Helps reduce tartar buildup between veterinary dental cleanings. Available as an add-on to any grooming service.',
    ideal: 'All dogs, especially small breeds prone to dental issues',
    time: '10 min',
    from: '$10 add-on',
  },
  {
    id: 'flea-tick',
    num: '07',
    title: 'Flea & Tick Treatment',
    hook: 'A medicated bath catches what monthly preventatives miss.',
    desc: 'Medicated flea and tick shampoo with a 10-minute lather time for maximum effectiveness. Followed by a thorough comb-through and inspection. We check ears, paw pads, and underbelly.',
    ideal: 'Dogs with active flea or tick concerns',
    time: '45-60 min',
    from: 'From $45',
  },
  {
    id: 'ear-cleaning',
    num: '08',
    title: 'Ear Cleaning',
    hook: 'Floppy ears trap moisture. Moisture breeds infection.',
    desc: 'Gentle ear cleaning solution applied with cotton pads. We check for redness, odor, or discharge that may indicate infection. Ear hair plucking available for breeds that need it (Poodles, Schnauzers).',
    ideal: 'Floppy-eared breeds (Cocker Spaniels, Basset Hounds, Beagles)',
    time: '10-15 min',
    from: '$10 add-on',
  },
]

export default function Services() {
  return (
    <>
      <Helmet>
        <title>Grooming Services | Shaila's Pet Grooming & Spa, Tampa FL</title>
        <meta name="description" content="Full grooms, bath and brush, puppy first grooms, de-shedding, nail trim, teeth brushing, flea treatment, ear cleaning. Tampa pet grooming starting at $15." />
      </Helmet>

      {/* Header */}
      <section className="pt-24 pb-10 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <p className="text-xs font-semibold tracking-widest uppercase text-accent mb-4">Services</p>
          <h1 className="text-3xl md:text-4xl font-bold text-navy mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            8 SERVICES. EVERY BREED.
          </h1>
          <p className="text-text-muted max-w-xl">
            Each service is adapted to your dog's breed, coat type, and temperament.
            All products are hypoallergenic and salon-grade.
          </p>
        </div>
      </section>

      {/* Quick nav */}
      <div className="sticky top-16 z-30 bg-cream/95 backdrop-blur border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex gap-2 overflow-x-auto">
          {services.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="text-xs font-medium whitespace-nowrap px-3 py-1.5 rounded-full border border-accent/30 text-accent hover:bg-accent hover:text-white transition-colors"
            >
              {s.title}
            </a>
          ))}
        </div>
      </div>

      {/* Service cards */}
      <section className="py-12 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          {services.map((s) => (
            <div
              key={s.id}
              id={s.id}
              className="service-card bg-white p-6 md:p-8 rounded-md scroll-mt-32"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <div className="flex items-start gap-4 md:gap-6">
                <span
                  className="text-4xl font-bold text-accent/15 hidden md:block"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {s.num}
                </span>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-navy mb-1">{s.title}</h2>
                  <p className="text-sm font-semibold text-accent mb-3">{s.hook}</p>
                  <p className="text-sm text-text-muted leading-relaxed mb-4">{s.desc}</p>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-text-muted">
                    <span>Ideal for: <span className="text-navy font-medium">{s.ideal}</span></span>
                    <span>Duration: <span className="text-navy font-medium">{s.time}</span></span>
                    <span className="text-accent font-semibold">{s.from}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-accent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            READY TO BOOK?
          </h2>
          <p className="text-white/80 text-sm mb-8 max-w-lg mx-auto">
            Same-week appointments available for most services. Call or book online.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/contact" className="inline-flex items-center gap-2 bg-white text-accent font-semibold px-6 py-3 rounded-md hover:bg-cream transition-colors text-sm">
              <Calendar size={16} />
              Book a Groom
            </Link>
            <a href="tel:+17872355163" className="inline-flex items-center gap-2 border-2 border-white text-white font-semibold px-6 py-3 rounded-md hover:bg-white/10 transition-colors text-sm">
              <Phone size={16} />
              Call (787) 235-5163
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
