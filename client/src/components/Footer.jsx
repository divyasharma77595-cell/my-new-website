import { Link } from 'react-router-dom'
import { MapPin, Phone, Clock, Instagram, Facebook, MessageCircle, ArrowUpRight } from 'lucide-react'
import { BUSINESS } from '../config/images'

const exploreLinks = [
  { to: '/#welcome', label: 'Welcome' },
  { to: '/#suites', label: 'Rooms & Suites' },
  { to: '/#experiences', label: 'Experiences' },
  { to: '/#gallery', label: 'Gallery' },
  { to: '/#offers', label: 'Special Offers' },
  { to: '/#contact', label: 'Contact' },
]

const pageLinks = [
  { to: '/about', label: 'About Golden Tree' },
  { to: '/restaurant', label: 'Our Restaurant' },
  { to: '/events', label: 'Events & Celebrations' },
  { to: '/rooms', label: 'Rooms & Stay' },
  { to: '/reviews', label: 'Guest Reviews' },
  { to: '/contact', label: 'Enquire' },
]

export default function Footer() {
  return (
    <footer className="bg-forest-darker border-t border-champagne/15 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[240px] bg-champagne/[0.04] blur-[100px] pointer-events-none" />

      <div className="container-lux relative">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] gap-12 lg:gap-10 py-16 md:py-20">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex flex-col leading-none mb-6">
              <span className="font-serif text-3xl tracking-[0.18em] text-cream uppercase">
                Golden Tree
              </span>
              <span className="mt-2 text-[9px] tracking-luxe uppercase text-champagne/80 font-sans">
                Luxury Hotel &amp; Resort
              </span>
            </Link>
            <p className="text-cream/45 text-sm leading-[1.9] mb-7 max-w-xs">
              A sanctuary of timeless luxury — refined suites, exceptional dining and
              heartfelt hospitality in serene surroundings.
            </p>
            <div className="flex gap-3">
              {[
                { href: BUSINESS.instagram, icon: <Instagram size={17} strokeWidth={1.5} />, label: 'Instagram' },
                { href: BUSINESS.facebook, icon: <Facebook size={17} strokeWidth={1.5} />, label: 'Facebook' },
                { href: BUSINESS.whatsapp, icon: <MessageCircle size={17} strokeWidth={1.5} />, label: 'WhatsApp' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 flex items-center justify-center border border-champagne/25 text-champagne/80 hover:bg-champagne hover:text-forest-darker hover:border-champagne transition-all duration-300"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-[10px] tracking-luxe uppercase text-champagne font-sans font-semibold mb-6">
              Explore
            </h4>
            <ul className="space-y-3.5">
              {exploreLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.to}
                    className="group inline-flex items-center gap-2 text-sm text-cream/50 hover:text-champagne transition-colors duration-300"
                  >
                    {l.label}
                    <ArrowUpRight
                      size={12}
                      className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* More */}
          <div>
            <h4 className="text-[10px] tracking-luxe uppercase text-champagne font-sans font-semibold mb-6">
              Discover
            </h4>
            <ul className="space-y-3.5">
              {pageLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="group inline-flex items-center gap-2 text-sm text-cream/50 hover:text-champagne transition-colors duration-300"
                  >
                    {l.label}
                    <ArrowUpRight
                      size={12}
                      className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[10px] tracking-luxe uppercase text-champagne font-sans font-semibold mb-6">
              Get in Touch
            </h4>
            <ul className="space-y-5 text-sm text-cream/50">
              <li className="flex items-start gap-3 leading-relaxed">
                <MapPin size={16} strokeWidth={1.5} className="text-champagne/70 mt-0.5 shrink-0" />
                <span>{BUSINESS.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} strokeWidth={1.5} className="text-champagne/70 shrink-0" />
                <a href={`tel:${BUSINESS.phone}`} className="hover:text-champagne transition-colors">
                  {BUSINESS.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={16} strokeWidth={1.5} className="text-champagne/70 shrink-0" />
                <span>{BUSINESS.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/8 py-7 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-cream/30 tracking-wide text-center md:text-left">
            © {new Date().getFullYear()} Golden Tree Luxury Hotel &amp; Resort. All rights reserved.
          </p>
          <p className="text-[9px] tracking-luxe uppercase text-champagne/40 font-sans">
            Experience Luxury • Embrace Nature
          </p>
        </div>
      </div>
    </footer>
  )
}