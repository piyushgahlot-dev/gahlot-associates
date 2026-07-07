import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { serviceSections, flatServiceCount } from '../data/services.js'
import { firm } from '../data/firm.js'

export default function Services() {
  return (
    <div>
      <section className="bg-navy py-16 text-paper">
        <div className="mx-auto max-w-6xl px-5">
          <p className="font-mono text-xs uppercase tracking-widest text-gold">
            {flatServiceCount}+ Services
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold">
            All type tax & accounting solutions
          </h1>
          <p className="mt-4 max-w-2xl text-paper/80">
            Organised the way tax law itself is indexed — by section. Find
            your requirement below, or message us directly if you're not
            sure where it fits.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-8 lg:grid-cols-2">
          {serviceSections.map((s, i) => (
            <motion.div
              key={s.section}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
              className="rounded-xl border border-gold/20 bg-white p-7 dark:bg-navy-light"
            >
              <div className="mb-4 flex items-baseline gap-3">
                <span className="font-mono text-2xl font-semibold text-gold/50">
                  §{s.section}
                </span>
                <h2 className="font-display text-lg font-semibold text-ink dark:text-paper">
                  {s.title}
                </h2>
              </div>
              <ul className="space-y-2.5">
                {s.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-ink/75 dark:text-paper/75">
                    <Check size={15} className="mt-0.5 shrink-0 text-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="border-t border-gold/10 bg-paper py-14 text-center dark:bg-navy">
        <p className="text-ink/70 dark:text-paper/70">
          Don't see what you need listed?
        </p>
        <a
          href={`https://wa.me/91${firm.phones[0]}?text=${encodeURIComponent(
            'Hello, I want to ask about a service not listed on your site.'
          )}`}
          target="_blank"
          rel="noreferrer"
          className="focus-ring mt-4 inline-flex rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy transition-transform hover:scale-105"
        >
          Ask us on WhatsApp
        </a>
      </section>
    </div>
  )
}
