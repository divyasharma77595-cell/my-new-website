import { motion } from 'framer-motion'
import { Waves, UtensilsCrossed, Flower2, Trees, ArrowUpRight } from 'lucide-react'
import { ScrollReveal } from '../ScrollReveal'
import { LUXURY_IMAGES } from '../../config/images'

// PLACEHOLDER experiences — confirm actual hotel facilities before launch.
const experiences = [
  {
    icon: <Waves size={26} strokeWidth={1.25} />,
    title: 'Swimming Pool',
    image: LUXURY_IMAGES.pool,
    text: 'A tranquil pool to unwind, from early morning laps to golden-hour dips.',
  },
  {
    icon: <UtensilsCrossed size={26} strokeWidth={1.25} />,
    title: 'Fine Dining',
    image: LUXURY_IMAGES.dining,
    text: 'Exquisite multi-cuisine dining in an intimate, candlelit setting.',
  },
  {
    icon: <Flower2 size={26} strokeWidth={1.25} />,
    title: 'Spa & Wellness',
    image: LUXURY_IMAGES.spa,
    text: 'Restorative therapies and wellness rituals to calm the mind and body.',
  },
  {
    icon: <Trees size={26} strokeWidth={1.25} />,
    title: 'Nature & Relaxation',
    image: LUXURY_IMAGES.nature,
    text: 'Lush surroundings and quiet corners to simply breathe and be.',
  },
]

export default function ExperiencesSection() {
  return (
    <section id="experiences" className="relative bg-forest-dark py-20 md:py-32 scroll-mt-24 overflow-hidden">
      {/* Ambient decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-champagne/5 blur-[120px] pointer-events-none" />

      <div className="container-lux relative">
        <div className="text-center mb-14 md:mb-20">
          <ScrollReveal>
            <p className="eyebrow eyebrow-center justify-center mb-6">Curated Moments</p>
            <h2 className="display-lux text-cream text-4xl md:text-5xl lg:text-[56px] mb-6">
              Luxury <span className="italic text-champagne-light">Experiences</span>
            </h2>
            <p className="text-cream/55 text-sm md:text-[15px] leading-relaxed max-w-xl mx-auto">
              Beyond your suite, a world of indulgence awaits — each experience designed to
              make your stay truly memorable.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiences.map((e, i) => (
            <motion.div
              key={e.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative h-[380px] md:h-[420px] overflow-hidden"
            >
              <img
                src={e.image}
                alt={e.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-darker via-forest-darker/35 to-transparent" />
              <div className="absolute inset-0 border border-white/15 m-4 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                <div className="w-11 h-11 flex items-center justify-center border border-champagne/50 text-champagne mb-4 group-hover:bg-champagne group-hover:text-forest-darker transition-colors duration-500">
                  {e.icon}
                </div>
                <h3 className="font-serif text-2xl text-cream mb-2">{e.title}</h3>
                <p className="text-cream/60 text-xs leading-relaxed max-h-0 opacity-0 overflow-hidden group-hover:max-h-24 group-hover:opacity-100 transition-all duration-500">
                  {e.text}
                </p>
                <ArrowUpRight
                  size={18}
                  className="absolute top-6 right-6 text-champagne opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  strokeWidth={1.5}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}