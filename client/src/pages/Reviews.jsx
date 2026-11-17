import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import { ScrollReveal } from '../components/ScrollReveal'
import { Star, Quote, User, Phone, MessageCircle, MapPin, Clock } from 'lucide-react'

const reviews = [
  {
    name: 'Rahul Sharma',
    location: 'Pehowa, Haryana',
    rating: 5,
    text: 'Best venue in Pehowa for family celebrations. The food was amazing and the service is truly 24/7. Highly recommended!',
    date: '2 months ago',
  },
  {
    name: 'Neha Verma',
    location: 'Kurukshetra',
    rating: 5,
    text: 'Celebrated my birthday here and loved the ambiance. The cake was delicious and staff made it special.',
    date: '4 months ago',
  },
  {
    name: 'Aman Singh',
    location: 'Ambala',
    rating: 4,
    text: 'Clean rooms, great location near the toll plaza, and tasty food. Will definitely visit again.',
    date: '6 months ago',
  },
  {
    name: 'Sonia Mehta',
    location: 'Pehowa',
    rating: 5,
    text: 'Great place for kitty parties. Spacious, hygienic and the snacks were tasty. Loved it!',
    date: '8 months ago',
  },
  {
    name: 'Vikram Jain',
    location: 'Karnal',
    rating: 4,
    text: 'Excellent hospitality and premium taste. The executive suite was comfortable and well-kept.',
    date: '10 months ago',
  },
  {
    name: 'Priya Rani',
    location: 'Pehowa',
    rating: 5,
    text: 'Amazing food and very polite staff. We host all our family functions here now.',
    date: '1 year ago',
  },
]

export default function Reviews() {
  const avgRating = 4.3
  const total = 42

  return (
    <Layout>
      <section className="section relative overflow-hidden">
        <div className="max-w-7xl mx-auto mb-16">
          <ScrollReveal>
            <h2 className="section-title">Reviews</h2>
            <p className="text-creamDark text-lg max-w-2xl mx-auto">What our guests say about Golden Tree.</p>
          </ScrollReveal>
        </div>

        {/* Rating summary */}
        <div className="max-w-7xl mx-auto mb-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <ScrollReveal className="flex-1">
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-6xl md:text-7xl font-serif font-bold text-cream">{avgRating}</span>
              <span className="text-gold font-serif font-bold text-xl">/5</span>
            </div>
            <div className="flex items-center gap-2 text-gold mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} fill={i < 4 ? '#C5A059' : 'none'} stroke={i < 4 ? 'none' : '#C5A059'} strokeWidth={2} />
              ))}
              <span className="text-creamDark text-sm ml-2">({total} reviews)</span>
            </div>
            <p className="text-creamDark text-sm max-w-xs">
              Trusted by families and travelers for fine dining, comfortable stays and memorable events.
            </p>
          </ScrollReveal>

          <ScrollReveal className="flex-1 text-center md:text-right">
            <div className="bg-black/30 border border-white/10 rounded-2xl p-6 md:p-8 text-center md:text-left">
              <p className="text-goldDark font-serif font-bold text-xl mb-2">Visit Us</p>
              <p className="text-creamDark text-sm mb-4 max-w-xs mx-auto md:mx-0">
                Hisar to Chandigarh Road, near Thana Toll Tax, Gumthala Garhu, Pehowa, Haryana 136030
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Phone size={16} className="text-gold" />
                  <a href="tel:+917015000013" className="text-creamDark hover:text-gold transition-colors">+91 70150 00013</a>
                </div>
                <div className="flex items-center gap-2">
                  <MessageCircle size={16} className="text-green-500" />
                  <a href="https://wa.me/917015000013" target="_blank" rel="noopener noreferrer" className="text-creamDark hover:text-gold transition-colors">Book on WhatsApp</a>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-gold" />
                  <span className="text-creamDark">Open 24 hours daily</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Testimonial cards */}
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((r) => (
            <ScrollReveal key={r.name} variant="stagger" className="p-8 rounded-xl border border-white/10 bg-black/40 card-lift">
              <div className="flex items-center gap-2 mb-4 text-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill={i < r.rating ? '#C5A059' : 'none'} stroke={i < r.rating ? 'none' : '#C5A059'} strokeWidth={2} />
                ))}
              </div>
              <div className="relative">
                <Quote size={32} className="absolute -top-4 left-0 text-gold/30" />
                <p className="text-creamDark text-sm leading-relaxed italic mb-6">"{r.text}"</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold font-serif font-bold">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <p className="font-serif font-bold text-cream text-sm">{r.name}</p>
                  <p className="text-creamDark text-xs">{r.location} • {r.date}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="max-w-7xl mx-auto mt-16 text-center">
          <ScrollReveal>
            <Link to="/contact" className="btn-gold px-10 py-4 text-sm flex items-center justify-center gap-2 inline-block">
              Share Your Review <ArrowRight size={18} strokeWidth={2} />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  )
}
