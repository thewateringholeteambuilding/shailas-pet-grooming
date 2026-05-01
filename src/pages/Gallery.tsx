import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Calendar } from 'lucide-react'

const galleryItems = [
  {
    src: 'https://images.unsplash.com/photo-1597603413826-cd1c06b05222?w=600&h=600&fit=crop',
    alt: 'Freshly groomed brown long-coated small dog',
    label: 'FULL GROOM',
    detail: 'Cocker Spaniel mix, hand-scissor finish',
  },
  {
    src: 'https://images.unsplash.com/photo-1611173622933-91942d394b04?w=600&h=600&fit=crop',
    alt: 'Brown Pomeranian wrapped in a pink towel after bath',
    label: 'BATH & BRUSH',
    detail: 'Pomeranian, post-bath towel wrap',
  },
  {
    src: 'https://images.unsplash.com/photo-1583987303344-1f553edc7f11?w=600&h=600&fit=crop',
    alt: 'Groomed white poodle being held up for display',
    label: 'FULL GROOM',
    detail: 'Miniature Poodle, lamb clip',
  },
  {
    src: 'https://images.unsplash.com/photo-1733964659477-35534815c626?w=600&h=600&fit=crop',
    alt: 'Small white dog wrapped in a towel after grooming',
    label: 'SPA DAY',
    detail: 'Maltese, bath and blow-dry',
  },
  {
    src: 'https://images.unsplash.com/photo-1629030502047-b6ac6d4a78b6?w=600&h=600&fit=crop',
    alt: 'Yorkshire Terrier puppy after first groom',
    label: "PUPPY'S FIRST",
    detail: 'Yorkie pup, gentle introduction groom',
  },
  {
    src: 'https://images.unsplash.com/photo-1675988594591-136b21b51af3?w=600&h=600&fit=crop',
    alt: 'Small brown dog sitting in a grooming tub',
    label: 'BATH TIME',
    detail: 'Chihuahua mix, oatmeal shampoo',
  },
  {
    src: 'https://images.unsplash.com/photo-1674833442464-1a9acfa9fa11?w=600&h=600&fit=crop',
    alt: 'White poodle with creative color grooming',
    label: 'CREATIVE GROOM',
    detail: 'Standard Poodle, color-safe dye',
  },
  {
    src: 'https://images.unsplash.com/photo-1674224624366-b8c6cf5ac3d2?w=600&h=600&fit=crop',
    alt: 'Happy golden retriever sitting in a field of dandelions',
    label: 'HAPPY CLIENT',
    detail: 'Golden Retriever, post-deshed',
  },
]

export default function Gallery() {
  return (
    <>
      <Helmet>
        <title>Gallery | Shaila's Pet Grooming & Spa, Tampa FL</title>
        <meta name="description" content="See real results from Shaila's Pet Grooming & Spa in Tampa. Before and after grooming photos, happy pups, and breed-specific styles." />
      </Helmet>

      <section className="pt-24 pb-10 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <p className="text-xs font-semibold tracking-widest uppercase text-accent mb-4">Gallery</p>
          <h1 className="text-3xl md:text-4xl font-bold text-navy mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            FRESH COATS. HAPPY TAILS.
          </h1>
          <p className="text-text-muted max-w-xl">
            Real dogs, real grooms, all from our Tampa shop on S 74th Street.
          </p>
        </div>
      </section>

      {/* Metrics strip */}
      <section className="py-6 bg-navy/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap justify-center gap-8 text-sm text-text-muted">
            <span><strong className="text-navy">2,847</strong> pets groomed</span>
            <span><strong className="text-navy">38</strong> five-star reviews</span>
            <span><strong className="text-navy">47</strong> breeds served</span>
            <span><strong className="text-navy">6</strong> years in Tampa</span>
          </div>
        </div>
      </section>

      {/* Gallery grid */}
      <section className="py-12 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryItems.map((item, i) => (
              <figure
                key={i}
                className="group relative aspect-square rounded-md overflow-hidden bg-cream-dark"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  width={600}
                  height={600}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <figcaption className="absolute inset-0 bg-navy/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-center px-3">
                  <p className="text-xs font-semibold tracking-widest text-white/70 mb-1">{item.label}</p>
                  <p className="text-sm text-white font-medium">{item.detail}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-navy mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            YOUR PUP COULD BE NEXT.
          </h2>
          <p className="text-text-muted mb-8">
            Book a groom and see the difference a one-on-one session makes.
          </p>
          <Link to="/contact" className="btn-primary">
            <Calendar size={16} />
            Book a Groom
          </Link>
        </div>
      </section>
    </>
  )
}
