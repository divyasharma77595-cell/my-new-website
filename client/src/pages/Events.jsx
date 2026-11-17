import { motion } from 'framer-motion'
import Layout from '../components/Layout'
import { ScrollReveal } from '../components/ScrollReveal'
import { IMAGES } from '../config/images'
import {
  Cake,
  Users,
  Martini,
  Briefcase,
  Phone,
  MessageCircle,
  ArrowRight,
  MapPin,
  Clock,
} from 'lucide-react'

const events = [
  {
    id: 'birthday',
    title: 'Birthday Parties',
    icon: <Cake size={40} strokeWidth={2} />,
    image: IMAGES.events,
    text: 'Celebrate birthdays with a specially decorated venue, custom cakes and a curated menu for kids and adults.',
    highlight: 'Custom cake & décor',
  },
  {
    id: 'family',
    title: 'Family Functions',
    icon: <Users size={40} strokeWidth={2} />,
    image: IMAGES.family,
    text: 'From anniversaries to reunions, our family-friendly space and 24-hour service make every function memorable.',
    highlight: 'Family dining & halls',
  },
  {
    id: 'kitty',
    title: 'Kitty Parties',
    icon: <Martini size={40} strokeWidth={2} />,
    image: IMAGES.mains,
    text: 'Exclusive kitty party packages with tasty snacks, beverages and a vibrant ambiance for your group.',
    highlight: 'Snack packages',
  },
  {
    id: 'corporate',
    title: 'Corporate Events',
    icon: <Briefcase size={40} strokeWidth={2} />,
    image: IMAGES.hero1,
    text: 'Host meetings, workshops and corporate dinners with professional setup and premium catering.',
    highlight: 'Professional setup',
  },
]

export default function Events() {
  return (
    <Layout>
      <section className="section relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <ScrollReveal>
            <h2 className="section-title">Events & Parties</h2>
            <p className="text-creamDark text-lg max-w-2xl mx-auto">Birthdays, family functions, kitty parties and corporate events — we host it all.</p>
          </ScrollReveal>
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {events.map((e) => (
            <ScrollReveal key={e.id} className="group relative p-8 rounded-xl border border-white/10 bg-black/40 card-lift overflow-hidden">
              <div className="absolute inset-0 opacity-20 group-hover:opacity-10 transition-opacity duration-700">
                <img src={e.image} alt={e.title} className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center text-gold mb-6 group-hover:bg-gold group-hover:text-black transition-colors duration-300">
                  {e.icon}
                </div>
                <h3 className="font-serif font-bold text-xl text-cream mb-2">{e.title}</h3>
                <p className="text-creamDark text-sm leading-relaxed mb-6">{e.text}</p>
                <div className="flex items-center gap-2 text-gold font-sans font-semibold text-xs mb-6">
                  {e.highlight}
                </div>
                <button className="w-full btn-gold-outline text-sm py-3 flex items-center justify-center gap-2 group-hover:bg-gold group-hover:text-black transition-colors">
                  Enquire Now <ArrowRight size={16} strokeWidth={2} />
                </button>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="max-w-7xl mx-auto mt-20 bg-black/30 border border-white/10 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="font-serif font-bold text-2xl text-cream mb-2">Plan Your Event</h3>
            <p className="text-creamDark text-sm">Tell us your date, guest count and requirements. We'll get back to you quickly.</p>
          </div>
          <div className="flex gap-3 justify-center md:justify-end">
            <a href="https://wa.me/917015000013" target="_blank" rel="noopener noreferrer" className="btn-gold flex items-center gap-2 px-8 py-4 text-sm">
              <MessageCircle size={20} strokeWidth={2} /> WhatsApp Enquiry
            </a>
            <a href={`tel:+917015000013`} className="btn-gold-outline px-8 py-4 text-sm flex items-center gap-2">
              <Phone size={20} strokeWidth={2} /> Call
            </a>
          </div>
        </div>
      </section>
    </Layout>
  )
}
