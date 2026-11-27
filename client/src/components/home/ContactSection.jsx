import { MapPin, Phone, Clock, MessageCircle, Instagram, Facebook } from 'lucide-react'
import { ScrollReveal } from '../ScrollReveal'
import { BUSINESS } from '../../config/images'

export default function ContactSection() {
  return (
    <section id="contact" className="bg-beige py-20 md:py-32 scroll-mt-24">
      <div className="container-lux">
        <div className="grid lg:grid-cols-[1fr_1.15fr] gap-14 lg:gap-20 items-center">
          <ScrollReveal variant="stagger">
            <p className="eyebrow mb-6">Find Us</p>
            <h2 className="display-lux text-forest text-4xl md:text-5xl lg:text-[56px] mb-7">
              Contact <span className="italic text-champagne-dark">&amp; Location</span>
            </h2>
            <p className="text-ink/60 text-sm md:text-[15px] leading-[1.9] mb-10 max-w-md">
              We would be delighted to welcome you. Reach out to our team for reservations,
              enquiries or anything at all — we are here around the clock.
            </p>

            <div className="space-y-7">
              <div className="flex items-start gap-5">
                <div className="w-11 h-11 shrink-0 flex items-center justify-center border border-champagne/50 text-champagne-dark">
                  <MapPin size={19} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[10px] tracking-widest uppercase text-forest/45 font-sans font-semibold mb-1.5">
                    Address
                  </p>
                  <p className="text-sm text-ink/75 leading-relaxed">{BUSINESS.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-5">
                <div className="w-11 h-11 shrink-0 flex items-center justify-center border border-champagne/50 text-champagne-dark">
                  <Phone size={19} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[10px] tracking-widest uppercase text-forest/45 font-sans font-semibold mb-1.5">
                    Reservations
                  </p>
                  <a href={`tel:${BUSINESS.phone}`} className="text-sm text-ink/75 hover:text-champagne-dark transition-colors">
                    {BUSINESS.phone}
                  </a>
                  <a
                    href={BUSINESS.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 flex items-center gap-2 text-xs text-forest/50 hover:text-champagne-dark transition-colors"
                  >
                    <MessageCircle size={14} strokeWidth={1.5} /> Chat on WhatsApp
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-5">
                <div className="w-11 h-11 shrink-0 flex items-center justify-center border border-champagne/50 text-champagne-dark">
                  <Clock size={19} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[10px] tracking-widest uppercase text-forest/45 font-sans font-semibold mb-1.5">
                    Hours
                  </p>
                  <p className="text-sm text-ink/75">{BUSINESS.hours}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-10">
              {[
                { href: BUSINESS.instagram, icon: <Instagram size={18} strokeWidth={1.5} />, label: 'Instagram' },
                { href: BUSINESS.facebook, icon: <Facebook size={18} strokeWidth={1.5} />, label: 'Facebook' },
                { href: BUSINESS.whatsapp, icon: <MessageCircle size={18} strokeWidth={1.5} />, label: 'WhatsApp' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-11 h-11 flex items-center justify-center border border-forest/15 text-forest/60 hover:bg-forest hover:text-cream hover:border-forest transition-all duration-300"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </ScrollReveal>

          {/* Map */}
          <ScrollReveal delay={0.15} className="relative">
            <div className="relative h-[420px] md:h-[500px] border border-forest/10 shadow-[0_30px_70px_-30px_rgba(10,42,33,0.35)] overflow-hidden bg-forest/5">
              <iframe
                title="Golden Tree location map"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(BUSINESS.address)}&z=14&output=embed`}
                className="w-full h-full grayscale-[35%] contrast-[1.05]"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute inset-0 border-[10px] border-beige pointer-events-none" />
            </div>
            <div className="absolute -bottom-5 left-8 bg-forest-darker px-6 py-4 shadow-xl flex items-center gap-4">
              <MapPin size={18} className="text-champagne" strokeWidth={1.5} />
              <div>
                <p className="font-serif text-cream text-lg leading-none">Golden Tree</p>
                <p className="text-champagne/70 text-[9px] tracking-widest uppercase font-sans mt-1.5">
                  Find us here
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}