import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Phone, MessageCircle } from 'lucide-react'
import { BUSINESS } from '../../config/images'

const primaryLinks = [
  { label: 'Home', to: '/', section: 'home' },
  { label: 'Welcome', to: '/#welcome', section: 'welcome' },
  { label: 'Rooms & Suites', to: '/#suites', section: 'suites' },
  { label: 'Experiences', to: '/#experiences', section: 'experiences' },
  { label: 'Gallery', to: '/#gallery', section: 'gallery' },
  { label: 'Offers', to: '/#offers', section: 'offers' },
  { label: 'Contact', to: '/#contact', section: 'contact' },
]

const pageLinks = [
  { label: 'Our Restaurant', to: '/restaurant' },
  { label: 'Events & Celebrations', to: '/events' },
  { label: 'Guest Reviews', to: '/reviews' },
  { label: 'About Golden Tree', to: '/about' },
]

function BrandMark({ onClick }) {
  return (
    <Link to="/" onClick={onClick} className="flex flex-col items-center group leading-none">
      <span className="font-serif text-2xl md:text-[30px] tracking-[0.18em] text-ivory group-hover:text-champagne transition-colors duration-300 uppercase">
        Golden Tree
      </span>
      <span className="mt-1.5 text-[8px] md:text-[9px] tracking-luxe uppercase text-champagne/90 font-sans">
        Luxury Hotel &amp; Resort
      </span>
    </Link>
  )
}

export default function LuxuryNavbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [loginOpen, setLoginOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen || loginOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen, loginOpen])

  const isHome = location.pathname === '/'
  const solid = scrolled || !isHome

  const goToBooking = () => {
    setIsOpen(false)
    const el = document.getElementById('booking')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          solid
            ? 'bg-forest-darker/96 backdrop-blur-md border-b border-champagne/15 py-3 md:py-4 shadow-[0_10px_40px_-16px_rgba(0,0,0,0.7)]'
            : 'bg-transparent border-b border-white/5 py-5 md:py-6'
        }`}
      >
        <div className="container-lux flex items-center justify-between gap-4">
          {/* Left: hamburger */}
          <button
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-3 text-ivory hover:text-champagne transition-colors duration-300 group"
            aria-label="Open menu"
          >
            <Menu size={26} strokeWidth={1.5} className="group-hover:scale-110 transition-transform" />
            <span className="hidden lg:inline text-[10px] tracking-widest uppercase font-sans font-medium">
              Menu
            </span>
          </button>

          {/* Center: brand */}
          <div className="absolute left-1/2 -translate-x-1/2">
            <BrandMark onClick={() => setIsOpen(false)} />
          </div>

          {/* Right: login + book now */}
          <div className="flex items-center gap-5 md:gap-7">
            <button
              onClick={() => setLoginOpen(true)}
              className="hidden sm:inline text-[10px] md:text-xs tracking-widest uppercase font-sans font-medium text-ivory/90 hover:text-champagne transition-colors duration-300"
            >
              Login
            </button>
            <button onClick={goToBooking} className="btn-lux !px-6 md:!px-8 !py-3">
              Book Now
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen menu overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[70] bg-forest-darker flex flex-col"
          >
            <div className="container-lux flex items-center justify-between py-6 border-b border-white/10">
              <BrandMark onClick={() => setIsOpen(false)} />
              <button
                onClick={() => setIsOpen(false)}
                className="w-11 h-11 flex items-center justify-center border border-champagne/40 text-champagne hover:bg-champagne hover:text-forest-darker transition-colors duration-300"
                aria-label="Close menu"
              >
                <X size={22} strokeWidth={1.5} />
              </button>
            </div>

            <div className="container-lux flex-1 overflow-y-auto py-10 md:py-14 grid lg:grid-cols-[1.4fr_1fr] gap-12">
              <nav className="flex flex-col">
                {primaryLinks.map((l, i) => (
                  <motion.div
                    key={l.label}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 * i, duration: 0.5 }}
                  >
                    {l.to.startsWith('/#') ? (
                      <a
                        href={l.to}
                        onClick={() => setIsOpen(false)}
                        className="group flex items-baseline gap-4 py-3 border-b border-white/8"
                      >
                        <span className="text-[10px] tracking-widest text-champagne/60 font-sans">
                          0{i + 1}
                        </span>
                        <span className="font-serif text-3xl md:text-4xl text-ivory group-hover:text-champagne transition-colors duration-300">
                          {l.label}
                        </span>
                      </a>
                    ) : (
                      <Link
                        to={l.to}
                        onClick={() => setIsOpen(false)}
                        className="group flex items-baseline gap-4 py-3 border-b border-white/8"
                      >
                        <span className="text-[10px] tracking-widest text-champagne/60 font-sans">
                          0{i + 1}
                        </span>
                        <span className="font-serif text-3xl md:text-4xl text-ivory group-hover:text-champagne transition-colors duration-300">
                          {l.label}
                        </span>
                      </Link>
                    )}
                  </motion.div>
                ))}
              </nav>

              <div className="flex flex-col justify-between gap-10">
                <div>
                  <p className="eyebrow mb-6">Explore More</p>
                  <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                    {pageLinks.map((l) => (
                      <Link
                        key={l.to}
                        to={l.to}
                        onClick={() => setIsOpen(false)}
                        className="text-sm text-ivory/70 hover:text-champagne transition-colors duration-300 py-1"
                      >
                        {l.label}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <button
                    onClick={() => {
                      setIsOpen(false)
                      setLoginOpen(true)
                    }}
                    className="sm:hidden flex items-center justify-center w-full border border-champagne/40 text-champagne text-[11px] tracking-widest uppercase font-sans font-semibold py-3.5 hover:bg-champagne hover:text-forest-darker transition-colors duration-300 mb-2"
                  >
                    Member Login
                  </button>
                  <a href={`tel:${BUSINESS.phone}`} className="flex items-center gap-3 text-ivory/85 hover:text-champagne transition-colors">
                    <Phone size={18} strokeWidth={1.5} className="text-champagne" />
                    <span className="text-sm tracking-wide">{BUSINESS.phone}</span>
                  </a>
                  <a
                    href={BUSINESS.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-ivory/85 hover:text-champagne transition-colors"
                  >
                    <MessageCircle size={18} strokeWidth={1.5} className="text-champagne" />
                    <span className="text-sm tracking-wide">Chat with us on WhatsApp</span>
                  </a>
                  <p className="text-xs text-ivory/40 leading-relaxed pt-4 border-t border-white/10">
                    {BUSINESS.address}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Login modal — honest placeholder, no fake auth system */}
      <AnimatePresence>
        {loginOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setLoginOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 32, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ duration: 0.35 }}
              className="relative w-full max-w-md bg-forest-darker border border-champagne/30 p-10 md:p-12 text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setLoginOpen(false)}
                className="absolute top-4 right-4 text-ivory/50 hover:text-champagne transition-colors"
                aria-label="Close login"
              >
                <X size={20} strokeWidth={1.5} />
              </button>
              <p className="eyebrow eyebrow-center justify-center mb-6">Members</p>
              <h3 className="font-serif text-3xl text-ivory mb-4">Member Login</h3>
              <p className="text-sm text-ivory/60 leading-relaxed mb-8">
                Online member accounts &amp; reservations are coming soon. To book your stay today,
                please reach out to us directly — our team is available 24 hours.
              </p>
              <div className="flex flex-col gap-3">
                <a href={BUSINESS.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-lux w-full">
                  <MessageCircle size={16} /> Book on WhatsApp
                </a>
                <a href={`tel:${BUSINESS.phone}`} className="btn-outline-lux w-full">
                  <Phone size={16} /> Call {BUSINESS.phone}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}