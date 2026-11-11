import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: 'home' },
  { label: 'About', href: 'about' },
  { label: 'Products', href: 'products' },
  { label: 'Why Us', href: 'whyus' },
  { label: 'Contact', href: 'contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      const ids = ['home', 'about', 'products', 'whyus', 'contact']
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i])
        if (el && window.scrollY >= el.offsetTop - 120) { setActive(ids[i]); break }
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goto = (id) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-black/80 backdrop-blur-xl border-b border-white/5 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-10 flex items-center justify-between">

          {/* Logo */}
          <button onClick={() => goto('home')} className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-9 h-9 bg-gradient-to-br from-[#c9a84c] to-[#a07030] flex items-center justify-center">
                <span className="text-black font-black text-lg" style={{ fontFamily: 'Playfair Display, serif' }}>A</span>
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-[#3a8c52]" />
            </div>
            <div className="text-left">
              <div className="text-white text-xs font-semibold tracking-[0.2em] leading-none" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                ARD AL JANNAT
              </div>
              <div className="text-[#c9a84c] text-[9px] tracking-[0.35em] mt-0.5">FOODSTUFF TRADING</div>
            </div>
          </button>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((l) => (
              <button
                key={l.href}
                onClick={() => goto(l.href)}
                className={`relative text-xs tracking-[0.18em] uppercase font-medium transition-colors duration-300 group ${
                  active === l.href ? 'text-[#c9a84c]' : 'text-white/60 hover:text-white'
                }`}
              >
                {l.label}
                <motion.span
                  className="absolute -bottom-1 left-0 h-px bg-[#c9a84c]"
                  initial={false}
                  animate={{ width: active === l.href ? '100%' : '0%' }}
                  transition={{ duration: 0.3 }}
                />
              </button>
            ))}
          </div>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-4">
            <a
              href="tel:+971506882868"
              className="hidden md:flex items-center gap-2 text-[#c9a84c] border border-[#c9a84c]/30 px-4 py-2 text-xs tracking-widest uppercase hover:bg-[#c9a84c] hover:text-black transition-all duration-300"
            >
              <Phone size={12} />
              +971 50 6882868
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden text-white hover:text-[#c9a84c] transition-colors p-1"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)' }}
            animate={{ opacity: 1, clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
            exit={{ opacity: 0, clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)' }}
            transition={{ duration: 0.5, ease: [0.6, 0.05, 0.01, 0.9] }}
            className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center"
          >
            <div className="text-center space-y-8">
              {navLinks.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 + 0.2 }}
                >
                  <button
                    onClick={() => goto(l.href)}
                    className="block text-4xl font-light text-white hover:text-[#c9a84c] transition-colors"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    {l.label}
                  </button>
                </motion.div>
              ))}
              <motion.a
                href="tel:+971506882868"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="inline-flex items-center gap-2 text-[#c9a84c] border border-[#c9a84c]/40 px-6 py-3 text-xs tracking-widest uppercase mt-4"
              >
                <Phone size={14} /> +971 50 6882868
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
