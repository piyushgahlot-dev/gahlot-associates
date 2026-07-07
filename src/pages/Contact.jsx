import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Send, ChevronDown } from 'lucide-react'
import { firm, faqs } from '../data/firm.js'

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-gold/15 py-4">
      <button
        onClick={() => setOpen((o) => !o)}
        className="focus-ring flex w-full items-center justify-between text-left"
        aria-expanded={open}
      >
        <span className="font-display font-semibold text-ink dark:text-paper">{q}</span>
        <ChevronDown
          size={18}
          className={`shrink-0 text-gold transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <p className="mt-2 text-sm leading-relaxed text-ink/70 dark:text-paper/70">
          {a}
        </p>
      )}
    </div>
  )
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', service: '', message: '' })

  const waMessage = () => {
    const lines = [
      'Hello GAHLOT ASSOCIATES,',
      form.name && `Name: ${form.name}`,
      form.phone && `Phone: ${form.phone}`,
      form.service && `Service needed: ${form.service}`,
      form.message && `Message: ${form.message}`,
    ].filter(Boolean)
    return encodeURIComponent(lines.join('\n'))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const url = `https://wa.me/91${firm.phones[0]}?text=${waMessage()}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const mapsSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    firm.mapsQuery
  )}&output=embed`

  return (
    <div>
      <section className="bg-navy py-16 text-paper">
        <div className="mx-auto max-w-6xl px-5">
          <p className="font-mono text-xs uppercase tracking-widest text-gold">Get in touch</p>
          <h1 className="mt-2 font-display text-4xl font-semibold">Book a consultation</h1>
          <p className="mt-4 max-w-2xl text-paper/80">
            Send us your details below — we will reply on WhatsApp within
            business hours. Or reach us directly by phone or email.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-5">
        <motion.form
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          onSubmit={handleSubmit}
          className="lg:col-span-3 space-y-5 rounded-xl border border-gold/20 bg-white p-8 dark:bg-navy-light"
        >
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-ink dark:text-paper">
              Full name
            </label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="focus-ring w-full rounded-lg border border-gold/30 bg-paper px-4 py-2.5 text-sm text-ink outline-none dark:bg-navy dark:text-paper"
              placeholder="Your name"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-ink dark:text-paper">
              Phone number
            </label>
            <input
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="focus-ring w-full rounded-lg border border-gold/30 bg-paper px-4 py-2.5 text-sm text-ink outline-none dark:bg-navy dark:text-paper"
              placeholder="10-digit mobile number"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-ink dark:text-paper">
              Service needed
            </label>
            <input
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
              className="focus-ring w-full rounded-lg border border-gold/30 bg-paper px-4 py-2.5 text-sm text-ink outline-none dark:bg-navy dark:text-paper"
              placeholder="e.g. GST Registration, ITR Filing"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-ink dark:text-paper">
              Message
            </label>
            <textarea
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="focus-ring w-full rounded-lg border border-gold/30 bg-paper px-4 py-2.5 text-sm text-ink outline-none dark:bg-navy dark:text-paper"
              placeholder="Tell us briefly what you need help with"
            />
          </div>
          <button
            type="submit"
            className="focus-ring flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy transition-transform hover:scale-[1.02]"
          >
            Send via WhatsApp <Send size={16} />
          </button>
        </motion.form>

        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-xl border border-gold/20 bg-white p-6 dark:bg-navy-light">
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-gold" />
                <span className="text-ink/80 dark:text-paper/80">{firm.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="shrink-0 text-gold" />
                <a href={`tel:+91${firm.phones[0]}`} className="focus-ring text-ink/80 hover:text-gold dark:text-paper/80">
                  {firm.phones.join(' / ')}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="shrink-0 text-gold" />
                <a href={`mailto:${firm.email}`} className="focus-ring break-all text-ink/80 hover:text-gold dark:text-paper/80">
                  {firm.email}
                </a>
              </li>
            </ul>
          </div>
          <div className="overflow-hidden rounded-xl border border-gold/20">
            <iframe
              title="GAHLOT ASSOCIATES location"
              src={mapsSrc}
              width="100%"
              height="240"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <section className="border-t border-gold/10 bg-paper py-16 dark:bg-navy">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="mb-6 font-display text-2xl font-semibold text-ink dark:text-paper">
            Frequently asked questions
          </h2>
          {faqs.map((f) => (
            <FaqItem key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </section>
    </div>
  )
}
