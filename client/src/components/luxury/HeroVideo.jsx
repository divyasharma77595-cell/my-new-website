import { motion } from 'framer-motion'
import { LUXURY_IMAGES } from '../../config/images'

export default function HeroVideo() {
  return (
    <section className="relative h-[100svh] min-h-[620px] max-h-[1100px] w-full overflow-hidden bg-forest-darker">
      {/* Full-screen cinematic video background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster={LUXURY_IMAGES.hero1}
        className="hero-video absolute inset-0 w-full h-full object-cover"
        aria-label="Golden Tree hotel hero background"
      >
        <source src="/videos/hero-background.mp4" type="video/mp4" />
      </video>

      {/* Cinematic dark navy/forest-black overlay with warm golden tone */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A1612]/30 via-[#102B23]/20 to-[#0A120F]/50" />

      {/* Hero content — upper-middle, centered */}
      <div className="relative z-10 h-full flex flex-col items-center justify-start text-center px-6 pt-24 md:pt-32">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-serif font-medium text-[#8B6B35] text-[50px] md:text-[54px] lg:text-[58px] leading-[1.15] max-w-[800px] mb-6 md:mb-8 tracking-tight whitespace-nowrap md:whitespace-normal"
        >
          THE ART OF LUXURY STAYS
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-[#5C4A32] text-[17px] md:text-[18px] lg:text-[20px] font-normal leading-normal max-w-2xl mx-auto mb-10 md:mb-12 tracking-wide whitespace-nowrap md:whitespace-normal"
        >
          Fine Dining • Premium Stays • Memorable Celebrations
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <a href="#booking" className="btn-know-more">
            KNOW MORE
          </a>
        </motion.div>
      </div>
    </section>
  )
}