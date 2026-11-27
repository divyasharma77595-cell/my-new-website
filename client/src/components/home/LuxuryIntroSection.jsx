import { motion } from 'framer-motion'
import { ScrollReveal } from '../ScrollReveal'
import { LUXURY_IMAGES } from '../../config/images'

export default function LuxuryIntroSection() {
  return (
    <section id="introduction" className="bg-ivory py-20 md:py-32 scroll-mt-24 relative overflow-hidden">
      <div className="container-lux">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Left: Text Content */}
          <ScrollReveal variant="stagger" className="lg:pr-4">
            <h2 className="font-serif font-medium text-[#102B23] text-4xl md:text-5xl lg:text-[56px] leading-[1.15] mb-6 tracking-tight">
              Welcome to Golden Tree
            </h2>
            <div className="w-16 h-[2px] bg-[#C6A56B] mb-10 md:mb-12" />
            <p className="text-[#102B23]/85 text-lg md:text-xl leading-relaxed mb-8 max-w-lg">
              Golden Tree Restaurant &amp; Hotel, Pehowa is a sanctuary of fine dining,
              premium hospitality, comfortable stays and memorable celebrations. Nestled on
              the Hisar to Chandigarh Road near Thana Toll Tax, Gumthala Garhu, we welcome
              you to experience warm hospitality, elegant rooms and thoughtful service around
              the clock.
            </p>
            <div className="flex items-center gap-4 text-[#102B23]/70 text-sm md:text-base leading-relaxed">
              <span className="font-serif font-medium text-[#102B23]">Fine Dining</span>
              <span className="text-[#C6A56B]">•</span>
              <span className="font-serif font-medium text-[#102B23]">Premium Stays</span>
              <span className="text-[#C6A56B]">•</span>
              <span className="font-serif font-medium text-[#102B23]">Memorable Celebrations</span>
            </div>
          </ScrollReveal>

          {/* Right: Image */}
          <ScrollReveal delay={0.15}>
            <div className="relative h-[520px] md:h-[640px] overflow-hidden rounded-2xl shadow-[0_30px_70px_-30px_rgba(16,43,35,0.35)]">
              <img
                src={LUXURY_IMAGES.welcome}
                alt="Golden Tree hotel exterior"
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 border-[8px] border-ivory pointer-events-none" />
              <div className="absolute bottom-8 left-8 bg-[#102B23]/90 backdrop-blur-sm text-[#F7F3EA] px-6 py-4 rounded-lg shadow-xl">
                <p className="font-serif font-medium text-lg leading-relaxed">
                  Fine dining, elegant stays and heartfelt celebrations — every moment at
                  Golden Tree is crafted to feel effortless and entirely yours.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}