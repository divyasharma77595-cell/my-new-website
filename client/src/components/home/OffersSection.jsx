import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import { ScrollReveal } from '../ScrollReveal'
import { LUXURY_IMAGES } from '../../config/images'

// PLACEHOLDER offers — replace with real, approved promotional offers.
// No prices or discounts are invented here.
const offers = [
  {
    tag: 'Stay Longer',
    title: 'The Slow Weekend',
    image: LUXURY_IMAGES.offer1,
    text: 'Unhurried mornings, leisurely dining and extra time to unwind. Enquire for current stay packages.',
  },
  {
    tag: 'Celebrate',
    title: 'Occasions & Milestones',
    image: LUXURY_IMAGES.offer2,
    text: 'Make anniversaries, birthdays and milestones unforgettable with our celebration collection.',
  },
  {
    tag: 'Dine',
    title: 'Culinary Journeys',
    image: LUXURY_IMAGES.offer3,
    text: 'Seasonal menus and chef-curated dining experiences. Ask us what is currently on offer.',
  },
]

export default function OffersSection() {
  return (
    <section id="offers" className="bg-white py-20 md:py-32 scroll-mt-24">
      <div className="container-lux">
        <div className="text-center mb-14">
          <ScrollReveal>
            <p className="eyebrow eyebrow-center justify-center mb-6">Something Special</p>
            <h2 className="display-lux text-forest text-4xl md:text-5xl lg:text-[56px]">
              Special <span className="italic text-champagne-dark">Offers</span>
            </h2>
          </ScrollReveal>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {offers.map((o, i) => (
            <ScrollReveal key={o.title} delay={i * 0.12} className="group">
              <div className="card-lux card-lux-hover h-full flex flex-col">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={o.image}
                    alt={o.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-darker/70 to-transparent" />
                  <span className="absolute bottom-4 left-5 inline-flex items-center gap-2 text-champagne text-[9px] tracking-widest uppercase font-sans font-semibold">
                    <Sparkles size={12} strokeWidth={1.5} /> {o.tag}
                  </span>
                </div>
                <div className="p-7 flex flex-col flex-1">
                  <h3 className="font-serif text-2xl text-forest mb-3">{o.title}</h3>
                  <p className="text-ink/55 text-sm leading-relaxed mb-6 flex-1">{o.text}</p>
                  <Link to="/contact" className="link-lux !text-champagne-dark hover:!text-forest">
                    Explore Offers <ArrowRight size={14} strokeWidth={1.5} />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.2}>
          <p className="text-center text-[10px] text-forest/35 mt-8 tracking-wide">
            Offer images and highlights are placeholders — final inclusions will be shared on request.
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}