import { MessageCircle } from 'lucide-react'
import { BUSINESS } from '../config/images'

export default function FloatingWhatsApp() {
  return (
    <a
      href={BUSINESS.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-8 right-8 z-50 flex items-center justify-center w-14 h-14 bg-green-500 text-white rounded-full shadow-[0_8px_24px_rgba(34,197,94,0.45)] animate-pulse-slow hover:bg-green-600 transition-colors focus:outline-none"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={24} strokeWidth={2.2} />
      <span className="absolute -right-10 bottom-1/2 -translate-y-1/2 whitespace-nowrap text-xs font-sans font-semibold text-white bg-black/80 px-3 py-1.5 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        WhatsApp
      </span>
    </a>
  )
}
