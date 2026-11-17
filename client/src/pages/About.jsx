import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import { ScrollReveal } from '../components/ScrollReveal'
import { IMAGES } from '../config/images'
import { Clock, MapPin, Users, Star, Check, Phone, MessageCircle, ArrowRight } from 'lucide-react'

export default function About() {
  return (
    <Layout>
      <section className="section relative overflow-hidden">
        <div className="max-w-7xl mx-auto mb-16">
          <ScrollReveal>
            <h2 className="section-title">About Us</h2>
            <p className="text-creamDark text-lg max-w-2xl mx-auto">Golden Tree Restaurant & Hotel — Pehowa's trusted name for 3 years.</p>
          </ScrollReveal>
        </div>

        {/* Story */}
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center mb-20">
          <ScrollReveal className="order-2 lg:order-1">
            <div className="h-[500px] rounded-2xl overflow-hidden shadow-2xl border border-white/10 img-zoom">
              <img src={IMAGES.about} alt="Golden Tree Story" className="w-full h-full object-cover" loading="lazy" />
            </div>
          </ScrollReveal>
          <ScrollReveal className="lg:order-1">
            <h3 className="font-serif font-bold text-3xl text-cream mb-6">Running Successfully for 3 Years</h3>
            <p className="text-creamDark text-lg leading-relaxed mb-6">
              Golden Tree Restaurant & Hotel began with a simple mission: to bring fine dining and
              comfortable stays to Pehowa, Haryana. Located on the Hisar to Chandigarh Road near
              Thana Toll Tax, Gumthala Garhu, we've grown into a preferred destination for families,
              couples and event hosts.
            </p>
            <p className="text-creamDark text-lg leading-relaxed mb-8">
              With <span className="text-gold font-serif font-bold">premium taste</span>, warm
              hospitality and <span className="text-gold font-serif font-bold">24-hour service</span>,
              every guest feels at home.
            </p>
            <Link to="/contact" className="btn-gold flex items-center gap-2">
              Contact Us <ArrowRight size={18} strokeWidth={2} />
            </Link>
          </ScrollReveal>
        </div>

        {/* Values */}
        <div className="max-w-7xl mx-auto mb-20">
          <ScrollReveal>
            <h3 className="font-serif font-bold text-2xl text-cream mb-10 text-center">Our Values</h3>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: '24-Hour Service',
                  text: 'We are open 24 hours daily, Monday to Sunday, so you can dine or stay anytime.',
                  icon: <Clock size={24} strokeWidth={2} />,
                },
                {
                  title: 'Highway Location',
                  text: 'Conveniently located on the Hisar-Chandigarh Road, near Thana Toll Tax, Pehowa.',
                  icon: <MapPin size={24} strokeWidth={2} />,
                },
                {
                  title: 'Family-Friendly',
                  text: 'A welcoming venue for families, parties and celebrations of all sizes.',
                  icon: <Users size={24} strokeWidth={2} />,
                },
              ].map((v) => (
                <div key={v.title} className="p-8 rounded-xl border border-white/10 bg-black/40 card-lift text-center">
                  <div className="w-14 h-14 bg-gold/10 rounded-lg flex items-center justify-center text-gold mx-auto mb-6 group-hover:bg-gold group-hover:text-black transition-colors duration-300">
                    {v.icon}
                  </div>
                  <h4 className="font-serif font-bold text-xl text-cream mb-3">{v.title}</h4>
                  <p className="text-creamDark text-sm leading-relaxed">{v.text}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>

        {/* Why Choose Us */}
        <div className="max-w-7xl mx-auto bg-gold/5 rounded-2xl border border-gold/20 p-10 md:p-16 overflow-hidden">
          <ScrollReveal>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="font-serif font-bold text-3xl text-cream mb-6">Why Choose Golden Tree?</h3>
                <ul className="space-y-5">
                  {[
                    'Fine dining with premium taste & quality ingredients',
                    'Comfortable Deluxe, Family and Executive rooms',
                    'Venue for birthdays, family functions & corporate events',
                    'Open 24 hours a day, 7 days a week',
                    'WhatsApp booking & easy enquiries',
                    '4.3 ★ rating from 42 reviews',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-creamDark text-sm leading-relaxed">
                      <Check size={16} className="text-gold flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex justify-center">
                <div className="w-full max-w-xs">
                  <div className="h-64 rounded-xl overflow-hidden shadow-xl border border-white/10 img-zoom relative">
                    <img src={IMAGES.hero2} alt="Why Choose Us" className="w-full h-full object-cover" loading="lazy" />
                    <div className="absolute top-4 right-4 bg-black/80 backdrop-blur px-4 py-2 rounded-lg border border-white/10">
                      <div className="flex items-center gap-2 text-gold font-serif font-bold">
                        <Star size={14} fill="#C5A059" /> 4.3 ★
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  )
}
