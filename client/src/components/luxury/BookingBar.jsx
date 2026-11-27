import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  CalendarDays,
  BedDouble,
  Users,
  Baby,
  Tag,
  MapPin,
  X,
  Check,
  Loader2,
  MessageCircle,
} from 'lucide-react'
import { BUSINESS } from '../../config/images'

const PROPERTIES = [
  { value: 'main', label: 'Golden Tree — Main Estate' },
  { value: 'garden', label: 'Golden Tree — Garden Wing' },
]

const ROOMS = [1, 2, 3, 4]
const ADULTS = [1, 2, 3, 4, 5, 6]
const CHILDREN = [0, 1, 2, 3, 4]

const todayISO = () => new Date().toISOString().split('T')[0]
const plusDaysISO = (iso, days) => {
  const d = new Date(iso)
  d.setDate(d.getDate() + days)
  return d.toISOString().split('T')[0]
}
const prettyDate = (iso) =>
  iso
    ? new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : '—'

function Field({ label, icon, children, className = '' }) {
  return (
    <div className={className}>
      <span className="label-lux flex items-center gap-2">
        {icon}
        {label}
      </span>
      {children}
    </div>
  )
}

export default function BookingBar() {
  const [form, setForm] = useState({
    property: 'main',
    checkin: '',
    checkout: '',
    rooms: '1',
    adults: '2',
    children: '0',
    promo: '',
  })
  const [error, setError] = useState('')
  const [stage, setStage] = useState('idle') // idle | details | sending | success | failed
  const [guest, setGuest] = useState({ name: '', phone: '' })
  const [serverMsg, setServerMsg] = useState('')

  const minCheckout = useMemo(
    () => (form.checkin ? plusDaysISO(form.checkin, 1) : todayISO()),
    [form.checkin],
  )

  const set = (key) => (e) => {
    setError('')
    setForm((f) => {
      const v = e.target.value
      if (key === 'checkin' && f.checkout && f.checkout <= v) {
        return { ...f, checkin: v, checkout: '' }
      }
      return { ...f, [key]: v }
    })
  }

  const summary = useMemo(() => {
    const p = PROPERTIES.find((x) => x.value === form.property)?.label || 'Golden Tree'
    return `${p} • ${prettyDate(form.checkin)} → ${prettyDate(form.checkout)} • ${form.rooms} Room(s) • ${form.adults} Adult(s), ${form.children} Child(ren)${form.promo ? ` • Promo: ${form.promo}` : ''}`
  }, [form])

  const openEnquiry = () => {
    if (!form.checkin) return setError('Please select a check-in date.')
    if (!form.checkout) return setError('Please select a check-out date.')
    if (form.checkout <= form.checkin) return setError('Check-out must be after check-in.')
    setError('')
    setStage('details')
  }

  const submitEnquiry = async (e) => {
    e.preventDefault()
    if (!guest.name.trim()) return setError('Please enter your name.')
    if (!/^[\d\s+\-]{7,}$/.test(guest.phone.trim()))
      return setError('Please enter a valid phone number.')

    setError('')
    setStage('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: guest.name,
          phone: guest.phone,
          email: '',
          date: form.checkin,
          guests: `${form.rooms} Room(s), ${form.adults} Adult(s), ${form.children} Child(ren)`,
          message: `Booking enquiry — ${summary}`,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Failed to send enquiry')
      setStage('success')
      setGuest({ name: '', phone: '' })
    } catch (err) {
      setStage('failed')
      setServerMsg(err.message || 'Something went wrong. Please try again.')
    }
  }

  const closeModal = () => {
    setStage('idle')
    setError('')
    setServerMsg('')
  }

  return (
    <div id="booking" className="relative z-30 container-lux -mt-24 md:-mt-32 scroll-mt-28">
      <div className="card-lux border-t-2 border-t-champagne px-6 md:px-10 py-8 md:py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-[1.35fr_1fr_1fr_0.7fr_0.7fr_0.7fr_1fr_auto] gap-x-5 gap-y-6 items-end">
          <Field label="Property" icon={<MapPin size={13} strokeWidth={1.5} />} className="col-span-1 sm:col-span-2 md:col-span-1">
            <select className="input-lux" value={form.property} onChange={set('property')} aria-label="Select property">
              {PROPERTIES.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Check-in" icon={<CalendarDays size={13} strokeWidth={1.5} />}>
            <input type="date" className="input-lux" value={form.checkin} min={todayISO()} onChange={set('checkin')} aria-label="Check-in date" />
          </Field>

          <Field label="Check-out" icon={<CalendarDays size={13} strokeWidth={1.5} />}>
            <input type="date" className="input-lux" value={form.checkout} min={minCheckout} onChange={set('checkout')} aria-label="Check-out date" />
          </Field>

          <Field label="Rooms" icon={<BedDouble size={13} strokeWidth={1.5} />}>
            <select className="input-lux" value={form.rooms} onChange={set('rooms')} aria-label="Number of rooms">
              {ROOMS.map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? 'Room' : 'Rooms'}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Adults" icon={<Users size={13} strokeWidth={1.5} />}>
            <select className="input-lux" value={form.adults} onChange={set('adults')} aria-label="Number of adults">
              {ADULTS.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Children" icon={<Baby size={13} strokeWidth={1.5} />}>
            <select className="input-lux" value={form.children} onChange={set('children')} aria-label="Number of children">
              {CHILDREN.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Promo Code" icon={<Tag size={13} strokeWidth={1.5} />} className="col-span-1 sm:col-span-2 md:col-span-1 lg:col-span-1">
            <input type="text" className="input-lux" placeholder="Optional" value={form.promo} onChange={set('promo')} aria-label="Promo code" />
          </Field>

          <button onClick={openEnquiry} className="btn-lux col-span-1 sm:col-span-2 md:col-span-1 w-full xl:w-auto">
            Book Now
          </button>
        </div>

        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="text-xs text-red-400 mt-5"
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>

        <p className="text-[10px] text-forest/40 mt-6 leading-relaxed">
          No online payment required — our reservations team will confirm availability with you directly.
        </p>
      </div>

      {/* Enquiry modal */}
      <AnimatePresence>
        {(stage === 'details' || stage === 'sending' || stage === 'success' || stage === 'failed') && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={stage === 'sending' ? undefined : closeModal}
          >
            <motion.div
              initial={{ opacity: 0, y: 32, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ duration: 0.35 }}
              className="relative w-full max-w-lg bg-forest-darker border border-champagne/30 p-8 md:p-10 max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {stage !== 'sending' && (
                <button
                  onClick={closeModal}
                  className="absolute top-4 right-4 text-ivory/50 hover:text-champagne transition-colors"
                  aria-label="Close enquiry"
                >
                  <X size={20} strokeWidth={1.5} />
                </button>
              )}

              {stage === 'details' && (
                <form onSubmit={submitEnquiry}>
                  <p className="eyebrow mb-5">Reservations</p>
                  <h3 className="font-serif text-3xl text-ivory mb-3">Request Your Stay</h3>
                  <p className="text-xs text-ivory/55 leading-relaxed mb-6 border-l-2 border-champagne/40 pl-4">
                    {summary}
                  </p>
                  <div className="space-y-4">
                    <div>
                      <label className="label-lux !text-ivory/50" htmlFor="bk-name">Full Name</label>
                      <input
                        id="bk-name"
                        type="text"
                        className="input-lux-dark"
                        placeholder="Your name"
                        value={guest.name}
                        onChange={(e) => {
                          setError('')
                          setGuest({ ...guest, name: e.target.value })
                        }}
                        required
                      />
                    </div>
                    <div>
                      <label className="label-lux !text-ivory/50" htmlFor="bk-phone">Phone / WhatsApp</label>
                      <input
                        id="bk-phone"
                        type="tel"
                        className="input-lux-dark"
                        placeholder="+91 98765 43210"
                        value={guest.phone}
                        onChange={(e) => {
                          setError('')
                          setGuest({ ...guest, phone: e.target.value })
                        }}
                        required
                      />
                    </div>
                  </div>
                  {error && <p className="text-xs text-red-400 mt-4">{error}</p>}
                  <button type="submit" className="btn-lux w-full mt-6">
                    Send Enquiry
                  </button>
                  <a
                    href={BUSINESS.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 flex items-center justify-center gap-2 text-[11px] tracking-widest uppercase text-champagne/80 hover:text-champagne transition-colors"
                  >
                    <MessageCircle size={14} /> Or book instantly on WhatsApp
                  </a>
                </form>
              )}

              {stage === 'sending' && (
                <div className="py-10 flex flex-col items-center gap-4">
                  <Loader2 size={28} className="text-champagne animate-spin" />
                  <p className="text-sm text-ivory/70">Sending your enquiry…</p>
                </div>
              )}

              {stage === 'success' && (
                <div className="py-6 text-center">
                  <div className="w-14 h-14 mx-auto mb-5 flex items-center justify-center rounded-full border border-champagne/50 text-champagne">
                    <Check size={26} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-serif text-3xl text-ivory mb-3">Enquiry Received</h3>
                  <p className="text-sm text-ivory/60 leading-relaxed mb-6">
                    Thank you, {guest.name || 'guest'}. Our reservations team will contact you shortly
                    to confirm availability and rates for your stay.
                  </p>
                  <p className="text-[11px] text-ivory/40 mb-6 border-l-2 border-champagne/30 pl-3 text-left">
                    {summary}
                  </p>
                  <button onClick={closeModal} className="btn-lux w-full">
                    Done
                  </button>
                </div>
              )}

              {stage === 'failed' && (
                <div className="py-6 text-center">
                  <h3 className="font-serif text-3xl text-ivory mb-3">Something Went Wrong</h3>
                  <p className="text-sm text-ivory/60 leading-relaxed mb-6">
                    {serverMsg} You can also reach us directly on WhatsApp {BUSINESS.phone}.
                  </p>
                  <div className="flex flex-col gap-3">
                    <button onClick={() => setStage('details')} className="btn-lux w-full">
                      Try Again
                    </button>
                    <a href={BUSINESS.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-outline-lux w-full">
                      <MessageCircle size={16} /> WhatsApp Us
                    </a>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}