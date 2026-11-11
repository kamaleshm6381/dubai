import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

// Particle component
function Particle({ x, y, delay }) {
  return (
    <motion.div
      className="absolute w-1.5 h-1.5 rounded-full bg-[#C9A84C]/60"
      style={{ left: `${x}%`, top: `${y}%` }}
      animate={{
        y: [-0, -80, 0],
        opacity: [0, 1, 0],
        scale: [0, 1, 0],
      }}
      transition={{
        duration: 4 + Math.random() * 3,
        repeat: Infinity,
        delay: delay,
        ease: 'easeInOut',
      }}
    />
  )
}

// Floating spice shape
function FloatingSpice({ className, style, children }) {
  return (
    <motion.div
      className={className}
      style={style}
      animate={{
        y: [0, -20, 0],
        rotate: [0, 5, -5, 0],
        opacity: [0.4, 0.7, 0.4],
      }}
      transition={{
        duration: 6 + Math.random() * 4,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      {children}
    </motion.div>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1])

  const particles = Array.from({ length: 18 }, (_, i) => ({
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 4,
  }))

  const [currentWord, setCurrentWord] = useState(0)
  const words = ['Excellence', 'Purity', 'Heritage', 'Quality']

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length)
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="home" ref={ref} className="relative h-screen min-h-[700px] overflow-hidden flex items-center justify-center">
      {/* Background gradient layers */}
      <motion.div
        style={{ scale }}
        className="absolute inset-0 bg-gradient-to-br from-[#0D1F18] via-[#1E3A2F] to-[#0A1A10]"
      />

      {/* Animated mesh gradient */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#C9A84C]/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#4A8C5C]/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#C9A84C]/10 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: '0.75s' }} />
      </div>

      {/* SVG decorative lines */}
      <svg className="absolute inset-0 w-full h-full opacity-10" preserveAspectRatio="none">
        <defs>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C9A84C" stopOpacity="0" />
            <stop offset="50%" stopColor="#C9A84C" stopOpacity="1" />
            <stop offset="100%" stopColor="#C9A84C" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[...Array(5)].map((_, i) => (
          <motion.line
            key={i}
            x1={`${i * 25}%`} y1="0%" x2={`${i * 25 + 50}%`} y2="100%"
            stroke="url(#lineGrad)" strokeWidth="0.5"
            initial={{ opacity: 0, pathLength: 0 }}
            animate={{ opacity: 1, pathLength: 1 }}
            transition={{ duration: 2.5, delay: i * 0.4, ease: 'easeOut' }}
          />
        ))}
      </svg>

      {/* Floating particles */}
      <div className="absolute inset-0">
        {particles.map((p, i) => (
          <Particle key={i} x={p.x} y={p.y} delay={p.delay} />
        ))}
      </div>

      {/* Floating spice shapes */}
      <FloatingSpice
        className="absolute top-24 right-16 w-16 h-16 opacity-20"
        style={{ animationDelay: '0s' }}
      >
        <svg viewBox="0 0 60 60" fill="none">
          <circle cx="30" cy="30" r="28" stroke="#C9A84C" strokeWidth="1.5" />
          <path d="M30 10 Q35 20 40 30 Q35 40 30 50 Q25 40 20 30 Q25 20 30 10Z" fill="#C9A84C" opacity="0.6"/>
        </svg>
      </FloatingSpice>

      <FloatingSpice
        className="absolute bottom-32 left-16 w-20 h-20 opacity-15"
        style={{ animationDelay: '2s' }}
      >
        <svg viewBox="0 0 60 60" fill="none">
          <path d="M10 50 Q30 10 50 50 Q40 40 30 42 Q20 40 10 50Z" fill="#4A8C5C" opacity="0.7"/>
        </svg>
      </FloatingSpice>

      <FloatingSpice
        className="absolute top-40 left-24 w-10 h-10 opacity-25"
        style={{ animationDelay: '1s' }}
      >
        <svg viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="20" r="18" stroke="#C9A84C" strokeWidth="1.5" fill="none"/>
          <circle cx="20" cy="20" r="8" fill="#C9A84C" opacity="0.5"/>
        </svg>
      </FloatingSpice>

      {/* Main content */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 text-center px-4 max-w-5xl mx-auto"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 border border-[#C9A84C]/40 text-[#C9A84C] text-xs tracking-[0.3em] uppercase px-5 py-2 mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] animate-pulse" />
          Est. Dubai, UAE • Premium Foodstuff Trading
          <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] animate-pulse" />
        </motion.div>

        {/* Main heading */}
        <div className="overflow-hidden mb-4">
          <motion.h1
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.6, 0.05, 0.01, 0.9] }}
            className="text-5xl md:text-7xl lg:text-8xl font-light text-white leading-none tracking-tight"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            Ard Al Jannat
          </motion.h1>
        </div>

        <div className="overflow-hidden mb-2">
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.55, ease: [0.6, 0.05, 0.01, 0.9] }}
            className="text-xs md:text-sm tracking-[0.5em] text-[#C9A84C] uppercase font-medium"
          >
            Foodstuff Trading LLC
          </motion.div>
        </div>

        {/* Arabic name */}
        <div className="overflow-hidden mb-10">
          <motion.div
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.65 }}
            className="arabic-font text-white/40 text-base mt-2"
          >
            شركة أرض الجنات لتجارة المواد الغذائية
          </motion.div>
        </div>

        {/* Animated word */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mb-4 text-lg md:text-xl text-white/70 font-light"
          style={{ fontFamily: 'Cormorant Garamond, serif' }}
        >
          Where Nature Meets{' '}
          <span className="relative inline-block overflow-hidden" style={{ minWidth: '110px', display: 'inline-block', verticalAlign: 'bottom' }}>
            <motion.span
              key={currentWord}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -40, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="text-gradient-gold inline-block font-medium italic"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              {words[currentWord]}
            </motion.span>
          </span>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="text-white/50 text-sm tracking-widest max-w-xl mx-auto mb-10 leading-relaxed"
        >
          Premium spices · Finest nuts · Green coffee · Exotic dry fruits · Select rice & lentils
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: '#E8C96A' }}
            whileTap={{ scale: 0.98 }}
            onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-[#C9A84C] text-[#1E3A2F] text-xs tracking-[0.3em] uppercase font-semibold px-8 py-4 pulse-gold"
          >
            Explore Products
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(201,168,76,0.1)', borderColor: '#C9A84C' }}
            whileTap={{ scale: 0.98 }}
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="border border-white/30 text-white text-xs tracking-[0.3em] uppercase font-medium px-8 py-4 hover:border-[#C9A84C] transition-all duration-300"
          >
            Enquire Now
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="text-white/40 text-[10px] tracking-[0.4em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={18} className="text-[#C9A84C]" />
        </motion.div>
      </motion.div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#FAF7F0] to-transparent" />
    </section>
  )
}

