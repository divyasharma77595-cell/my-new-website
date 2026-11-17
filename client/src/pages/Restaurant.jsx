import { useState } from 'react'
import { motion } from 'framer-motion'
import Layout from '../components/Layout'
import { ScrollReveal } from '../components/ScrollReveal'
import { IMAGES, BUSINESS } from '../config/images'
import {
  Flame,
  Utensils,
  Wheat,
  Table,
  IceCream,
  Coffee,
  Dot,
  ArrowRight,
  Phone,
  MessageCircle,
} from 'lucide-react'

const categories = [
  { key: 'starters', label: 'Starters', image: IMAGES.starters, icon: <Flame size={20} strokeWidth={2} /> },
  { key: 'maincourse', label: 'Main Course', image: IMAGES.mains, icon: <Utensils size={20} strokeWidth={2} /> },
  { key: 'breads', label: 'Breads', image: IMAGES.breads, icon: <Wheat size={20} strokeWidth={2} /> },
  { key: 'rice', label: 'Rice', image: IMAGES.rice, icon: <Table size={20} strokeWidth={2} /> },
  { key: 'desserts', label: 'Desserts', image: IMAGES.desserts, icon: <IceCream size={20} strokeWidth={2} /> },
  { key: 'beverages', label: 'Beverages', image: IMAGES.beverages, icon: <Coffee size={20} strokeWidth={2} /> },
]

const menuData = {
  starters: [
    { name: 'Paneer Tikka', price: '₹250', veg: true, desc: 'Grilled cottage cheese with spices.' },
    { name: 'Hara Bhara Kebab', price: '₹220', veg: true, desc: 'Spinach and potato cutlets.' },
    { name: 'Chicken Tikka', price: '₹320', veg: false, desc: 'Tandoori chicken pieces.' },
    { name: 'Veg Spring Rolls', price: '₹200', veg: true, desc: 'Crispy rolls with veggies.' },
  ],
  maincourse: [
    { name: 'Dal Makhani', price: '₹220', veg: true, desc: 'Slow-cooked black lentils.' },
    { name: 'Paneer Butter Masala', price: '₹280', veg: true, desc: 'Cottage cheese in rich gravy.' },
    { name: 'Butter Chicken', price: '₹340', veg: false, desc: 'Tandoori chicken in butter gravy.' },
    { name: 'Mutton Curry', price: '₹400', veg: false, desc: 'Traditional mutton curry.' },
  ],
  breads: [
    { name: 'Butter Naan', price: '₹40', veg: true, desc: 'Soft leavened bread with butter.' },
    { name: 'Garlic Naan', price: '₹50', veg: true, desc: 'Naan topped with garlic.' },
    { name: 'Tandoori Roti', price: '₹30', veg: true, desc: 'Whole wheat bread.' },
  ],
  rice: [
    { name: 'Veg Biryani', price: '₹240', veg: true, desc: 'Fragrant rice with vegetables.' },
    { name: 'Chicken Biryani', price: '₹300', veg: false, desc: 'Basmati rice with chicken.' },
    { name: 'Jeera Rice', price: '₹140', veg: true, desc: 'Cumin flavored rice.' },
  ],
  desserts: [
    { name: 'Gulab Jamun', price: '₹100', veg: true, desc: 'Sweet milk dumplings in syrup.' },
    { name: 'Rasmalai', price: '₹120', veg: true, desc: 'Soft cheese in sweet milk.' },
    { name: 'Ice Cream', price: '₹80', veg: true, desc: 'Choice of flavors.' },
  ],
  beverages: [
    { name: 'Masala Chai', price: '₹30', veg: true, desc: 'Spiced Indian tea.' },
    { name: 'Cold Coffee', price: '₹90', veg: true, desc: 'Chilled coffee beverage.' },
    { name: 'Fresh Lime Soda', price: '₹60', veg: true, desc: 'Refreshing lemon soda.' },
  ],
}

export default function Restaurant() {
  const [active, setActive] = useState('starters')
  const items = menuData[active]

  return (
    <Layout>
      <section className="section relative overflow-hidden">
        <div className="max-w-7xl mx-auto mb-16">
          <ScrollReveal>
            <h2 className="section-title">Restaurant & Menu</h2>
            <p className="text-creamDark text-lg max-w-2xl mx-auto">Fine dining with premium taste. Multi-cuisine vegetarian and non-vegetarian dishes.</p>
          </ScrollReveal>
        </div>

        {/* Category tabs */}
        <div className="max-w-7xl mx-auto mb-12">
          <ScrollReveal>
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setActive(cat.key)}
                  className={`px-6 py-3 rounded-sm text-sm font-sans font-medium transition-all duration-300 ${
                    active === cat.key
                      ? 'bg-gold text-black shadow-[0_0_20px_rgba(197,160,89,0.35)]'
                      : 'bg-white/5 text-creamDark border border-white/10 hover:bg-white/10 hover:text-cream'
                  }`}
                >
                  {cat.icon} {cat.label}
                </button>
              ))}
            </div>
          </ScrollReveal>
        </div>

        {/* Menu grid */}
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-8">
          {items.map((item) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: items.indexOf(item) * 0.05, duration: 0.4 }}
              whileHover={{ y: -5 }}
              className="p-6 rounded-xl border border-white/10 bg-black/40 card-lift group"
            >
              <div className="h-48 rounded-lg overflow-hidden mb-5 img-zoom relative">
                <img src={categories.find((c) => c.key === active)?.image} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
                {item.veg && (
                  <div className="absolute top-3 right-3 w-3 h-3 bg-green-500 rounded-full border-2 border-black" />
                )}
              </div>
              <div className="flex items-baseline justify-between mb-2">
                <h3 className="font-serif font-bold text-xl text-cream">{item.name}</h3>
                <span className="font-serif font-bold text-lg text-gold">{item.price}</span>
              </div>
              <p className="text-creamDark text-sm leading-relaxed mb-4">{item.desc}</p>
              <a href="https://wa.me/917015000013" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-gold font-sans font-medium text-xs hover:underline">
                Order on WhatsApp <ArrowRight size={14} strokeWidth={2} />
              </a>
            </motion.div>
          ))}
        </div>

        <div className="max-w-7xl mx-auto mt-16 flex items-center justify-between gap-4">
          <ScrollReveal>
            <p className="text-creamDark text-sm">
              <span className="w-2 h-2 bg-green-500 rounded-full inline-block mr-2" /> Vegetarian
            </p>
          </ScrollReveal>
          <div className="flex gap-3">
            <a href={BUSINESS.whatsapp ? 'https://wa.me/917015000013' : '#'} target="_blank" rel="noopener noreferrer" className="btn-gold px-8 py-3 text-sm flex items-center gap-2">
              <MessageCircle size={18} strokeWidth={2} /> Order Now
            </a>
            <a href={`tel:+917015000013`} className="btn-gold-outline px-8 py-3 text-sm flex items-center gap-2">
              <Phone size={18} strokeWidth={2} /> Call
            </a>
          </div>
        </div>
      </section>
    </Layout>
  )
}
