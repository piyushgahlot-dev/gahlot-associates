import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin } from 'lucide-react'
import { firm } from '../data/firm.js'

export default function Footer() {
  return (
    <footer className="border-t border-gold/20 bg-navy-dark text-paper/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <h3 className="font-display text-lg font-semibold text-paper">
            GAHLOT <span className="text-gold">ASSOCIATES</span>
          </h3>
          <p className="mt-3 text-sm leading-relaxed">{firm.tagline}</p>
          <p className="mt-4 text-xs uppercase tracking-widest text-gold/80">
            {firm.experienceYears}+ Years &middot; {firm.clients}+ Clients
          </p>
        </div>

        <div>
          <h4 className="mb-4 font-display text-sm font-semibold uppercase tracking-widest text-gold">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="focus-ring hover:text-gold">About Us</Link></li>
            <li><Link to="/services" className="focus-ring hover:text-gold">Our Services</Link></li>
            <li><Link to="/contact" className="focus-ring hover:text-gold">Contact</Link></li>
            <li><Link to="/privacy" className="focus-ring hover:text-gold">Privacy Policy</Link></li>
            <li><Link to="/terms" className="focus-ring hover:text-gold">Terms of Service</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-display text-sm font-semibold uppercase tracking-widest text-gold">
            Contact
          </h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
              <span>{firm.address}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="shrink-0 text-gold" />
              <a href={`tel:+91${firm.phones[0]}`} className="focus-ring hover:text-gold">
                {firm.phones.join(' / ')}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="shrink-0 text-gold" />
              <a href={`mailto:${firm.email}`} className="focus-ring hover:text-gold break-all">
                {firm.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gold/10 py-5 text-center text-xs text-paper/50">
        © {new Date().getFullYear()} GAHLOT ASSOCIATES. All rights reserved.
      </div>
    </footer>
  )
}
