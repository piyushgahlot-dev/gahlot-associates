import { motion } from 'framer-motion'
import { firm, people, officeGallery } from '../data/firm.js'

export default function About() {
  return (
    <div>
      <section className="bg-navy py-16 text-paper">
        <div className="mx-auto max-w-6xl px-5">
          <p className="font-mono text-xs uppercase tracking-widest text-gold">
            About the firm
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold">
            Ten years of ledgers kept honest
          </h1>
          <p className="mt-4 max-w-2xl text-paper/80">
            Founded in Sri Dungargarh, GAHLOT ASSOCIATES has grown alongside
            the businesses it serves — from first-time shopkeepers filing
            their first GST return, to established firms preparing project
            reports for expansion.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-8 md:grid-cols-2">
          {people.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-xl border border-gold/20 bg-white p-8 dark:bg-navy-light"
            >
              <img
                src={p.photo}
                alt={p.name}
                className="mb-4 h-28 w-28 rounded-full border-2 border-gold/40 object-cover"
                loading="lazy"
              />
              <h3 className="font-display text-xl font-semibold text-ink dark:text-paper">
                {p.name}
              </h3>
              <p className="text-sm font-semibold text-gold">
                {p.role}{p.credentials && <> &middot; {p.credentials}</>}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink/70 dark:text-paper/70">
                {p.bio}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="border-t border-gold/10 bg-paper py-16 dark:bg-navy">
        <div className="mx-auto max-w-6xl px-5">
          <p className="font-mono text-xs uppercase tracking-widest text-gold">
            Inside the office
          </p>
          <h2 className="mt-2 mb-8 font-display text-2xl font-semibold text-ink dark:text-paper">
            Where the work happens
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {officeGallery.map((src, i) => (
              <motion.img
                key={src}
                src={src}
                alt={`GAHLOT ASSOCIATES office ${i + 1}`}
                loading="lazy"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="aspect-[3/4] w-full rounded-lg border border-gold/20 object-cover shadow-sm transition-transform hover:scale-[1.03]"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-gold/10 bg-paper py-16 dark:bg-navy">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <h2 className="font-display text-2xl font-semibold text-ink dark:text-paper">
            Our approach
          </h2>
          <p className="mt-4 text-ink/70 dark:text-paper/70">
            Every engagement at GAHLOT ASSOCIATES follows the same principle:
            clear communication, accurate filings and no missed deadlines.
            Whether it is a single ITR or a full statutory audit, clients
            reach us directly on WhatsApp or by phone, and get plain-language
            answers — not jargon.
          </p>
          <p className="mt-6 text-sm text-ink/60 dark:text-paper/60">
            {firm.address}
          </p>
        </div>
      </section>
    </div>
  )
}
