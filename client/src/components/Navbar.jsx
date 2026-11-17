import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import {
  Menu,
  X,
  Phone,
  MapPin,
  Clock,
  Instagram,
  Facebook,
  MessageCircle,
  ChevronDown,
} from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { BUSINESS } from '../config/images'

const links = [
  { to: '/', label: 'Home' },
  { to: '/rooms', label: 'Rooms / Stay' },
  { to: '/restaurant', label: 'Restaurant & Menu' },
  { to: '/events', label: 'Events & Parties' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About Us' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef(null)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setIsOpen(false)

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled ? 'glass-navbar bg-black/95 border-b border-white/10' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 md:h-20 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 group"
            onClick={close}
          >
            <div className="w-10 h-10 bg-gold flex items-center justify-center rounded-sm group-hover:rotate-12 transition-transform duration-300">
              <span className="text-black font-serif font-bold text-xl tracking-tighter">G</span>
            </div>
            <span className="font-serif font-bold text-xl md:text-2xl text-cream tracking-tight">
              Golden Tree
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm font-sans font-medium text-cream">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={`gold-underline text-sm font-medium transition-colors ${
                  location.pathname === l.to ? 'text-gold' : 'text-cream hover:text-gold'
                }`}
                onClick={close}
              >
                {l.label}
              </Link>
            ))}
            <a
              href={BUSINESS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 px-5 py-2 bg-white text-black font-semibold text-sm rounded-sm hover:bg-goldDark hover:text-white transition-colors"
            >
              <MessageCircle size={16} /> Book on MessageCircle
            </a>
          </div>

          <div className="md:hidden flex items-center gap-3">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2">
              {isOpen ? <X size={24} strokeWidth={2.5} /> : <Menu size={24} strokeWidth={2.5} />}
            </button>
          </div>
        </div>
      </nav>

      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={isOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
        exit={{ height: 0, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className={`md:hidden fixed inset-0 z-[60] bg-black/98 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-8 md:p-12 space-y-8">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 bg-gold flex items-center justify-center rounded-sm">
              <span className="text-black font-serif font-bold text-xl tracking-tighter">G</span>
            </div>
            <span className="font-serif font-bold text-2xl text-cream tracking-tight">Golden Tree</span>
          </div>
          <nav className="space-y-4">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="block py-3 text-xl font-sans font-medium text-cream border-b border-white/5 gold-underline"
                onClick={close}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="pt-8 space-y-4">
            <a
              href={BUSINESS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-5 py-4 bg-white text-black font-semibold rounded-sm hover:bg-goldDark hover:text-white transition-colors"
            >
              <MessageCircle size={20} /> Book on MessageCircle
            </a>
            <a href={`tel:${BUSINESS.phone}`} className="flex items-center gap-3 py-3 text-gold font-medium border-b border-white/5 pb-3">
              <Phone size={20} /> {BUSINESS.phone}
            </a>
          </div>
          <div className="flex gap-4 text-gold">
            <a href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer" className="p-2 hover:text-white transition-colors">
              <Instagram size={20} />
            </a>
            <a href={BUSINESS.facebook} target="_blank" rel="noopener noreferrer" className="p-2 hover:text-white transition-colors">
              <Facebook size={20} />
            </a>
          </div>
        </div>
      </motion.div>
    </>
  )
}
