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
        <source src={`${import.meta.env.BASE_URL}videos/hero-background.mp4`} type="video/mp4" />
      </video>

      {/* Sophisticated dark cinematic gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F1B16]/35 via-[#102B23]/25 to-[#0A120F]/55" />

      {/* Hero content — upper-middle, centered */}
      <div className="relative z-10 h-full flex flex-col items-center justify-start text-center px-6 pt-24 md:pt-32">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-serif font-medium text-[#E5C58B] text-[50px] md:text-[54px] lg:text-[58px] leading-[1.15] max-w-[800px] mb-6 md:mb-8 tracking-tight whitespace-nowrap md:whitespace-normal drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]"
        >
          THE ART OF LUXURY STAYS
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-[#F3E6CF] text-[17px] md:text-[18px] lg:text-[20px] font-medium leading-normal max-w-2xl mx-auto mb-10 md:mb-12 tracking-wide whitespace-nowrap md:whitespace-normal drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]"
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