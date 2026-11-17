import { useState } from 'react'
import { motion } from 'framer-motion'
import { X, ZoomIn, Maximize, Image, ChevronLeft, ChevronRight } from 'lucide-react'

export default function Lightbox({ images, isOpen, onClose }) {
  const [current, setCurrent] = useState(0)

  if (!isOpen) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[100] bg-black/95 flex flex-col items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors backdrop-blur-sm"
      >
        <X size={22} strokeWidth={2.5} />
      </button>

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
        className="relative flex flex-col items-center w-full max-w-4xl group relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between w-full px-4 mb-2 text-white/70 text-xs uppercase tracking-widest">
          <span>{current + 1} / {images.length}</span>
          <button
            onClick={() => setCurrent((c) => (c === 0 ? images.length - 1 : c - 1))}
            className="p-2 hover:bg-white/20 rounded-full transition-colors"
          >
            <ChevronLeft size={20} strokeWidth={2} />
          </button>
          <button
            onClick={() => setCurrent((c) => (c === images.length - 1 ? 0 : c + 1))}
            className="p-2 hover:bg-white/20 rounded-full transition-colors"
          >
            <ChevronRight size={20} strokeWidth={2} />
          </button>
        </div>

        <div className="relative w-full max-w-[700px] aspect-video bg-gold/10 rounded-lg overflow-hidden border border-white/10 shadow-2xl">
          <motion.img
            src={images[current]}
            alt={`Gallery ${current + 1}`}
            layout="position"
            className="w-full h-full object-cover"
            transition={{ duration: 0.4 }}
          />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-md flex items-center justify-center rounded-full text-black">
              <ZoomIn size={24} />
            </div>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-8 h-8 rounded-full border-2 ${
                i === current ? 'border-gold bg-gold' : 'border-white/20 bg-white/10'
              } hover:border-gold transition-all`}
            />
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
