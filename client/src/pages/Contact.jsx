import { useState } from 'react'
import { motion } from 'framer-motion'
import Layout from '../components/Layout'
import { ScrollReveal } from '../components/ScrollReveal'
import { BUSINESS } from '../config/images'
import {
  User,
  Phone,
  Mail,
  Calendar,
  Users as UsersIcon,
  MessageSquare,
  MapPin,
  Clock,
  Instagram,
  Facebook,
  MessageCircle,
  Send,
  ArrowRight,
} from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    guests: '',
    message: '',
  })
  const [status, setStatus] = useState(null) // 'idle' | 'loading' | 'success' | 'error'
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setError('')
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Failed to send enquiry')
      setStatus('success')
      setFormData({ name: '', phone: '', email: '', date: '', guests: '', message: '' })
    } catch (err) {
      setStatus('error')
      setError(err.message || 'Something went wrong. Please try again.')
    }
  }

  return (
    <Layout>
      <section className="section relative overflow-hidden">
        <div className="max-w-7xl mx-auto mb-16">
          <ScrollReveal>
            <h2 className="section-title">Contact Us</h2>
            <p className="text-creamDark text-lg max-w-2xl mx-auto">Enquire or book your table, room or event. We're open 24 hours daily.</p>
          </ScrollReveal>
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12">
          {/* Contact form */}
          <ScrollReveal className="lg:col-span-1">
            <div className="bg-black/30 border border-white/10 rounded-2xl p-6 md:p-10 shadow-xl">
              <form onSubmit={handleSubmit} className="space-y-5">
                {status === 'error' && (
                  <div className="p-4 rounded-sm bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                    {error}
                  </div>
                )}
                {status === 'success' && (
                  <div className="p-4 rounded-sm bg-green-500/10 border border-green-500/20 text-green-400 text-sm text-center">
                    Thank you! Your enquiry has been sent. We'll contact you shortly on WhatsApp.
                  </div>
                )}
                <div className="space-y-2">
                  <label className="text-creamDark text-xs font-medium uppercase tracking-wider">Full Name</label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-sm bg-white/5 border border-white/10 text-cream placeholder-creamDark/60 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-creamDark text-xs font-medium uppercase tracking-wider">Phone / WhatsApp</label>
                  <input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 rounded-sm bg-white/5 border border-white/10 text-cream placeholder-creamDark/60 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-creamDark text-xs font-medium uppercase tracking-wider">Email</label>
                  <input
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    type="email"
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-sm bg-white/5 border border-white/10 text-cream placeholder-creamDark/60 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-creamDark text-xs font-medium uppercase tracking-wider">Date</label>
                    <input
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      type="date"
                      className="w-full px-4 py-3 rounded-sm bg-white/5 border border-white/10 text-cream focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-creamDark text-xs font-medium uppercase tracking-wider">Guests</label>
                    <input
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      type="number"
                      placeholder="2"
                      className="w-full px-4 py-3 rounded-sm bg-white/5 border border-white/10 text-cream placeholder-creamDark/60 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-creamDark text-xs font-medium uppercase tracking-wider">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Tell us about your booking or event..."
                    className="w-full px-4 py-3 rounded-sm bg-white/5 border border-white/10 text-cream placeholder-creamDark/60 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className={`w-full py-4 rounded-sm font-sans font-semibold text-sm tracking-wider transition-all duration-300 flex items-center justify-center gap-2 ${
                    status === 'loading'
                      ? 'bg-white/10 text-creamDark cursor-not-allowed'
                      : 'bg-gold text-cream hover:bg-goldDark hover:scale-[1.02]'
                  }`}
                >
                  {status === 'loading' ? (
                    <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                      <Send size={18} strokeWidth={2} />
                    </motion.div>
                  ) : (
                    <>
                      <Send size={18} strokeWidth={2} />
                      Send Enquiry
                    </>
                  )}
                </button>
              </form>
            </div>
          </ScrollReveal>

          {/* Contact info */}
          <ScrollReveal variant="stagger" className="space-y-8">
            <div className="bg-black/30 border border-white/10 rounded-2xl p-8">
              <h3 className="font-serif font-bold text-2xl text-cream mb-6">Get in Touch</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center text-gold shrink-0">
                    <MapPin size={20} strokeWidth={2} />
                  </div>
                  <div>
                    <p className="font-serif font-bold text-cream mb-1">Address</p>
                    <p className="text-creamDark text-sm leading-relaxed">{BUSINESS.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center text-gold shrink-0">
                    <Phone size={20} strokeWidth={2} />
                  </div>
                  <div>
                    <p className="font-serif font-bold text-cream mb-1">Phone / WhatsApp</p>
                    <a
                      href={`tel:${BUSINESS.phone}`}
                      className="text-gold font-serif font-bold text-sm hover:underline"
                    >
                      {BUSINESS.phone}
                    </a>
                    <a
                      href={BUSINESS.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-2 text-creamDark text-xs hover:text-gold transition-colors"
                    >
                      <MessageCircle size={16} strokeWidth={2} /> Message on WhatsApp
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center text-gold shrink-0">
                    <Clock size={20} strokeWidth={2} />
                  </div>
                  <div>
                    <p className="font-serif font-bold text-cream mb-1">Hours</p>
                    <p className="text-creamDark text-sm">{BUSINESS.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="h-[300px] rounded-xl overflow-hidden border border-white/10 shadow-lg relative">
              <iframe
                title="Golden Tree Location"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(BUSINESS.address)}&z=15&output=embed`}
                className="w-full h-full"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </ScrollReveal>
        </div>

        {/* Social + CTA bar */}
        <div className="max-w-7xl mx-auto mt-16 bg-gold rounded-2xl p-8 md:p-12 text-center overflow-hidden relative">
          <div className="relative z-10">
            <h3 className="font-serif font-bold text-3xl text-cream mb-4">Follow Us</h3>
            <p className="text-creamDark text-sm mb-8 max-w-xl mx-auto">Stay updated with our latest offers, events and menu.</p>
            <div className="flex justify-center gap-6">
              <a
                href={BUSINESS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-gold hover:bg-gold hover:text-cream transition-colors"
              >
                <Instagram size={20} strokeWidth={2} />
              </a>
              <a
                href={BUSINESS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-gold hover:bg-gold hover:text-cream transition-colors"
              >
                <Facebook size={20} strokeWidth={2} />
              </a>
              <a
                href={BUSINESS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-green-500 hover:bg-green-500 hover:text-white transition-colors"
              >
                <MessageCircle size={20} strokeWidth={2} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
