import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const phrases = [
  'TRUSTED TAX & ACCOUNTING EXPERTS',
  'SMART FINANCIAL SOLUTIONS FOR EVERY BUSINESS',
  'EXPERT ADVISORY. ACCURATE COMPLIANCE.',
  'YOUR TRUSTED FINANCIAL PARTNER',
]

export default function RotatingHeadline() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % phrases.length)
    }, 2800)
    return () => clearInterval(id)
  }, [])

  return (
    <h1 className="font-display text-3xl font-semibold leading-tight sm:text-4xl min-h-[4.5rem] sm:min-h-[6rem]">
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.5 }}
          className="block text-gold"
        >
          {phrases[index]}
        </motion.span>
      </AnimatePresence>
    </h1>
  )
}
