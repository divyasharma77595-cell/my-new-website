import { Link } from 'react-router-dom'
import { ArrowRight, BedDouble, Maximize, Users } from 'lucide-react'
import { ScrollReveal } from '../ScrollReveal'
import { LUXURY_IMAGES } from '../../config/images'

// PLACEHOLDER room data — replace descriptions & add real rates when available.
const suites = [
  {
    name: 'Deluxe Suite',
    image: LUXURY_IMAGES.suite1,
    size: 'Spacious private suite',
    guests: '2 Guests',
    desc: 'Warm, refined interiors with a king-size bed, elegant seating and views of the surrounding greenery.',
  },
  {
    name: 'Premium Suite',
    image: LUXURY_IMAGES.suite2,
    size: 'Separate living area',
    guests: '2–3 Guests',
    desc: 'A generous suite with a distinct living space, curated amenities and a serene, restful atmosphere.',
  },
  {
    name: 'Signature Suite',
    image: LUXURY_IMAGES.suite3,
    size: 'Our finest suite',
    guests: '2–4 Guests',
    desc: 'The pinnacle of Golden Tree hospitality — expansive, beautifully appointed and impeccably serviced.',
  },
]

export default function RoomsSection() {
  return (
    <section id="suites" className="bg-white py-20 md:py-32 scroll-mt-24">
      <div className="container-lux">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <ScrollReveal>
            <p className="eyebrow mb-6">Stay With Us</p>
            <h2 className="display-lux text-forest text-4xl md:text-5xl lg:text-[56px]">
              Our Rooms <span className="italic text-champagne-dark">&amp; Suites</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <p className="text-ink/55 text-sm md:text-[15px] leading-relaxed max-w-sm md:text-right">
              Each suite is a private retreat — designed for restful nights and slow, beautiful mornings.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {suites.map((s, i) => (
            <ScrollReveal key={s.name} delay={i * 0.12} className="group">
              <div className="card-lux card-lux-hover h-full flex flex-col">
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute top-4 left-4 bg-forest-darker/80 backdrop-blur-sm text-champagne text-[9px] tracking-widest uppercase font-sans font-semibold px-3 py-1.5">
                    {s.size}
                  </span>
                </div>
                <div className="p-7 flex flex-col flex-1">
                  <h3 className="font-serif text-2xl md:text-[28px] text-forest mb-3">{s.name}</h3>
                  <p className="text-ink/55 text-sm leading-relaxed mb-5 flex-1">{s.desc}</p>
                  <div className="flex items-center gap-5 text-[11px] text-forest/50 border-t border-forest/10 pt-4 mb-5">
                    <span className="flex items-center gap-1.5">
                      <BedDouble size={14} strokeWidth={1.5} /> {s.guests}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Maximize size={14} strokeWidth={1.5} /> Private Suite
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <Link to="/rooms" className="link-lux !text-champagne-dark hover:!text-forest">
                      View Details <ArrowRight size={14} strokeWidth={1.5} />
                    </Link>
                    <span className="text-[10px] tracking-widest uppercase text-forest/35 font-sans">
                      Rates on request
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.2} className="text-center mt-12">
          <Link to="/rooms" className="btn-outline-dark">
            <Users size={15} strokeWidth={1.5} />
            Explore All Rooms
          </Link>
        </ScrollReveal>
      </div>
    </section>
  )
}