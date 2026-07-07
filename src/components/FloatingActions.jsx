import { Phone, Mail, MessageCircle } from 'lucide-react'
import { firm } from '../data/firm.js'

export default function FloatingActions() {
  const waHref = `https://wa.me/91${firm.phones[0]}?text=${encodeURIComponent(
    'Hello, I would like to enquire about your CA services.'
  )}`

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <a
        href={`mailto:${firm.email}`}
        aria-label="Email us"
        className="focus-ring flex h-11 w-11 items-center justify-center rounded-full bg-navy text-paper shadow-lg shadow-black/20 transition-transform hover:scale-110"
      >
        <Mail size={18} />
      </a>
      <a
        href={`tel:+91${firm.phones[0]}`}
        aria-label="Call us"
        className="focus-ring flex h-11 w-11 items-center justify-center rounded-full bg-royal text-white shadow-lg shadow-black/20 transition-transform hover:scale-110"
      >
        <Phone size={18} />
      </a>
      <a
        href={waHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="focus-ring flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/25 transition-transform hover:scale-110"
      >
        <MessageCircle size={26} />
      </a>
    </div>
  )
}
