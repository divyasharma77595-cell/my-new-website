import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { ScrollReveal } from '../ScrollReveal'
import { LUXURY_IMAGES } from '../../config/images'

export default function WelcomeSection() {
  return (
    <section id="welcome" className="bg-beige py-20 md:py-32 scroll-mt-24 relative overflow-hidden">
      <div className="container-lux grid lg:grid-cols-2 gap-14 lg:gap-24 items-center">
        {/* Images */}
        <div className="relative">
          <ScrollReveal>
            <div className="relative h-[380px] md:h-[520px] overflow-hidden">
              <img
                src={LUXURY_IMAGES.welcome}
                alt="Golden Tree hotel exterior"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 border border-white/20 m-5 pointer-events-none" />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.2} className="absolute -bottom-10 -right-2 md:-right-8 w-40 md:w-56 h-40 md:h-56 hidden sm:block border-[6px] border-beige shadow-xl overflow-hidden">
            <img
              src={LUXURY_IMAGES.welcomeDetail}
              alt="Golden Tree lobby detail"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </ScrollReveal>
        </div>

        {/* Copy */}
        <ScrollReveal variant="stagger" className="lg:pl-4">
          <p className="eyebrow mb-6">Welcome to Golden Tree</p>
          <h2 className="display-lux text-forest text-4xl md:text-5xl lg:text-[56px] mb-7">
            A Sanctuary of
            <br />
            <span className="italic text-champagne-dark">Timeless Luxury</span>
          </h2>
          <div className="lux-divider max-w-[220px] mb-7" />
          <p className="text-ink/65 text-sm md:text-[15px] leading-[1.9] mb-5">
            Nestled in lush, serene surroundings, Golden Tree is a world of quiet indulgence —
            where thoughtful hospitality, refined cuisine and restorative comfort come together
            to create stays that stay with you.
          </p>
          <p className="text-ink/65 text-sm md:text-[15px] leading-[1.9] mb-9">
            From elegantly appointed suites to candlelit dining and soul-soothing spa rituals,
            every moment at Golden Tree is crafted to feel effortless, intimate and entirely yours.
          </p>
          <Link to="/about" className="btn-outline-dark">
            Discover Our Story
            <ArrowRight size={15} strokeWidth={1.5} />
          </Link>
        </ScrollReveal>
      </div>

      {/* Signature strip */}
      <div className="container-lux mt-20 md:mt-28">
        <div className="grid grid-cols-3 divide-x divide-forest/10 border-y border-forest/10 py-8 md:py-10">
          {[
            { value: ' Suites & Residences', label: 'Thoughtfully Designed' },
            { value: ' Experiences', label: 'Curated for You' },
            { value: ' Hospitality', label: 'Round the Clock' },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="text-center px-3"
            >
              <p className="font-serif text-2xl md:text-4xl text-forest mb-2">{s.value}</p>
              <p className="text-[10px] md:text-[11px] tracking-widest uppercase text-forest/45 font-sans">
                {s.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}