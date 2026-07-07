import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function TestimonialCarousel({ testimonials, groupSize = 3, interval = 4000 }) {
  const totalGroups = Math.ceil(testimonials.length / groupSize)
  const [page, setPage] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setPage((p) => (p + 1) % totalGroups)
    }, interval)
    return () => clearInterval(id)
  }, [totalGroups, interval])

  const current = testimonials.slice(page * groupSize, page * groupSize + groupSize)

  return (
    <div>
      <div className="grid gap-6 md:grid-cols-3 min-h-[220px]">
        <AnimatePresence mode="wait">
          {current.map((t, i) => (
            <motion.blockquote
              key={`${page}-${t.name}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-xl border border-gold/20 bg-navy-light p-6"
            >
              <p className="text-sm leading-relaxed text-paper/85">
                "{t.quote}"
              </p>
              <footer className="mt-4 border-t border-gold/10 pt-3">
                <p className="font-display text-sm font-semibold text-gold">
                  {t.name}
                </p>
                <p className="text-xs text-paper/60">{t.business}</p>
              </footer>
            </motion.blockquote>
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-8 flex justify-center gap-2">
        {Array.from({ length: totalGroups }).map((_, i) => (
          <button
            key={i}
            aria-label={`Show testimonial group ${i + 1}`}
            onClick={() => setPage(i)}
            className={`focus-ring h-1.5 rounded-full transition-all ${
              i === page ? 'w-6 bg-gold' : 'w-1.5 bg-gold/30'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
