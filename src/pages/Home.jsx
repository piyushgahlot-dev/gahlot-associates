import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ShieldCheck, BookOpenCheck, Landmark } from 'lucide-react'
import Counter from '../components/Counter.jsx'
import RotatingHeadline from '../components/RotatingHeadline.jsx'
import RatingBadge from '../components/RatingBadge.jsx'
import TestimonialCarousel from '../components/TestimonialCarousel.jsx'
import { firm, testimonials, officeGallery } from '../data/firm.js'
import { serviceSections, flatServiceCount } from '../data/services.js'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy text-paper">
        <div className="absolute inset-0 ledger-line opacity-40" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2 md:py-28">
          <motion.div initial="hidden" animate="show" variants={fadeUp}>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-gold">
              Sri Dungargarh &middot; Bikaner &middot; Rajasthan
            </p>
            <RotatingHeadline />
            <div className="mt-5">
              <RatingBadge rating={firm.rating} count={firm.ratingCount} dark />
            </div>
            <p className="mt-6 max-w-md text-paper/80">
              {firm.tagline} — GAHLOT ASSOCIATES has guided individuals and
              businesses across Bikaner through taxation, audit and
              compliance for over a decade.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={`https://wa.me/91${firm.phones[0]}?text=${encodeURIComponent(
                  'Hello, I would like to book a consultation with GAHLOT ASSOCIATES.'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="focus-ring inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy transition-transform hover:scale-105"
              >
                Book a Consultation <ArrowRight size={16} />
              </a>
              <Link
                to="/services"
                className="focus-ring inline-flex items-center gap-2 rounded-full border border-paper/30 px-6 py-3 text-sm font-semibold text-paper transition-colors hover:border-gold hover:text-gold"
              >
                View Services
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="rounded-2xl border border-gold/20 bg-navy-light p-8 shadow-2xl shadow-black/30"
          >
            <p className="font-display text-sm uppercase tracking-widest text-gold/80">
              At a glance
            </p>
            <div className="mt-6 grid grid-cols-2 gap-6">
              <Counter to={firm.experienceYears} suffix="+" label="Years of Practice" />
              <Counter to={firm.clients} suffix="+" label="Clients Served" />
              <Counter to={flatServiceCount} suffix="+" label="Services Offered" />
              <Counter to={2} label="Partners" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-y border-gold/10 bg-paper py-10 dark:bg-navy">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 sm:grid-cols-3">
          {[
            { icon: ShieldCheck, text: 'Registered & compliant filings, every time' },
            { icon: Landmark, text: 'Trusted by 700+ businesses in Bikaner district' },
            { icon: BookOpenCheck, text: 'Transparent process — no hidden charges' },
          ].map(({ icon: Icon, text }, i) => (
            <div key={i} className="flex items-center gap-3">
              <Icon className="shrink-0 text-gold" size={22} />
              <p className="text-sm text-ink dark:text-paper/80">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services preview */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="mb-12 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-gold">
              What we do
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink dark:text-paper">
              Sections of service
            </h2>
          </div>
          <Link
            to="/services"
            className="focus-ring hidden shrink-0 items-center gap-1 text-sm font-semibold text-royal hover:text-gold dark:text-gold sm:flex"
          >
            All {flatServiceCount}+ services <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {serviceSections.slice(0, 4).map((s) => (
            <motion.div
              key={s.section}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5 }}
              className="rounded-xl border border-gold/20 bg-white p-6 shadow-sm dark:bg-navy-light"
            >
              <p className="font-mono text-3xl font-semibold text-gold/50">
                {s.section}
              </p>
              <h3 className="mt-3 font-display text-lg font-semibold text-ink dark:text-paper">
                {s.title}
              </h3>
              <p className="mt-2 text-sm text-ink/60 dark:text-paper/60">
                {s.items.length} services
              </p>
            </motion.div>
          ))}
        </div>

        <Link
          to="/services"
          className="focus-ring mt-8 flex items-center gap-1 text-sm font-semibold text-royal hover:text-gold dark:text-gold sm:hidden"
        >
          All {flatServiceCount}+ services <ArrowRight size={14} />
        </Link>
      </section>

      {/* Office gallery strip */}
      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-gold">
              Our office
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink dark:text-paper">
              A closer look
            </h2>
          </div>
          <Link
            to="/about"
            className="focus-ring hidden shrink-0 items-center gap-1 text-sm font-semibold text-royal hover:text-gold dark:text-gold sm:flex"
          >
            Full gallery <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {officeGallery.slice(0, 4).map((src, i) => (
            <motion.img
              key={src}
              src={src}
              alt={`GAHLOT ASSOCIATES office ${i + 1}`}
              loading="lazy"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="aspect-[3/4] w-full rounded-lg border border-gold/20 object-cover shadow-sm transition-transform hover:scale-[1.03]"
            />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-navy py-20 text-paper">
        <div className="mx-auto max-w-6xl px-5">
          <p className="font-mono text-xs uppercase tracking-widest text-gold">
            Client word
          </p>
          <div className="mt-2 mb-4">
            <RatingBadge rating={firm.rating} count={firm.ratingCount} dark />
          </div>
          <h2 className="mb-12 font-display text-3xl font-semibold">
            What clients say
          </h2>
          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </section>
    </div>
  )
}
