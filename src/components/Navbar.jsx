import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'
import ThemeToggle from './ThemeToggle.jsx'
import { firm } from '../data/firm.js'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden bg-navy-dark px-5 py-1.5 text-xs text-paper/70 sm:flex sm:justify-end sm:gap-5">
        {firm.phones.map((p) => (
          <a
            key={p}
            href={`tel:+91${p}`}
            className="focus-ring flex items-center gap-1.5 hover:text-gold"
          >
            <Phone size={12} className="text-gold" />
            {p}
          </a>
        ))}
      </div>
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? 'bg-navy/95 backdrop-blur shadow-lg shadow-black/10'
            : 'bg-navy'
        }`}
      >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <NavLink to="/" className="flex flex-col leading-tight">
          <span className="font-display text-xl font-semibold text-paper">
            GAHLOT <span className="text-gold">ASSOCIATES</span>
          </span>
          <span className="font-body text-[11px] tracking-wide text-gold/70">
            All Type Tax & Accounting Solutions
          </span>
        </NavLink>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `focus-ring font-body text-sm tracking-wide transition-colors ${
                  isActive ? 'text-gold' : 'text-paper/80 hover:text-gold'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <ThemeToggle />
          <a
            href={`https://wa.me/91${firm.phones[0]}?text=${encodeURIComponent(
              'Hello, I would like to book a consultation with GAHLOT ASSOCIATES.'
            )}`}
            target="_blank"
            rel="noreferrer"
            className="focus-ring rounded-full border border-gold bg-gold px-5 py-2 text-sm font-semibold text-navy transition-transform hover:scale-105"
          >
            Book Consultation
          </a>
        </div>

        <button
          className="focus-ring text-paper md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-gold/20 bg-navy px-5 pb-6 md:hidden">
          <div className="flex flex-col gap-4 pt-4">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `font-body text-base ${
                    isActive ? 'text-gold' : 'text-paper/80'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <div className="flex items-center gap-4 pt-2">
              <ThemeToggle />
              <a
                href={`https://wa.me/91${firm.phones[0]}?text=${encodeURIComponent(
                  'Hello, I would like to book a consultation with GAHLOT ASSOCIATES.'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="focus-ring flex-1 rounded-full border border-gold bg-gold px-5 py-2 text-center text-sm font-semibold text-navy"
              >
                Book Consultation
              </a>
            </div>
          </div>
        </div>
      )}
      </div>
    </header>
  )
}
