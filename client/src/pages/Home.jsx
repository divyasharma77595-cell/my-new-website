import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import { ScrollReveal } from '../components/ScrollReveal'
import { IMAGES, BUSINESS } from '../config/images'
import {
  Play,
  Bed,
  Cake,
  Users,
  Clock,
  MapPin,
  Star,
  Phone,
  MessageCircle,
  ArrowRight,
  Instagram,
  Facebook,
} from 'lucide-react'

const heroSlides = [
  IMAGES.hero1,
  IMAGES.hero2,
  IMAGES.hero3,
]

const features = [
  {
    icon: <Bed size={48} strokeWidth={2} />,
    title: 'Stay',
    subtitle: 'Comfortable Rooms',
    text: 'Deluxe, Family and Executive rooms with AC, Wi-Fi, TV and 24-hour service.',
    image: IMAGES.deluxe,
  },
  {
    icon: <Cake size={48} strokeWidth={2} />,
    title: 'Celebrate',
    subtitle: 'Events & Parties',
    text: 'Birthdays, family functions, kitty parties and corporate events with premium catering.',
    image: IMAGES.events,
  },
  {
    icon: <Users size={48} strokeWidth={2} />,
    title: 'Eat',
    subtitle: 'Fine Dining Restaurant',
    text: 'Multi-cuisine vegetarian & non-vegetarian dishes with premium taste in a family-friendly setting.',
    image: IMAGES.mains,
  },
]

const counters = [
  { label: 'Years of Service', value: BUSINESS.years, suffix: '+' },
  { label: 'Happy Guests', value: '500+', suffix: '' },
  { label: 'Rooms', value: '30+', suffix: '' },
  { label: 'Dishes', value: '100+', suffix: '' },
]

const testimonials = [
  {
    name: 'Rahul Sharma',
    role: 'Family Function',
    rating: 5,
    text: 'Best venue in Pehowa for family celebrations. Food was amazing and service was 24/7.',
  },
  {
    name: 'Neha Verma',
    role: 'Birthday Party',
    rating: 5,
    text: 'Loved the ambiance and the cake. The staff made my birthday special. Highly recommended!',
  },
  {
    name: 'Aman Singh',
    role: 'Hotel Stay',
    rating: 4,
    text: 'Clean rooms, great location near the toll plaza, and delicious food. Will visit again.',
  },
]

export default function Home() {
  const navigate = useNavigate()
  const [activeSlide, setActiveSlide] = useState(0)
  const [counts, setCounts] = useState(counters.map(() => 0))
  const [isScrolled, setIsScrolled] = useState(false)
  const scrollRef = useRef(null)
  const navRef = useRef(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const animateCounts = () => {
      counters.forEach((_, i) => {
        let current = 0
        const target = parseInt(counters[i].value.replace(/\D/g, ''), 10) || 1
        const timer = setInterval(() => {
          current += Math.ceil(target / 40)
          if (current >= target) {
            current = target
            clearInterval(timer)
          }
          setCounts((prev) => {
            const next = [...prev]
            next[i] = current
            return next
          })
        }, 30)
      })
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) animateCounts()
        observer.disconnect()
      },
      { threshold: 0.2 },
    )
    if (scrollRef.current) observer.observe(scrollRef.current)
  }, [])

  return (
    <Layout>
      <div className="relative overflow-hidden">
        {/* Hero */}
        <section className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <motion.div
              className="absolute inset-0 bg-black/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            />
            {heroSlides.map((src, i) => (
              <motion.div
                key={i}
                className="absolute inset-0 w-full h-full"
                initial={{ scale: 1.1, opacity: 0 }}
                animate={{
                  scale: activeSlide === i ? 1 : 1.1,
                  opacity: activeSlide === i ? 1 : 0,
                }}
                transition={{ duration: 1, ease: 'easeOut' }}
                style={{ backgroundImage: `url(${src})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/60" />
              </motion.div>
            ))}
            {/* Parallax decorative elements */}
            <div className="absolute top-1/4 left-10 w-[300px] h-[300px] rounded-full bg-gold/10 blur-[100px] animate-pulse" />
            <div className="absolute bottom-1/4 right-10 w-[400px] h-[400px] rounded-full bg-gold/10 blur-[100px] animate-pulse" style={{ animationDelay: '2s' }} />
          </div>

          <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 bg-gold/10 text-gold font-serif font-bold text-sm tracking-widest rounded-sm mb-6 border border-gold/30">
                Open 24 Hours • Pehowa, Haryana
              </span>
              <h1 className="font-serif font-bold text-6xl md:text-8xl text-cream leading-tight mb-6">
                Golden Tree <br />
                <span className="text-gold">Restaurant & Hotel</span>
              </h1>
              <p className="font-serif text-2xl md:text-3xl text-cream/90 mb-10 max-w-2xl mx-auto font-medium">
                {BUSINESS.tagline} — Fine dining, comfortable stay and unforgettable celebrations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a
                  href={BUSINESS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold flex items-center gap-2"
                >
                  <MessageCircle size={20} strokeWidth={2} /> Book on WhatsApp
                </a>
                <a
                  href={`tel:${BUSINESS.phone}`}
                  className="btn-gold-outline flex items-center gap-2"
                >
                  <Phone size={20} strokeWidth={2} /> Call Now
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="mt-16 flex items-center justify-center gap-6 text-goldDark font-serif text-sm tracking-widest animate-pulse"
            >
              <span className="flex items-center gap-1">
                <Star size={14} fill="#C5A059" /> {BUSINESS.rating}
              </span>
              <span>•</span>
              <span>{BUSINESS.years} Years of Excellence</span>
              <span>•</span>
              <span>{BUSINESS.reviews} Reviews</span>
            </motion.div>
          </div>

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowRight size={24} strokeWidth={2.5} className="text-gold" />
            </motion.div>
          </div>
        </section>

        {/* About Preview */}
        <section id="about" className="section bg-black relative overflow-hidden">
          <div className="absolute inset-0 bg-gold/5" />
          <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal className="order-2 lg:order-1">
              <h2 className="section-title">Our Story</h2>
              <p className="text-creamDark text-lg md:text-xl leading-relaxed mb-8 max-w-lg">
                Running successfully for <span className="text-gold font-serif font-bold">3 years</span>,
                Golden Tree Restaurant & Hotel has become Pehowa's most trusted fine dining and
                party venue. Located on the Hisar to Chandigarh Road near Thana Toll Tax, we serve
                premium taste with warm, 24-hour hospitality.
              </p>
              <div className="flex gap-4">
                <Link
                  to="/about"
                  className="btn-gold-outline flex items-center gap-2"
                >
                  Learn More <ArrowRight size={18} strokeWidth={2} />
                </Link>
                <a href={BUSINESS.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-gold flex items-center gap-2">
                  <MessageCircle size={18} strokeWidth={2} /> Book Now
                </a>
              </div>
            </ScrollReveal>
            <ScrollReveal variant="stagger" className="relative">
              <div className="relative h-[500px] w-full rounded-xl overflow-hidden shadow-2xl border border-white/10 img-zoom">
                <img src={IMAGES.about} alt="About Golden Tree" className="w-full h-full object-cover" loading="lazy" />
                <div className="absolute bottom-6 left-6 bg-black/80 backdrop-blur px-6 py-4 rounded-lg border border-white/10">
                  <h3 className="font-serif font-bold text-xl text-cream">Premium Taste</h3>
                  <p className="text-creamDark text-sm">3 Years of Excellence</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Three Features */}
        <section id="features" className="section bg-black">
          <div className="max-w-7xl mx-auto text-center mb-16">
            <ScrollReveal>
              <h2 className="section-title">Eat • Stay • Celebrate</h2>
              <p className="text-creamDark text-lg max-w-2xl mx-auto">Everything you need under one roof — from fine dining to comfortable stays and grand celebrations.</p>
            </ScrollReveal>
          </div>
          <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
            {features.map((f, i) => (
              <ScrollReveal key={f.title} className="group relative p-8 rounded-xl border border-white/10 bg-black/40 hover:border-gold/50 transition-colors duration-300">
                <div className="w-14 h-14 bg-gold/10 rounded-lg flex items-center justify-center text-gold mb-6 group-hover:bg-gold group-hover:text-cream transition-colors duration-300">
                  {f.icon}
                </div>
                <h3 className="font-serif font-bold text-2xl text-cream mb-3">{f.title}</h3>
                <h4 className="text-goldDark font-serif font-semibold text-lg mb-4">{f.subtitle}</h4>
                <p className="text-creamDark text-sm leading-relaxed mb-6">{f.text}</p>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                  <button onClick={() => navigate(f.title === 'Stay' ? '/rooms' : f.title === 'Eat' ? '/restaurant' : '/events')} className="btn-gold px-6 py-3 text-sm">
                    Explore <ArrowRight size={16} strokeWidth={2} />
                  </button>
                </div>
                <img src={f.image} alt={f.title} className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-10 transition-opacity duration-700" loading="lazy" />
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Counters */}
        <section id="counters" className="section bg-gold/5 relative overflow-hidden">
          <div className="absolute inset-0 bg-gold/10" />
          <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-2 md:grid-cols-4 gap-8">
            {counters.map((c, i) => (
              <ScrollReveal key={c.label} className="p-6 bg-black/30 rounded-xl border border-white/10 text-center">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <span className="text-4xl md:text-5xl font-serif font-bold text-cream">{counts[i]}</span>
                  <span className="text-goldDark font-serif font-semibold text-lg">{c.suffix}</span>
                </div>
                <p className="text-creamDark text-sm font-medium uppercase tracking-wider">{c.label}</p>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Featured Rooms Preview */}
        <section id="rooms-preview" className="section bg-black">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-end gap-8 mb-12">
            <ScrollReveal>
              <h2 className="section-title">Featured Rooms</h2>
            </ScrollReveal>
            <ScrollReveal className="text-right">
              <Link to="/rooms" className="btn-gold-outline flex items-center gap-2 text-sm">
                View All Rooms <ArrowRight size={16} strokeWidth={2} />
              </Link>
            </ScrollReveal>
          </div>
          <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
            {[
              { name: 'Deluxe Room', price: '₹2,500', image: IMAGES.deluxe, beds: '1 King Bed', guests: '2 Guests' },
              { name: 'Family Room', price: '₹3,500', image: IMAGES.family, beds: '2 Queen Beds', guests: '4 Guests' },
              { name: 'Executive Suite', price: '₹5,000', image: IMAGES.executive, beds: '1 King Bed', guests: '2 Guests' },
            ].map((room, i) => (
              <ScrollReveal key={room.name} className="group card-lift relative p-6 rounded-xl border border-white/10 bg-black/40 hover:border-gold/40 transition-all duration-300 overflow-hidden">
                <div className="h-48 rounded-lg overflow-hidden mb-6 img-zoom">
                  <img src={room.image} alt={room.name} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <h3 className="font-serif font-bold text-xl text-cream mb-1">{room.name}</h3>
                <p className="text-creamDark text-sm mb-4">{room.beds} • {room.guests}</p>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="font-serif font-bold text-2xl text-cream">{room.price}</span>
                  <span className="text-creamDark text-xs">/night</span>
                </div>
                <Link to={`/rooms#${room.name.toLowerCase().replace(' ', '-')}`} className="btn-gold-outline w-full text-sm py-3 text-center">
                  Book on WhatsApp
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Location Preview */}
        <section id="location-preview" className="section bg-black relative overflow-hidden">
          <div className="absolute inset-0 bg-gold/5" />
          <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal className="order-2 lg:order-1">
              <div className="h-[400px] rounded-xl overflow-hidden shadow-2xl border border-white/10 img-zoom">
                <img src={IMAGES.map} alt="Location Map" className="w-full h-full object-cover" loading="lazy" />
              </div>
            </ScrollReveal>
            <ScrollReveal className="lg:order-1">
              <h2 className="section-title">Visit Us</h2>
              <p className="text-creamDark text-lg md:text-xl leading-relaxed mb-8 max-w-lg">
                Find us on the Hisar to Chandigarh Road, near Thana Toll Tax, Gumthala Garhu,
                Pehowa, Haryana 136030. Open 24 hours daily.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-cream font-medium">Address</p>
                    <p className="text-creamDark text-sm">{BUSINESS.address}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-gold flex-shrink-0" />
                  <div>
                    <p className="text-cream font-medium">Phone / WhatsApp</p>
                    <a href={`tel:${BUSINESS.phone}`} className="text-gold font-medium hover:underline">{BUSINESS.phone}</a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock size={18} className="text-gold flex-shrink-0" />
                  <div>
                    <p className="text-cream font-medium">Hours</p>
                    <p className="text-creamDark text-sm">{BUSINESS.hours}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Final CTA */}
        <section className="section bg-gold relative overflow-hidden">
          <div className="absolute inset-0 bg-gold/20" />
          <div className="max-w-4xl mx-auto relative z-10 text-center px-6 py-20 rounded-2xl bg-black/90 border border-gold/30 shadow-2xl">
            <h2 className="font-serif font-bold text-4xl md:text-5xl text-cream mb-6">Ready to Visit Us?</h2>
            <p className="text-creamDark text-lg mb-10 max-w-xl mx-auto">Book your table, room or event on WhatsApp. We're open 24 hours a day, 7 days a week.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={BUSINESS.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-gold flex items-center gap-2 px-10 py-4">
                <MessageCircle size={20} strokeWidth={2} /> Book on WhatsApp
              </a>
              <a href={`tel:${BUSINESS.phone}`} className="btn-gold-outline px-10 py-4">Call Now</a>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  )
}
