import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { ScrollReveal } from '../ScrollReveal'
import { LUXURY_IMAGES } from '../../config/images'

const suites = [
  {
    name: 'Pratap Suite',
    image: LUXURY_IMAGES.suite1,
    desc: 'An expansive retreat with a king-size bed, private sitting area and views of the surrounding greenery.',
    guests: '2 Guests',
    size: 'Spacious Suite',
  },
  {
    name: 'Qutb Suite',
    image: LUXURY_IMAGES.suite2,
    desc: 'A refined suite with separate living space, curated amenities and a serene, restful atmosphere.',
    guests: '2–3 Guests',
    size: 'Premium Suite',
  },
  {
    name: 'Rudra Suite',
    image: LUXURY_IMAGES.suite3,
    desc: 'Our finest suite — expansive, beautifully appointed and impeccably serviced for an unforgettable stay.',
    guests: '2–4 Guests',
    size: 'Signature Suite',
  },
]

export default function StayAndRevelSection() {
  const [scrollLeft, setScrollLeft] = useState(0)

  const scrollGallery = useCallback((direction) => {
    const el = document.getElementById('stay-revel-gallery')
    if (!el) return
    const scrollAmount = el.clientWidth * 0.85
    setScrollLeft((prev) => {
      const next = direction === 'next' ? prev + scrollAmount : prev - scrollAmount
      el.scrollTo({ left: next, behavior: 'smooth' })
      return next
    })
  }, [])

  return (
    <section id="stay-revel" className="bg-ivory py-20 md:py-32 scroll-mt-24 relative overflow-hidden">
      {/* Decorative top accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-[#C6A56B]/8 blur-[100px] pointer-events-none" />

      <div className="container-lux relative z-10">
        {/* Section Heading */}
        <ScrollReveal>
          <div className="text-center mb-16 md:mb-24">
            <h2 className="font-serif font-medium text-[#102B23] text-3xl md:text-5xl lg:text-[64px] leading-[1.15] mb-6 tracking-tight">
              Stay &amp; Revel
            </h2>
            <div className="w-20 h-[2px] bg-[#C6A56B] mx-auto mb-4" />
            <p className="text-[#102B23]/60 text-sm md:text-base tracking-widest uppercase font-sans">
              Luxury Suites &amp; Residences
            </p>
          </div>
        </ScrollReveal>

        {/* Gallery Navigation */}
        <div className="flex items-center justify-between mb-8 md:mb-12">
          <button
            onClick={() => scrollGallery('prev')}
            disabled={scrollLeft <= 0}
            aria-label="Previous suite"
            className={`w-12 h-12 rounded-full border border-[#C6A56B]/40 bg-[#102B23] text-[#C6A56B] flex items-center justify-center transition-all duration-300 hover:bg-[#C6A56B] hover:text-[#102B23] ${scrollLeft <= 0 ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            <ChevronLeft size={20} strokeWidth={1.5} />
          </button>

          {/* Gallery */}
          <div
            id="stay-revel-gallery"
            className="flex gap-8 md:gap-12 overflow-x-auto scrollbar-hide snap-x snap-mandatory -scrollbar-hide"
            onScroll={(e) => setScrollLeft(e.currentTarget.scrollLeft)}
          >
            {suites.map((suite, i) => (
              <motion.div
                key={suite.name}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="flex-shrink-0 w-[340px] md:w-[420px] snap-start snap-center group relative"
              >
                <div className="card-lux overflow-hidden h-full flex flex-col">
                  <div className="relative h-[320px] md:h-[400px] overflow-hidden">
                    <img
                      src={suite.image}
                      alt={suite.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#102B23]/70 via-[#102B23]/20 to-transparent" />
                    <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 bg-[#C6A56B] text-[#102B23] text-[10px] md:text-xs tracking-widest font-sans font-semibold px-4 py-2 rounded-sm">
                      {suite.size}
                    </span>
                  </div>
                  <div className="p-6 md:p-8 flex flex-col flex-1">
                    <h3 className="font-serif font-medium text-[#102B23] text-xl md:text-2xl mb-2 leading-tight">
                      {suite.name}
                    </h3>
                    <p className="text-[#102B23]/70 text-sm md:text-base leading-relaxed mb-6 flex-1">
                      {suite.desc}
                    </p>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2 text-[#102B23]/50 text-[10px] md:text-xs tracking-widest font-sans uppercase">
                        <span className="font-serif font-medium text-[#102B23]">{suite.guests}</span>
                      </div>
                      <Link
                        to="/rooms"
                        className="flex items-center gap-2 border border-[#C6A56B]/30 bg-[#102B23]/5 text-[#C6A56B] text-[10px] md:text-xs tracking-widest font-sans font-semibold px-4 py-2 rounded-sm hover:bg-[#C6A56B] hover:text-[#102B23] transition-all duration-300"
                      >
                        View Suite <ChevronRight size={14} strokeWidth={1.5} />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <button
            onClick={() => scrollGallery('next')}
            aria-label="Next suite"
            className="w-12 h-12 rounded-full border border-[#C6A56B]/40 bg-[#102B23] text-[#C6A56B] flex items-center justify-center transition-all duration-300 hover:bg-[#C6A56B] hover:text-[#102B23] cursor-pointer"
          >
            <ChevronRight size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* View All */}
        <ScrollReveal delay={0.3}>
          <div className="text-center mt-12 md:mt-16">
            <Link
              to="/rooms"
              className="inline-flex items-center gap-2 border border-[#C6A56B]/40 bg-[#102B23]/5 text-[#C6A56B] font-sans font-semibold text-xs md:text-sm tracking-widest uppercase px-8 py-4 rounded-sm hover:bg-[#C6A56B] hover:text-[#102B23] transition-all duration-300"
            >
              Explore All Suites <ChevronRight size={16} strokeWidth={1.5} />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}