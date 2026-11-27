import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'
import { ScrollReveal } from '../ScrollReveal'

// PLACEHOLDER testimonials — these are illustrative examples only.
// Replace with verified guest reviews before launch.
const testimonials = [
  {
    quote:
      'The moment we arrived, everything felt effortless. Beautiful rooms, thoughtful service and the most peaceful setting — we are already planning our return.',
    name: 'Ananya S.',
    detail: 'New Delhi',
  },
  {
    quote:
      'An exceptional experience from check-in to check-out. The dining was a highlight, and the staff made our anniversary feel truly special.',
    name: 'Rohan & Meera',
    detail: 'Chandigarh',
  },
  {
    quote:
      'A rare find — luxury that still feels warm and personal. Waking up to that view, with a perfect cup of coffee, is a memory we will keep.',
    name: 'Kabir M.',
    detail: 'Gurugram',
  },
]

export default function TestimonialsSection() {
  return (
    <section className="relative bg-forest-dark py-20 md:py-32 overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[500px] h-[300px] bg-champagne/5 blur-[110px] pointer-events-none" />

      <div className="container-lux relative">
        <div className="text-center mb-14">
          <ScrollReveal>
            <p className="eyebrow eyebrow-center justify-center mb-6">Words That Warm Us</p>
            <h2 className="display-lux text-cream text-4xl md:text-5xl lg:text-[56px]">
              Guest <span className="italic text-champagne-light">Experiences</span>
            </h2>
          </ScrollReveal>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="relative bg-white/[0.04] border border-champagne/15 p-8 md:p-9 flex flex-col"
            >
              <Quote size={30} className="text-champagne/30 mb-5" strokeWidth={1.25} />
              <div className="flex gap-1 mb-5">
                {[...Array(5)].map((_, s) => (
                  <Star key={s} size={13} fill="#C9A96A" stroke="none" />
                ))}
              </div>
              <p className="text-cream/70 text-sm leading-[1.9] italic mb-7 flex-1">
                “{t.quote}”
              </p>
              <div className="flex items-center gap-4 pt-5 border-t border-white/10">
                <div className="w-11 h-11 rounded-full bg-champagne/15 border border-champagne/30 flex items-center justify-center font-serif text-lg text-champagne">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-cream text-sm font-medium">{t.name}</p>
                  <p className="text-cream/40 text-[11px] tracking-wide">{t.detail}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <ScrollReveal delay={0.15}>
          <p className="text-center text-[10px] text-cream/30 mt-10 tracking-wide">
            Illustrative placeholder testimonials — to be replaced with verified guest reviews.
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}