import { motion } from 'framer-motion'
import Layout from '../components/Layout'
import { ScrollReveal } from '../components/ScrollReveal'
import { IMAGES, BUSINESS } from '../config/images'
import { Bed, Wifi, Tv, ParkingCircle, ShieldCheck, Clock, Phone, MessageCircle, ArrowRight, MapPin } from 'lucide-react'

const rooms = [
  {
    id: 'deluxe',
    name: 'Deluxe Room',
    price: '₹2,500',
    image: IMAGES.deluxe,
    description: 'Perfect for couples and solo travelers. Elegant interiors with all modern comforts.',
    capacity: '2 Guests',
    beds: '1 King Bed',
    size: '250 sq.ft',
    amenities: ['AC', 'Wi-Fi', 'TV', 'Parking', '24-Hour Service'],
  },
  {
    id: 'family',
    name: 'Family Room',
    price: '₹3,500',
    image: IMAGES.family,
    description: 'Spacious room ideal for families traveling together. Comfortable and well-appointed.',
    capacity: '4 Guests',
    beds: '2 Queen Beds',
    size: '350 sq.ft',
    amenities: ['AC', 'Wi-Fi', 'TV', 'Parking', '24-Hour Service'],
  },
  {
    id: 'executive',
    name: 'Executive Suite',
    price: '₹5,000',
    image: IMAGES.executive,
    description: 'Luxury suite with premium furnishings, separate sitting area and priority service.',
    capacity: '2 Guests',
    beds: '1 King Bed',
    size: '450 sq.ft',
    amenities: ['AC', 'Wi-Fi', 'TV', 'Parking', '24-Hour Service', 'Mini Bar'],
  },
]

const amenityIcons = {
  AC: <Bed size={16} strokeWidth={2} />,
  'Wi-Fi': <Wifi size={16} strokeWidth={2} />,
  TV: <Tv size={16} strokeWidth={2} />,
  Parking: <ParkingCircle size={16} strokeWidth={2} />,
  '24-Hour Service': <Clock size={16} strokeWidth={2} />,
  'Mini Bar': <ShieldCheck size={16} strokeWidth={2} />,
}

export default function Rooms() {
  return (
    <Layout>
      <section className="section relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="max-w-7xl mx-auto relative z-10 text-center mb-16">
          <ScrollReveal>
            <h2 className="section-title">Rooms & Stay</h2>
            <p className="text-creamDark text-lg max-w-2xl mx-auto">Comfortable, well-appointed rooms for every need. Book your stay on WhatsApp.</p>
          </ScrollReveal>
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">
          {rooms.map((room) => (
            <ScrollReveal key={room.id} className="group relative p-6 rounded-xl border border-white/10 bg-black/40 card-lift hover:border-gold/50">
              <div className="h-64 rounded-xl overflow-hidden mb-6 img-zoom shadow-lg">
                <img src={room.image} alt={room.name} className="w-full h-full object-cover" loading="lazy" />
                <span className="absolute top-4 left-4 bg-black/80 backdrop-blur-sm text-gold font-serif font-bold text-sm px-3 py-1 rounded border border-white/10">
                  {room.name}
                </span>
              </div>
              <div className="flex items-baseline justify-between mb-4">
                <div>
                  <span className="font-serif font-bold text-3xl text-cream">{room.price}</span>
                  <span className="text-creamDark text-xs ml-2">/night</span>
                </div>
                <span className="text-goldDark font-sans font-semibold text-xs uppercase tracking-wider px-2 py-1 border border-gold/30 rounded">
                  Placeholder
                </span>
              </div>
              <p className="text-creamDark text-sm leading-relaxed mb-5 line-clamp-2">{room.description}</p>
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-creamDark text-xs">
                  <MapPin size={14} className="text-gold flex-shrink-0" />
                  <span>{room.capacity} • {room.beds}</span>
                </div>
                <div className="flex items-center gap-2 text-creamDark text-xs">
                  <span className="flex-shrink-0">{room.size}</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mb-6">
                {room.amenities.map((a) => (
                  <span key={a} className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/10 rounded-sm text-creamDark text-xs">
                    {amenityIcons[a]} {a}
                  </span>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <a href={BUSINESS.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-gold text-center py-3 text-sm flex items-center justify-center gap-2">
                  <MessageCircle size={16} strokeWidth={2} /> Book on WhatsApp
                </a>
                <a href={`tel:${BUSINESS.phone}`} className="btn-gold-outline text-center py-3 text-sm flex items-center justify-center gap-2">
                  <Phone size={16} strokeWidth={2} /> Call
                </a>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="max-w-7xl mx-auto mt-20 bg-black/30 border border-white/10 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-serif font-bold text-2xl text-cream mb-2">Need Help Booking?</h3>
            <p className="text-creamDark text-sm">We're open 24 hours. Message us on WhatsApp or call directly.</p>
          </div>
          <div className="flex gap-3">
            <a href={BUSINESS.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-gold flex items-center gap-2 px-8 py-4 text-sm">
              <MessageCircle size={20} strokeWidth={2} /> WhatsApp Booking
            </a>
            <a href={`tel:${BUSINESS.phone}`} className="btn-gold-outline px-8 py-4 text-sm flex items-center justify-center gap-2">
              <Phone size={20} strokeWidth={2} /> {BUSINESS.phone}
            </a>
          </div>
        </div>
      </section>
    </Layout>
  )
}
