import { Link } from 'react-router-dom'
import { MapPin, Phone, Clock, Instagram, Facebook, MessageCircle, Globe } from 'lucide-react'
import { BUSINESS } from '../config/images'

const footerLinks = [
  { to: '/', label: 'Home' },
  { to: '/rooms', label: 'Rooms / Stay' },
  { to: '/restaurant', label: 'Restaurant & Menu' },
  { to: '/events', label: 'Events & Parties' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About Us' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/contact', label: 'Contact' },
]

const socials = [
  { name: 'Instagram', href: BUSINESS.instagram, icon: <Instagram size={20} strokeWidth={2} /> },
  { name: 'Facebook', href: BUSINESS.facebook, icon: <Facebook size={20} strokeWidth={2} /> },
  { name: 'WhatsApp', href: BUSINESS.whatsapp, icon: <MessageCircle size={20} strokeWidth={2} /> },
]

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-9 h-9 bg-gold flex items-center justify-center rounded-sm">
                <span className="text-black font-serif font-bold text-xl tracking-tighter">G</span>
              </div>
              <span className="font-serif font-bold text-xl md:text-2xl text-cream tracking-tight">
                Golden Tree
              </span>
            </div>
            <p className="text-creamDark text-sm md:text-base leading-relaxed mb-6 max-w-xs">
              Fine dining, family and party venue on the Hisar-Chandigarh Road, Pehowa.
              Open 24 hours daily. Premium taste, warm hospitality.
            </p>
            <div className="flex gap-4">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-sm bg-white/5 flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-colors"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-serif font-bold text-cream text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {footerLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-creamDark text-sm hover:text-gold transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif font-bold text-cream text-lg mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-creamDark text-sm leading-relaxed">
                <MapPin size={18} className="text-gold mt-0.5 flex-shrink-0" />
                <span>{BUSINESS.address}</span>
              </li>
              <li className="flex items-center gap-3 text-creamDark text-sm">
                <Phone size={18} className="text-gold flex-shrink-0" />
                <a
                  href={`tel:${BUSINESS.phone}`}
                  className="hover:text-gold transition-colors font-medium"
                >
                  {BUSINESS.phone}
                </a>
              </li>
              <li className="flex items-center gap-3 text-creamDark text-sm">
                <Clock size={18} className="text-gold flex-shrink-0" />
                <span>{BUSINESS.hours}</span>
              </li>
              <li className="flex items-center gap-3 text-creamDark text-sm">
                <Globe size={18} className="text-gold flex-shrink-0" />
                <span className="font-medium">Rating: {BUSINESS.rating} ★ ({BUSINESS.reviews} reviews)</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif font-bold text-cream text-lg mb-6">Follow Us</h3>
            <div className="space-y-3">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-creamDark text-sm hover:text-gold transition-colors"
                >
                  {s.icon}
                  <span>{s.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-creamDark text-sm">
            © {new Date().getFullYear()} Golden Tree Restaurant & Hotel, Pehowa. All rights reserved.
          </p>
          <p className="text-creamDark text-xs tracking-widest uppercase">
            Eat • Stay • Celebrate
          </p>
        </div>
      </div>
    </footer>
  )
}
