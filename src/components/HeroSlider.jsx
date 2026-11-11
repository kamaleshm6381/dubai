import { useRef, useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react'

const slides = [
  {
    id: 0,
    category: 'Spices',
    headline: 'Handpicked Spices,\nAncient Flavours',
    sub: 'Black Pepper · Cumin Seeds · Turmeric',
    cta: 'Explore Spices',
    accent: '#c0392b',
    accentLight: '#e74c3c',
    grad: 'from-[#2a0800] via-[#5a1a00] to-[#1a0500]',
    overlay: 'from-[#8b2500]/80 to-[#1a0500]/95',
    icon: (
      <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
        <defs>
          <radialGradient id="sg0" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ff6b35" stopOpacity="0.3"/>
            <stop offset="100%" stopColor="#c0392b" stopOpacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="90" fill="url(#sg0)"/>
        {/* Pepper corn cluster */}
        {[
          [80,90],[100,80],[120,90],[70,110],[90,105],[110,100],[130,110],
          [85,125],[105,120],[125,130],[95,140]
        ].map(([cx,cy],i) => (
          <circle key={i} cx={cx} cy={cy} r="8" fill="#c0392b" fillOpacity={0.7+Math.random()*0.3}/>
        ))}
        {/* Stem */}
        <path d="M100 70 Q95 50 100 30 Q105 50 100 70" fill="#2d5e1a" opacity="0.8"/>
        <ellipse cx="100" cy="100" rx="55" ry="65" stroke="#e74c3c" strokeWidth="1" fill="none" opacity="0.3"/>
        <text x="100" y="175" textAnchor="middle" fontFamily="Playfair Display" fontSize="11" fill="#c0392b" opacity="0.6" letterSpacing="4">SPICES</text>
      </svg>
    ),
    particles: ['🌶️', '✦', '◆', '·'],
  },
  {
    id: 1,
    category: 'Nuts',
    headline: 'Premium Nuts,\nNature\'s Gold',
    sub: 'Cashew · Pistachio · Almond · Walnut',
    cta: 'Explore Nuts',
    accent: '#c9a84c',
    accentLight: '#f0d060',
    grad: 'from-[#1a1200] via-[#3d2a00] to-[#0a0900]',
    overlay: 'from-[#7d4e1e]/80 to-[#1a0a00]/95',
    icon: (
      <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
        <defs>
          <radialGradient id="sg1" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#c9a84c" stopOpacity="0.4"/>
            <stop offset="100%" stopColor="#7d4e1e" stopOpacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="90" fill="url(#sg1)"/>
        {/* Almond shape */}
        <ellipse cx="75" cy="95" rx="25" ry="35" fill="#c9a84c" fillOpacity="0.85" transform="rotate(-15 75 95)"/>
        <path d="M75 60 Q90 95 75 130" stroke="#8B6020" strokeWidth="1.5" fill="none"/>
        {/* Cashew */}
        <path d="M120 70 Q155 85 145 115 Q135 140 110 125 Q90 108 105 85 Q112 72 120 70Z" fill="#D4A56A" fillOpacity="0.85"/>
        {/* Walnut */}
        <circle cx="95" cy="145" r="22" fill="#8B5E3C" fillOpacity="0.8"/>
        <path d="M78 138 Q95 128 112 138 Q95 160 78 138Z" fill="#6B4226" opacity="0.5"/>
        <path d="M78 148 Q95 155 112 148" stroke="#6B4226" strokeWidth="1.5" fill="none" opacity="0.5"/>
        <text x="100" y="185" textAnchor="middle" fontFamily="Playfair Display" fontSize="11" fill="#c9a84c" opacity="0.6" letterSpacing="4">NUTS</text>
      </svg>
    ),
    particles: ['✦', '◆', '◇', '·'],
  },
  {
    id: 2,
    category: 'Green Coffee',
    headline: 'Rare Green Coffee,\nPure & Unroasted',
    sub: 'Direct from Ethiopian & Indian Highlands',
    cta: 'Explore Coffee',
    accent: '#27ae60',
    accentLight: '#6dbf82',
    grad: 'from-[#001a08] via-[#00361a] to-[#000d05]',
    overlay: 'from-[#1a4a20]/80 to-[#001005]/95',
    icon: (
      <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
        <defs>
          <radialGradient id="sg2" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#27ae60" stopOpacity="0.4"/>
            <stop offset="100%" stopColor="#145a32" stopOpacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="90" fill="url(#sg2)"/>
        {/* Coffee beans */}
        {[
          [80,100,'-10'],[115,85,'5'],[95,130,'15'],[60,125,'-20'],[135,120,'8']
        ].map(([cx,cy,rot],i) => (
          <g key={i} transform={`rotate(${rot} ${cx} ${cy})`}>
            <ellipse cx={cx} cy={cy} rx="16" ry="22" fill="#27ae60" fillOpacity="0.8"/>
            <path d={`M${cx} ${cy-22} Q${cx} ${cy} ${cx} ${cy+22}`} stroke="#145a32" strokeWidth="1.5" fill="none"/>
          </g>
        ))}
        {/* Steam lines */}
        <path d="M85 55 Q80 45 85 35 Q90 25 85 15" stroke="#6dbf82" strokeWidth="1.5" fill="none" opacity="0.5" strokeLinecap="round"/>
        <path d="M100 50 Q95 38 100 28 Q105 18 100 8" stroke="#6dbf82" strokeWidth="1.5" fill="none" opacity="0.4" strokeLinecap="round"/>
        <path d="M115 55 Q120 43 115 33" stroke="#6dbf82" strokeWidth="1" fill="none" opacity="0.3" strokeLinecap="round"/>
        <text x="100" y="175" textAnchor="middle" fontFamily="Playfair Display" fontSize="11" fill="#27ae60" opacity="0.6" letterSpacing="3">GREEN COFFEE</text>
      </svg>
    ),
    particles: ['☕', '✦', '◆', '·'],
  },
  {
    id: 3,
    category: 'Dry Fruits',
    headline: 'Sun-Dried Fruits,\nNature\'s Sweetness',
    sub: 'Apricot · Raisins · Fig · Dates',
    cta: 'Explore Dry Fruits',
    accent: '#8e44ad',
    accentLight: '#bb8fce',
    grad: 'from-[#150520] via-[#2d1040] to-[#080310]',
    overlay: 'from-[#5b2c6f]/80 to-[#0d0618]/95',
    icon: (
      <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
        <defs>
          <radialGradient id="sg3" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#8e44ad" stopOpacity="0.4"/>
            <stop offset="100%" stopColor="#4a235a" stopOpacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="90" fill="url(#sg3)"/>
        {/* Apricot */}
        <ellipse cx="80" cy="95" rx="28" ry="30" fill="#e67e22" fillOpacity="0.85"/>
        <path d="M65 80 Q80 68 95 80" stroke="#d35400" strokeWidth="1.5" fill="none" opacity="0.6"/>
        <path d="M80 68 Q78 60 80 52" stroke="#27ae60" strokeWidth="2" strokeLinecap="round" fill="none"/>
        {/* Raisins */}
        {[[120,88],[135,100],[120,112],[130,80]].map(([cx,cy],i) => (
          <ellipse key={i} cx={cx} cy={cy} rx="10" ry="13" fill="#6c3483" fillOpacity="0.8"/>
        ))}
        {/* Fig */}
        <ellipse cx="100" cy="145" rx="22" ry="25" fill="#922b21" fillOpacity="0.8"/>
        <path d="M100 120 Q98 112 100 105" stroke="#27ae60" strokeWidth="2" strokeLinecap="round" fill="none"/>
        <circle cx="100" cy="145" r="8" fill="#c0392b" fillOpacity="0.5"/>
        <text x="100" y="183" textAnchor="middle" fontFamily="Playfair Display" fontSize="10" fill="#8e44ad" opacity="0.6" letterSpacing="3">DRY FRUITS</text>
      </svg>
    ),
    particles: ['🍇', '✦', '◆', '·'],
  },
  {
    id: 4,
    category: 'Basmati Rice',
    headline: 'Finest Basmati,\nAromatic & Long',
    sub: 'Indian · Pakistani · Aged to Perfection',
    cta: 'Explore Rice',
    accent: '#2980b9',
    accentLight: '#7fb3d3',
    grad: 'from-[#001525] via-[#003050] to-[#000810]',
    overlay: 'from-[#1a4a6e]/80 to-[#000d1a]/95',
    icon: (
      <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
        <defs>
          <radialGradient id="sg4" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2980b9" stopOpacity="0.3"/>
            <stop offset="100%" stopColor="#154360" stopOpacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="90" fill="url(#sg4)"/>
        {/* Rice grains */}
        {[
          [70,70,-20],[90,65,-10],[110,65,5],[130,70,15],[75,90,-15],[95,85,-5],
          [115,85,8],[135,90,18],[80,110,-10],[100,105,0],[120,110,10],[85,130,-5],
          [105,128,5],[125,135,15]
        ].map(([cx,cy,rot],i) => (
          <ellipse key={i} cx={cx} cy={cy} rx="6" ry="14" fill="white" fillOpacity="0.65"
            transform={`rotate(${rot} ${cx} ${cy})`}/>
        ))}
        {/* Bowl shape */}
        <path d="M45 100 Q45 155 100 160 Q155 155 155 100" stroke="#2980b9" strokeWidth="1.5" fill="none" opacity="0.4"/>
        <text x="100" y="183" textAnchor="middle" fontFamily="Playfair Display" fontSize="11" fill="#7fb3d3" opacity="0.6" letterSpacing="4">BASMATI RICE</text>
      </svg>
    ),
    particles: ['🍚', '✦', '◆', '·'],
  },
  {
    id: 5,
    category: 'Peas & Lentils',
    headline: 'Protein-Rich Lentils,\nFarm Fresh Peas',
    sub: 'Red · Green · Yellow Lentils · Premium Peas',
    cta: 'Explore Legumes',
    accent: '#16a085',
    accentLight: '#76d7c4',
    grad: 'from-[#001a15] via-[#00352a] to-[#000d08]',
    overlay: 'from-[#0e6655]/80 to-[#001008]/95',
    icon: (
      <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
        <defs>
          <radialGradient id="sg5" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#16a085" stopOpacity="0.4"/>
            <stop offset="100%" stopColor="#0b5345" stopOpacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="90" fill="url(#sg5)"/>
        {/* Lentils */}
        {[
          [70,80,'#e74c3c'],[90,70,'#c9a84c'],[110,75,'#e67e22'],[130,80,'#e74c3c'],
          [65,100,'#c9a84c'],[85,98,'#27ae60'],[105,95,'#e74c3c'],[125,100,'#c9a84c'],
          [145,96,'#e67e22'],[75,120,'#e74c3c'],[95,118,'#27ae60'],[115,122,'#c9a84c'],
          [135,118,'#e67e22'],[85,142,'#27ae60'],[105,140,'#e74c3c'],[125,145,'#c9a84c'],
        ].map(([cx,cy,fill],i) => (
          <ellipse key={i} cx={cx} cy={cy} rx="11" ry="8" fill={fill} fillOpacity="0.8"/>
        ))}
        {/* Vine */}
        <path d="M100 55 Q110 40 120 30 Q125 45 115 50" stroke="#27ae60" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <path d="M100 55 Q90 40 80 30 Q75 45 85 50" stroke="#27ae60" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <text x="100" y="175" textAnchor="middle" fontFamily="Playfair Display" fontSize="10" fill="#76d7c4" opacity="0.6" letterSpacing="2">PEAS & LENTILS</text>
      </svg>
    ),
    particles: ['🫘', '✦', '◆', '·'],
  },
]

function FloatingParticle({ char, style }) {
  return (
    <motion.div
      className="absolute text-xs select-none pointer-events-none"
      style={style}
      animate={{
        y: [0, -60, 0],
        opacity: [0, 0.7, 0],
        scale: [0.5, 1, 0.5],
      }}
      transition={{
        duration: 4 + Math.random() * 3,
        repeat: Infinity,
        delay: Math.random() * 4,
      }}
    >
      {char}
    </motion.div>
  )
}

export default function HeroSlider() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)
  const [isPlaying, setIsPlaying] = useState(true)
  const timerRef = useRef(null)

  const goto = useCallback((idx, dir) => {
    setDirection(dir)
    setCurrent((idx + slides.length) % slides.length)
  }, [])

  const next = useCallback(() => goto(current + 1, 1), [current, goto])
  const prev = useCallback(() => goto(current - 1, -1), [current, goto])

  useEffect(() => {
    if (!isPlaying) return
    timerRef.current = setInterval(() => {
      setDirection(1)
      setCurrent(c => (c + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timerRef.current)
  }, [isPlaying])

  const slide = slides[current]

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
    center: { x: 0, opacity: 1, transition: { duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] } },
    exit: (dir) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0, transition: { duration: 0.6, ease: [0.6, 0.05, 0.01, 0.9] } }),
  }

  const textVariants = {
    hidden: { opacity: 0, y: 50 },
    show: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.8, delay: i * 0.12, ease: [0.6, 0.05, 0.01, 0.9] } }),
    exit: { opacity: 0, y: -30, transition: { duration: 0.3 } },
  }

  // random particle positions
  const particles = Array.from({ length: 12 }, (_, i) => ({
    char: slide.particles[i % slide.particles.length],
    style: {
      left: `${5 + (i * 8.5) % 85}%`,
      top: `${20 + (i * 13) % 60}%`,
      color: slide.accent + 'cc',
      fontSize: `${0.6 + (i % 3) * 0.3}rem`,
    },
  }))

  return (
    <section id="home" className="relative h-screen min-h-[600px] overflow-hidden">

      <AnimatePresence initial={false} custom={direction} mode="sync">
        <motion.div
          key={current}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          className={`absolute inset-0 bg-gradient-to-br ${slide.grad}`}
        >
          {/* Overlay */}
          <div className={`absolute inset-0 bg-gradient-to-r ${slide.overlay}`} />

          {/* Animated mesh blobs */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              animate={{ scale: [1, 1.3, 1], rotate: [0, 90, 0] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute -top-20 -left-20 w-96 h-96 rounded-full blur-[120px]"
              style={{ background: slide.accent + '25' }}
            />
            <motion.div
              animate={{ scale: [1.2, 1, 1.2], rotate: [90, 0, 90] }}
              transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full blur-[100px]"
              style={{ background: slide.accentLight + '20' }}
            />
          </div>

          {/* Grid pattern */}
          <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id={`grid-${current}`} width="80" height="80" patternUnits="userSpaceOnUse">
                <path d="M 80 0 L 0 0 0 80" fill="none" stroke={slide.accent} strokeWidth="0.8"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#grid-${current})`}/>
          </svg>

          {/* Floating particles */}
          {particles.map((p, i) => <FloatingParticle key={i} {...p} />)}

          {/* Main content */}
          <div className="relative z-10 h-full flex items-center">
            <div className="max-w-7xl mx-auto px-5 md:px-10 w-full">
              <div className="grid lg:grid-cols-2 gap-10 items-center">

                {/* Text */}
                <div>
                  {/* Category badge */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`badge-${current}`}
                      variants={textVariants}
                      initial="hidden"
                      animate="show"
                      exit="exit"
                      custom={0}
                      className="inline-flex items-center gap-2 mb-6"
                    >
                      <span
                        className="h-px w-10"
                        style={{ background: slide.accent }}
                      />
                      <span
                        className="text-xs tracking-[0.4em] uppercase font-semibold px-3 py-1 border"
                        style={{ color: slide.accent, borderColor: slide.accent + '60', background: slide.accent + '12' }}
                      >
                        {slide.category}
                      </span>
                      <span className="text-white/30 text-xs tracking-widest uppercase">
                        {String(current + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                      </span>
                    </motion.div>
                  </AnimatePresence>

                  {/* Headline */}
                  <div className="overflow-hidden mb-5">
                    <AnimatePresence mode="wait">
                      <motion.h1
                        key={`head-${current}`}
                        variants={textVariants}
                        initial="hidden"
                        animate="show"
                        exit="exit"
                        custom={1}
                        className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1]"
                        style={{ fontFamily: 'Playfair Display, serif' }}
                      >
                        {slide.headline.split('\n').map((line, i) => (
                          <span key={i} className="block">
                            {i === 1 ? (
                              <em className="not-italic" style={{ color: slide.accentLight }}>{line}</em>
                            ) : line}
                          </span>
                        ))}
                      </motion.h1>
                    </AnimatePresence>
                  </div>

                  {/* Sub */}
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={`sub-${current}`}
                      variants={textVariants}
                      initial="hidden"
                      animate="show"
                      exit="exit"
                      custom={2}
                      className="text-white/50 text-sm md:text-base tracking-widest mb-8"
                    >
                      {slide.sub}
                    </motion.p>
                  </AnimatePresence>

                  {/* CTA */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`cta-${current}`}
                      variants={textVariants}
                      initial="hidden"
                      animate="show"
                      exit="exit"
                      custom={3}
                      className="flex items-center gap-4"
                    >
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                        className="flex items-center gap-3 px-7 py-4 text-xs tracking-[0.3em] uppercase font-bold transition-all duration-300"
                        style={{
                          background: slide.accent,
                          color: '#000',
                        }}
                      >
                        {slide.cta}
                        <ArrowRight size={14} />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                        className="px-7 py-4 text-xs tracking-[0.3em] uppercase font-medium border border-white/20 text-white/70 hover:border-white/50 hover:text-white transition-all duration-300"
                      >
                        Get a Quote
                      </motion.button>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Illustration */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`icon-${current}`}
                    initial={{ opacity: 0, scale: 0.7, rotate: -10 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.7, rotate: 10 }}
                    transition={{ duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] }}
                    className="hidden lg:flex items-center justify-center"
                  >
                    <div className="relative w-72 h-72 xl:w-96 xl:h-96">
                      {/* Rotating ring */}
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                        className="absolute inset-0 rounded-full"
                        style={{ border: `1px solid ${slide.accent}30` }}
                      />
                      <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                        className="absolute inset-6 rounded-full"
                        style={{ border: `1px dashed ${slide.accentLight}20` }}
                      />
                      {/* Glow */}
                      <div
                        className="absolute inset-10 rounded-full blur-xl opacity-30"
                        style={{ background: slide.accent }}
                      />
                      {/* SVG icon */}
                      <div className="absolute inset-8">
                        {slide.icon}
                      </div>
                      {/* Dot markers on ring */}
                      {[0, 60, 120, 180, 240, 300].map((deg, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-2 h-2 rounded-full"
                          style={{
                            background: slide.accent,
                            top: `${50 - 48 * Math.cos(deg * Math.PI / 180)}%`,
                            left: `${50 + 48 * Math.sin(deg * Math.PI / 180)}%`,
                            transform: 'translate(-50%, -50%)',
                            opacity: i % 2 === 0 ? 0.8 : 0.3,
                          }}
                          animate={{ scale: [1, 1.5, 1] }}
                          transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
                        />
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/5">
            <motion.div
              className="h-full"
              style={{ background: slide.accent }}
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 5, ease: 'linear' }}
              key={`progress-${current}`}
            />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Nav arrows */}
      <div className="absolute bottom-14 left-5 md:left-10 z-20 flex items-center gap-3">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={prev}
          className="w-12 h-12 border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-all duration-200"
        >
          <ChevronLeft size={18} />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={next}
          className="w-12 h-12 border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-all duration-200"
        >
          <ChevronRight size={18} />
        </motion.button>
      </div>

      {/* Slide dots */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {slides.map((s, i) => (
          <motion.button
            key={i}
            onClick={() => goto(i, i > current ? 1 : -1)}
            className="rounded-full transition-all duration-300"
            animate={{
              width: i === current ? 28 : 8,
              backgroundColor: i === current ? s.accent : 'rgba(255,255,255,0.3)',
            }}
            style={{ height: 8 }}
          />
        ))}
      </div>

      {/* Play/pause */}
      <button
        onClick={() => setIsPlaying(p => !p)}
        className="absolute bottom-14 right-5 md:right-10 z-20 text-white/40 hover:text-white text-xs tracking-widest uppercase transition-colors"
      >
        {isPlaying ? '⏸ Pause' : '▶ Play'}
      </button>

      {/* Bottom scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 border border-white/20 rounded-full flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-white/40" />
        </motion.div>
      </motion.div>
    </section>
  )
}

