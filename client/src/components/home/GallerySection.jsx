import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Camera } from 'lucide-react'
import { ScrollReveal } from '../ScrollReveal'
import Lightbox from '../Lightbox'
import { LUXURY_IMAGES } from '../../config/images'

const gallery = [
  { src: LUXURY_IMAGES.gallery1, alt: 'Golden Tree exterior', span: 'md:col-span-2 md:row-span-2' },
  { src: LUXURY_IMAGES.gallery2, alt: 'Suite interior', span: '' },
  { src: LUXURY_IMAGES.gallery3, alt: 'Fine dining', span: '' },
  { src: LUXURY_IMAGES.gallery4, alt: 'Swimming pool', span: 'md:row-span-2' },
  { src: LUXURY_IMAGES.gallery5, alt: 'Spa & wellness', span: '' },
  { src: LUXURY_IMAGES.gallery6, alt: 'Guest suite', span: '' },
]

export default function GallerySection() {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)

  const images = useMemo(() => gallery.map((g) => g.src), [])

  return (
    <section id="gallery" className="bg-beige py-20 md:py-32 scroll-mt-24">
      <div className="container-lux">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <ScrollReveal>
            <p className="eyebrow mb-6">A Glimpse</p>
            <h2 className="display-lux text-forest text-4xl md:text-5xl lg:text-[56px]">
              The Golden <span className="italic text-champagne-dark">Moments</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <p className="text-ink/55 text-sm md:text-[15px] leading-relaxed max-w-sm md:text-right flex items-center gap-2 md:justify-end">
              <Camera size={16} strokeWidth={1.5} className="text-champagne-dark" />
              A curated look at life at Golden Tree
            </p>
          </ScrollReveal>
        </div>

        <ScrollReveal variant="stagger">
          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[210px] gap-3 md:gap-4">
            {gallery.map((g, i) => (
              <motion.button
                key={g.src + i}
                type="button"
                onClick={() => {
                  setIndex(i)
                  setOpen(true)
                }}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className={`group relative overflow-hidden ${g.span}`}
                aria-label={`Open image: ${g.alt}`}
              >
                <img
                  src={g.src}
                  alt={g.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-forest-darker/0 group-hover:bg-forest-darker/35 transition-colors duration-500" />
                <span className="absolute bottom-4 left-4 text-[9px] tracking-widest uppercase text-cream/0 group-hover:text-cream/90 font-sans transition-colors duration-500">
                  {g.alt}
                </span>
              </motion.button>
            ))}
          </div>
        </ScrollReveal>
      </div>

      <Lightbox images={images} isOpen={open} onClose={() => setOpen(false)} />
    </section>
  )
}