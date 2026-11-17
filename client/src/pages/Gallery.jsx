import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import Layout from '../components/Layout'
import { ScrollReveal } from '../components/ScrollReveal'
import { IMAGES } from '../config/images'
import Lightbox from '../components/Lightbox'
import { Image, Filter, ArrowRight, Phone, MessageCircle } from 'lucide-react'

const galleryItems = [
  { id: 1, src: IMAGES.gallery1, category: 'Rooms', alt: 'Deluxe Room' },
  { id: 2, src: IMAGES.gallery2, category: 'Food', alt: 'Paneer Tikka' },
  { id: 3, src: IMAGES.gallery3, category: 'Restaurant', alt: 'Restaurant Interior' },
  { id: 4, src: IMAGES.gallery4, category: 'Events', alt: 'Birthday Party' },
  { id: 5, src: IMAGES.gallery5, category: 'Rooms', alt: 'Family Room' },
  { id: 6, src: IMAGES.gallery6, category: 'Food', alt: 'Butter Chicken' },
  { id: 7, src: IMAGES.gallery7, category: 'Events', alt: 'Corporate Event' },
  { id: 8, src: IMAGES.gallery8, category: 'Restaurant', alt: 'Dining Table' },
]

const categories = ['All', 'Rooms', 'Food', 'Events', 'Restaurant']

export default function Gallery() {
  const [activeCat, setActiveCat] = useState('All')
  const [lightbox, setLightbox] = useState(false)
  const [selectedImg, setSelectedImg] = useState(0)

  const filtered = useMemo(() => {
    if (activeCat === 'All') return galleryItems
    return galleryItems.filter((i) => i.category === activeCat)
  }, [activeCat])

  return (
    <Layout>
      <section className="section relative overflow-hidden">
        <div className="max-w-7xl mx-auto mb-14">
          <ScrollReveal>
            <h2 className="section-title">Gallery</h2>
            <p className="text-creamDark text-lg max-w-2xl mx-auto">A glimpse of our rooms, food, events and restaurant ambiance.</p>
          </ScrollReveal>
        </div>

        {/* Category filter */}
        <div className="max-w-7xl mx-auto mb-12">
          <ScrollReveal>
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCat(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-sans font-medium transition-all duration-300 ${
                    activeCat === cat
                      ? 'bg-gold text-black shadow-[0_0_20px_rgba(197,160,89,0.35)]'
                      : 'bg-white/5 text-creamDark border border-white/10 hover:bg-white/10 hover:text-cream'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </ScrollReveal>
        </div>

        {/* Masonry grid */}
        <div className="max-w-7xl mx-auto">
          <ScrollReveal variant="stagger">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  whileHover={{ y: -5 }}
                  className="group relative rounded-xl overflow-hidden border border-white/10 bg-black/40 cursor-pointer"
                  onClick={() => {
                    setSelectedImg(filtered.findIndex((i) => i.id === item.id))
                    setLightbox(true)
                  }}
                >
                  <div className="h-64 overflow-hidden img-zoom">
                    <img src={item.src} alt={item.alt} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-opacity duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <div className="w-10 h-10 bg-gold flex items-center justify-center rounded-sm text-black shadow-lg">
                      <Image size={20} strokeWidth={2} />
                    </div>
                  </div>
                  <span className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-sm text-gold font-serif font-bold text-xs px-2 py-1 rounded border border-white/10 uppercase tracking-wider">
                    {item.category}
                  </span>
                </motion.div>
              ))}
            </div>
          </ScrollReveal>
        </div>

        <Lightbox
          images={filtered.map((i) => i.src)}
          isOpen={lightbox}
          onClose={() => setLightbox(false)}
        />
      </section>
    </Layout>
  )
}
