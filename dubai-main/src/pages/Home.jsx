import { useState, useEffect, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView, animate } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Truck,
  Globe,
  Award,
  Phone,
  Headphones,
  Store,
  Factory,
  Box,
  CheckCircle2,
  FileCheck,
  PackageCheck
} from 'lucide-react'
import WhatsAppIcon from '../components/WhatsAppIcon'

// Continuous cinematic Ken Burns video-like motion classes (defined in index.css)
// Pure CSS keyframes ensure 60fps smooth motion across both desktop and mobile UI
const KEN_BURNS_CLASSES = [
  'animate-ken-burns-0',
  'animate-ken-burns-1',
  'animate-ken-burns-2',
  'animate-ken-burns-3',
  'animate-ken-burns-4',
  'animate-ken-burns-5',
]

function CategoryMotionImage({ src, alt, fallback, isContain = false, mobileContain = false, variant = 0, className = '' }) {
  const animClass = KEN_BURNS_CLASSES[variant % KEN_BURNS_CLASSES.length]
  const fitClass = isContain
    ? 'object-contain'
    : mobileContain
      ? 'object-contain sm:object-cover object-center'
      : 'object-cover object-center'

  return (
    <div className="w-full h-full overflow-hidden isolate flex items-center justify-center bg-white">
      <img
        src={src}
        alt={alt}
        className={`w-full h-full origin-center ${animClass} ${fitClass} ${className}`}
        onError={(e) => {
          if (fallback && e.currentTarget.src !== fallback) {
            e.currentTarget.onerror = null
            e.currentTarget.src = fallback
          }
        }}
      />
    </div>
  )
}

// Number count-up animation when element enters the viewport
function StatCounter({ end, suffix = '', duration = 1.8 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })

  useEffect(() => {
    if (!inView) return

    const controls = animate(0, end, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(value) {
        setCount(Math.round(value))
      }
    })

    return () => controls.stop()
  }, [inView, end, duration])

  return (
    <span ref={ref} className="tabular-nums">
      {count}{suffix}
    </span>
  )
}

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isHeroPaused, setIsHeroPaused] = useState(false)
  const timerRef = useRef(null)

  // 3 Category Spreads with Dispersed Ingredients (Coffee & Basmati Rice FIRST)
  const premiumSlides = [
    {
      id: 'coffee-rice',
      category: 'Coffee & Basmati Rice',
      tag: 'COMMODITY TRADING',
      title1: 'Origin Integrity.',
      title2: 'Unrivaled Aroma.',
      description: 'High-altitude unroasted green coffee beans and aged authentic Indian & Pakistani basmati rice. Containerized bulk supply backed by Dubai logistics.',
      image: '/images/hero_coffee_rice_spread.jpg',
      primaryBtn: 'Explore Products',
      primaryLink: '/products#coffee'
    },
    {
      id: 'spices',
      category: 'Spices & Seasonings',
      tag: 'PURE HARVEST',
      title1: 'More Than Spices.',
      title2: 'More Than Ingredients.',
      description: 'Finest raw black pepper, golden raw turmeric, and dried split ginger. Direct farm sourcing with containerized direct export supply.',
      image: '/images/hero_spices_spread.jpg',
      primaryBtn: 'Explore Products',
      primaryLink: '/products#spices'
    },
    {
      id: 'nuts-dryfruits',
      category: 'Nuts & Dry Fruits',
      tag: 'NATURE’S GOLD',
      title1: 'Crafted by Nature.',
      title2: 'Graded to Perfection.',
      description: 'Jumbo whole cashews, California almonds, premium pistachios, and sun-cured dry fruits. Carefully calibrated for wholesale packaging and gourmet distribution.',
      image: '/images/hero_nuts_dryfruits_spread.jpg',
      primaryBtn: 'Explore Products',
      primaryLink: '/products#nuts'
    }
  ]

  // The 6 Main Category Cards (Using user category images with asymmetric grid layout)
  const _portfolioColumns = [
    {
      id: 'coffee',
      title: 'COFFEE',
      categoryImage: '/images/grid/coffee_photo.jpg',
      fallbackImage: '/images/green_coffee.jpg',
      link: '/products#coffee'
    },
    {
      id: 'spices',
      title: 'SPICES',
      categoryImage: '/images/manjal.jpg',
      fallbackImage: '/images/spices.jpg',
      link: '/products#spices'
    },
    {
      id: 'nuts',
      title: 'NUTS',
      categoryImage: '/images/grid/nuts_photo.jpg',
      fallbackImage: '/images/nuts.jpg',
      link: '/products#nuts'
    },
    {
      id: 'dry-fruits',
      title: 'DRY FRUITS',
      categoryImage: '/images/grid/dry-fruits_photo.jpg',
      fallbackImage: '/images/dryfruits.jpg',
      link: '/products#dry-fruits'
    },
    {
      id: 'rice',
      title: 'RICE',
      categoryImage: '/images/grid/rice_photo.jpg',
      fallbackImage: '/images/rice.jpg',
      link: '/products#rice'
    },
    {
      id: 'peas-lentils',
      title: 'PEAS & LENTILS',
      categoryImage: '/images/grid/peas-lentils_photo.jpg',
      fallbackImage: '/images/peas_lentils.jpg',
      link: '/products#peas-lentils'
    }
  ]

  // Balanced Featured Commodities for Home Page (Green Coffee first, No city names, Rice: Indian & Pakistani)
  const featuredCommodities = [
    { name: 'Green Coffee', origin: 'Brazil, Ethiopia & India', homeImage: '/images/green_coffee.png', categoryId: 'coffee' },
    { name: 'Nigerian Dried Split Ginger', origin: 'Nigeria', homeImage: '/images/portfolio/spices/nigerian_dried_split_ginger.jpeg', categoryId: 'spices' },
    { name: 'Cashew', origin: 'Vietnam & India', homeImage: '/images/cashew.jpg', categoryId: 'nuts' },
    { name: 'Almond', origin: 'USA', homeImage: '/images/almond.jpg', categoryId: 'nuts' },
    { name: 'Pistachio', origin: 'USA & Iran', homeImage: '/images/pistachio1.jpg', categoryId: 'nuts' },
    { name: 'Dry Apricot', origin: 'Turkey & Afghanistan', homeImage: '/images/dry_apricot.jpg', categoryId: 'dry-fruits' },
    { name: 'Indian', origin: 'India', homeImage: '/images/indian_rice.jpg', categoryId: 'rice' },
    { name: 'Pakistani', origin: 'Pakistan', homeImage: '/images/pakistan_rice.jpg', categoryId: 'rice' },
  ]

  // Export Packaging & Bulk Solutions Data
  const packagingSolutions = [
    {
      num: '01',
      title: 'Multi-Ply Bulk Export Sacks',
      category: 'Bulk Commodities',
      desc: 'Heavy-duty woven polypropylene (PP) and natural jute bags with high-density polyethylene (PE) moisture-barrier inner liners. Ideal for whole spices, peas & lentils, and aged basmati rice.',
      icon: Box,
      badge: 'Primary Bulk',
      badgeColor: 'bg-[#18372A]/10 text-[#18372A] border border-[#18372A]/20',
      specs: ['Tear-resistant woven weave', 'Moisture-proof inner barrier', 'Palletized & stretch-wrapped'],
      suitableFor: 'Spices · Rice · Peas & Lentils'
    },
    {
      num: '02',
      title: 'Hermetic Bulk Vacuum Cartons',
      category: 'Edible Nuts & Dry Fruits',
      desc: 'Oxygen-evacuated, nitrogen-flushed multi-layer barrier foil cartons preventing oxidation, preserving kernel crunch, and extending shelf life for bulk wholesale cashews, almonds, and dry fruits.',
      icon: PackageCheck,
      badge: 'Vacuum Sealed',
      badgeColor: 'bg-[#C9A45C]/15 text-[#8C6D28] border border-[#C9A45C]/30',
      specs: ['Nitrogen flushed foil packs', '5-ply corrugated outer cartons', 'Zero oxidation shield'],
      suitableFor: 'Cashews · Almonds · Pistachios'
    },
    {
      num: '03',
      title: 'Private Label & Retail Packaging',
      category: 'Supermarkets & Brands',
      desc: 'Custom-designed stand-up pouches, BOPP bulk bags, and branded master cartons complete with specification panels and batch printing.',
      icon: Store,
      badge: 'Custom Branding',
      badgeColor: 'bg-[#E96345]/15 text-[#E96345] border border-[#E96345]/30',
      specs: ['Custom brand artwork', 'Custom specification panels', 'Zipper & heat-sealed closures'],
      suitableFor: 'Hypermarkets · Retail Chains'
    },
    {
      num: '04',
      title: 'Ocean Cargo Container Protection',
      category: 'Maritime Freight',
      desc: 'Full container load (FCL) preparation featuring industrial desiccant moisture poles, kraft paper lining, floor cushioning, and heavy-duty container security bolt seals.',
      icon: ShieldCheck,
      badge: 'Cargo Protection',
      badgeColor: 'bg-[#18372A]/10 text-[#18372A] border border-[#18372A]/20',
      specs: ['Industrial desiccant poles', 'Kraft paper thermal barrier', 'Heavy-duty bolt seals'],
      suitableFor: '20ft & 40ft FCL Sea Freight'
    }
  ]

  // B2B Industry Sectors Served
  const industrySectors = [
    {
      num: '01',
      title: 'Supermarket & Hypermarket Chains',
      category: 'Retail Distribution',
      icon: Store,
      badge: 'Retail Distribution',
      badgeColor: 'bg-[#18372A]/10 text-[#18372A] border border-[#18372A]/20',
      description: 'Shelf-stable bulk supplies, wholesale master cartons, and regular palletized replenishment across GCC retail chains.',
      points: ['Private labeling support', 'Custom carton packaging', 'Batch traceability & labeling']
    },
    {
      num: '02',
      title: 'Food Processors & Spice Blenders',
      category: 'Industrial Manufacturing',
      icon: Factory,
      badge: 'Industrial Processing',
      badgeColor: 'bg-[#C9A45C]/15 text-[#8C6D28] border border-[#C9A45C]/30',
      description: 'Standardized volatile oil parameters, uniform mesh sizing, low moisture levels, and quality testing for seasoning and sauce formulation.',
      points: ['Guaranteed moisture thresholds', 'Uniform mesh specifications', 'Purity & quality verification']
    },
    {
      num: '03',
      title: 'Wholesale Re-Packers & Bulk Traders',
      category: 'Commercial Wholesale',
      icon: Box,
      badge: 'Commercial Re-Packaging',
      badgeColor: 'bg-[#E96345]/15 text-[#E96345] border border-[#E96345]/30',
      description: 'Export-grade bulk PP woven sacks with polyethylene (PE) moisture-barrier inner liners, optimized for 20ft & 40ft container stuffing.',
      points: ['20ft & 40ft FCL container loads', 'Heavy-duty multi-ply bags', 'Direct port-to-port CIF delivery']
    }
  ]

  // Continuous automatic slide progression (7.5s per slide so slow motion stays comfortably in frame)
  const SLIDE_DURATION = 7500

  const restartTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current)
    timerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % premiumSlides.length)
    }, SLIDE_DURATION)
  }, [premiumSlides.length])

  useEffect(() => {
    if (isHeroPaused) {
      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
      return
    }
    restartTimer()
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
    }
  }, [isHeroPaused, restartTimer])

  const active = premiumSlides[currentSlide]

  return (
    <div className="bg-[#F7F4EC] text-[#252820] font-body">

      {/* ─── 1. ULTRA-PREMIUM SPREAD HERO (CINEMATIC & EDITORIAL) ─── */}
      <section
        className="relative h-[100dvh] min-h-[560px] sm:min-h-0 sm:h-[700px] lg:h-[750px] w-full flex items-center justify-center overflow-hidden bg-[#18120E] select-none"
        style={{ WebkitTouchCallout: 'none' }}
        onTouchStart={() => setIsHeroPaused(true)}
        onTouchEnd={() => setIsHeroPaused(false)}
        onTouchCancel={() => setIsHeroPaused(false)}
        onMouseDown={() => setIsHeroPaused(true)}
        onMouseUp={() => setIsHeroPaused(false)}
        onMouseLeave={() => setIsHeroPaused(false)}
      >

        {/* Dynamic Background Image Layers with Smooth 700ms Cross-fade & GPU-Composited Motion */}
        {premiumSlides.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 pointer-events-none transition-opacity duration-700 ease-in-out ${idx === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
          >
            {/* Rotate 90deg on mobile portrait so widescreen spreads fit full 100dvh at smaller, uncropped scale */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-90 w-[100dvh] min-w-[560px] h-[100vw] sm:static sm:translate-x-0 sm:translate-y-0 sm:rotate-0 sm:w-full sm:min-w-0 sm:h-full">
              <img
                src={slide.image}
                alt={slide.category}
                style={{ animationPlayState: isHeroPaused ? 'paused' : 'running' }}
                className={`w-full h-full object-cover object-center brightness-[0.88] ${idx === currentSlide ? `animate-hero-pan-${idx}` : ''
                  }`}
              />
            </div>
          </div>
        ))}

        {/* Studio Radial Vignette & Warm Ambient Depth */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(37, 17, 11, 0.36) 0%, rgba(24, 55, 42, 0.56) 60%, rgba(18, 14, 12, 0.76) 100%)'
          }}
        />

        {/* Bottom gradient blend */}
        <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#18120E]/75 to-transparent pointer-events-none" />

        {/* Centerpiece Luxury Content (with Header Clearance) */}
        <div className="relative z-30 max-w-4xl mx-auto px-6 text-center flex flex-col items-center justify-center pt-20 sm:pt-24">

          {/* Category Tag */}
          <div className="mb-4 inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#18372A]/80 border border-[#C9A45C]/40 backdrop-blur-md shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C9A45C] animate-pulse" />
            <span className="font-ui text-[11px] font-bold tracking-[0.25em] text-[#C9A45C] uppercase">
              {active.tag}
            </span>
          </div>

          {/* Headline Container */}
          <div className="min-h-[110px] sm:min-h-[140px] lg:min-h-[160px] flex items-center justify-center">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-heading text-[#FFFFFF] tracking-tight leading-[1.08] drop-shadow-lg">
              <span>{active.title1}</span>
              <br />
              <span className="italic font-light text-[#C9A45C]">
                {active.title2}
              </span>
            </h1>
          </div>

          {/* Description Container */}
          <div className="min-h-[48px] sm:min-h-[56px] flex items-center justify-center mt-3 mb-8">
            <p className="text-[#F7F4EC]/90 text-sm sm:text-base max-w-xl mx-auto font-body leading-relaxed drop-shadow-xs font-light">
              {active.description}
            </p>
          </div>

          {/* Primary Action Button (Warm Coral CTA) */}
          <div className="flex items-center justify-center">
            <Link
              to={active.primaryLink}
              className="bg-[#E96345] hover:bg-[#d85535] text-white font-ui font-bold text-xs uppercase tracking-[0.14em] px-9 py-4 rounded-full shadow-lg shadow-[#E96345]/30 transition-all duration-300 hover:scale-105 flex items-center gap-2.5 cursor-pointer"
            >
              <span>{active.primaryBtn}</span>
              <ArrowRight size={14} />
            </Link>
          </div>

        </div>

        {/* Bottom Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5">
          {premiumSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setCurrentSlide(idx)
                restartTimer()
              }}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${idx === currentSlide ? 'w-8 bg-[#E96345]' : 'w-2.5 bg-white/40 hover:bg-white/70'
                }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* ─── 2. HIGHLIGHTS STRIP (REFINED EDITORIAL BAR) ─── */}
      <section className="bg-[#FFFFFF] border-b border-[#E7E2D5] py-8 px-6 sm:px-12 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30, scale: 0.90 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3.5 group"
          >
            <div className="w-12 h-12 rounded-xl bg-[#F7F4EC] border border-[#E7E2D5] text-[#18372A] group-hover:bg-[#18372A] group-hover:text-[#C9A45C] flex items-center justify-center flex-shrink-0 transition-colors shadow-2xs">
              <Globe size={22} />
            </div>
            <div>
              <div className="font-ui text-xs font-bold uppercase tracking-wider text-[#18372A]">Direct Sourcing</div>
              <div className="font-body text-xs text-[#252820]/70 mt-0.5">Origin plantations across 8+ countries</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30, scale: 0.90 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3.5 group"
          >
            <div className="w-12 h-12 rounded-xl bg-[#F7F4EC] border border-[#E7E2D5] text-[#18372A] group-hover:bg-[#18372A] group-hover:text-[#C9A45C] flex items-center justify-center flex-shrink-0 transition-colors shadow-2xs">
              <ShieldCheck size={22} />
            </div>
            <div>
              <div className="font-ui text-xs font-bold uppercase tracking-wider text-[#18372A]">Quality Graded</div>
              <div className="font-body text-xs text-[#252820]/70 mt-0.5">Strict physical sorting &amp; quality assurance</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30, scale: 0.90 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3.5 group"
          >
            <div className="w-12 h-12 rounded-xl bg-[#F7F4EC] border border-[#E7E2D5] text-[#18372A] group-hover:bg-[#18372A] group-hover:text-[#C9A45C] flex items-center justify-center flex-shrink-0 transition-colors shadow-2xs">
              <Truck size={22} />
            </div>
            <div>
              <div className="font-ui text-xs font-bold uppercase tracking-wider text-[#18372A]">Containerized Bulk</div>
              <div className="font-body text-xs text-[#252820]/70 mt-0.5">FCL &amp; palletized commercial shipping</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30, scale: 0.90 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3.5 group"
          >
            <div className="w-12 h-12 rounded-xl bg-[#F7F4EC] border border-[#E7E2D5] text-[#18372A] group-hover:bg-[#18372A] group-hover:text-[#C9A45C] flex items-center justify-center flex-shrink-0 transition-colors shadow-2xs">
              <Award size={22} />
            </div>
            <div>
              <div className="font-ui text-xs font-bold uppercase tracking-wider text-[#18372A]">Dubai Trading Hub</div>
              <div className="font-body text-xs text-[#252820]/70 mt-0.5">Fast GCC &amp; worldwide re-export distribution</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── 3. COMPANY HERITAGE & OVERVIEW (EDITORIAL MAGAZINE LAYOUT) ─── */}
      <section className="py-20 lg:py-24 px-6 sm:px-12 bg-[#F7F4EC] overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -48, scale: 0.88 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.12 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="font-ui text-xs font-bold uppercase tracking-[0.25em] text-[#C9A45C] mb-3 flex items-center gap-2">
              <span className="w-6 h-[1.5px] bg-[#C9A45C]" />
              <span>About Ard Al Jannat</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#18372A] mb-6 leading-tight">
              A Trusted Partner for International Food Commodity Trade
            </h2>
            <p className="font-body text-[#252820]/80 text-sm sm:text-base leading-relaxed mb-4">
              Headquartered in Dubai, United Arab Emirates, <strong className="text-[#18372A] font-semibold">Ard Al Jannat Foodstuff Trading LLC</strong> is an established international export merchant connecting major agricultural growers with supermarket groups, wholesale repackers, and food processing manufacturers throughout the Middle East and worldwide.
            </p>
            <p className="font-body text-[#252820]/80 text-sm sm:text-base leading-relaxed mb-6">
              Directed by <strong className="text-[#18372A] font-semibold">Muhammad Usman</strong>, Managing Director, we uphold stringent export standards, honest commercial ethics, and disciplined maritime shipping schedules across every container traded.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <motion.div
                initial={{ opacity: 0, x: -24, scale: 0.90 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#FFFFFF] p-5 rounded-xl border-l-4 border-[#18372A] border border-[#E7E2D5] shadow-xs"
              >
                <div className="font-heading text-3xl font-bold text-[#18372A]">
                  <StatCounter end={6} duration={1.6} />
                </div>
                <div className="font-ui text-xs text-[#252820]/70 uppercase tracking-wider font-semibold mt-1">Core Commodities</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -24, scale: 0.90 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#FFFFFF] p-5 rounded-xl border-l-4 border-[#C9A45C] border border-[#E7E2D5] shadow-xs"
              >
                <div className="font-heading text-3xl font-bold text-[#18372A]">
                  <StatCounter end={100} suffix="%" duration={1.8} />
                </div>
                <div className="font-ui text-xs text-[#252820]/70 uppercase tracking-wider font-semibold mt-1">Direct Export</div>
              </motion.div>
            </div>

            <Link
              to="/about"
              className="inline-flex items-center gap-2.5 bg-[#18372A] text-white hover:bg-[#25110B] font-ui text-xs font-semibold uppercase tracking-wider px-7 py-3.5 rounded-full transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <span>View Company Details</span>
              <ArrowRight size={14} className="text-[#C9A45C]" />
            </Link>
          </motion.div>

          {/* Export Shipping Image with Refined Editorial Frame (Right-to-Left + Low-to-High Zoom) */}
          <motion.div
            initial={{ opacity: 0, x: 48, scale: 0.88 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.12 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#E7E2D5] bg-[#FFFFFF] group">
              <img
                src="/images/export_shipping.jpg"
                alt="International container export cargo shipping operations"
                className="w-full h-[380px] sm:h-[450px] object-cover group-hover:scale-104 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#18120E]/85 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 bg-[#FFFFFF]/95 backdrop-blur-md p-3.5 rounded-xl border border-[#E7E2D5] shadow-md flex items-center justify-between">
                <div className="font-ui text-xs font-semibold text-[#18372A]">
                  International Container Export Operations · Dubai Port Gateway
                </div>
                <span className="w-2 h-2 rounded-full bg-[#C9A45C]" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── EXPORT PORTFOLIO SECTION (SCROLL-PARALLAX ANIMATION, WHITE BG) ─── */}
      <section className="py-20 lg:py-24 bg-white border-t border-b border-gray-200 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.92 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-7xl mx-auto px-4 mb-12 lg:mb-14 text-center"
        >
          <div className="font-ui text-xs font-bold uppercase tracking-[0.25em] text-[#C9A45C] mb-3 flex items-center justify-center gap-2">
            <span className="w-6 h-[1.5px] bg-[#C9A45C]" />
            <span>Export Portfolio</span>
            <span className="w-6 h-[1.5px] bg-[#C9A45C]" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#18372A] mt-2">
            Our Core Commodity Categories
          </h2>
          <p className="font-body text-[#252820]/75 text-sm sm:text-base mt-3 max-w-2xl mx-auto leading-relaxed">
            Directly sourced, quality graded, and containerized for international commercial supply.
          </p>
        </motion.div>

        {/* Asymmetric Product Grid Layout (Native HTML / Tailwind with Real Selectable Text & Vector Curves) */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-3.5 sm:gap-5 lg:gap-6 items-stretch">

            {/* 1. COFFEE: Large Left Card (spans full height on desktop, compact 155px height on mobile) */}
            <motion.div
              initial={{ opacity: 0, x: -42, scale: 0.88 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.12 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[420px] mx-auto lg:max-w-none lg:w-[30%] lg:flex-shrink-0"
            >
              <Link
                to="/products#coffee"
                className="group relative flex flex-row lg:flex-col justify-between w-full h-[155px] sm:h-[180px] lg:h-full lg:aspect-[288/322] rounded-[20px] overflow-hidden border border-[#C9A45C]/45 bg-[#FAF5E8] shadow-xs hover:shadow-2xl hover:border-[#D4AF37] lg:hover:-translate-y-2 lg:hover:scale-[1.01] transition-all duration-300 ease-out cursor-pointer"
              >
                {/* Product Photography */}
                <div className="relative w-[58%] sm:w-[60%] lg:w-full h-full lg:h-[64%] overflow-hidden flex-shrink-0 bg-white">
                  <CategoryMotionImage
                    src="/images/green_coffee.jpg"
                    alt="COFFEE"
                    fallback="/images/grid/coffee_photo.jpg"
                    variant={0}
                  />
                  {/* Wave on right for mobile/tablet */}
                  <div className="block lg:hidden absolute top-0 bottom-0 -right-[1px] w-7 sm:w-9 h-full pointer-events-none z-10">
                    <svg viewBox="0 0 32 100" preserveAspectRatio="none" className="w-full h-full text-[#FAF5E8]">
                      <path d="M32,0 L0,0 C20,28 20,72 0,100 L32,100 Z" fill="currentColor" />
                      <path d="M0,0 C20,28 20,72 0,100" fill="none" stroke="#C9A45C" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>
                  {/* Wave on bottom for desktop */}
                  <div className="hidden lg:block absolute -bottom-[1px] left-0 right-0 w-full h-8 pointer-events-none z-10">
                    <svg viewBox="0 0 100 24" preserveAspectRatio="none" className="w-full h-full text-[#FAF5E8]">
                      <path d="M0,24 L0,0 C30,18 70,18 100,0 L100,24 Z" fill="currentColor" />
                      <path d="M0,0 C30,18 70,18 100,0" fill="none" stroke="#C9A45C" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>

                {/* Cream Info Area */}
                <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-3 sm:p-4 lg:p-5 text-center bg-[#FAF5E8]">
                  <div className="flex items-center justify-center mb-1">
                    <img
                      src="/Icon/logo_symbol.png"
                      alt="Logo"
                      className="h-5 sm:h-6 lg:h-8 w-auto object-contain drop-shadow-xs group-hover:scale-110 transition-transform duration-300"
                      onError={(e) => {
                        e.currentTarget.onerror = null
                        e.currentTarget.src = '/Icon/Logo.png'
                      }}
                    />
                  </div>
                  <h3 className="font-serif font-bold text-base sm:text-lg lg:text-2xl text-[#173D2B] tracking-[0.08em] lg:tracking-[0.1em] uppercase group-hover:text-[#25110B] transition-colors leading-tight">
                    COFFEE
                  </h3>
                  <span className="w-8 sm:w-10 lg:w-14 h-[2px] bg-[#C9A45C]/75 mt-1.5 rounded-full group-hover:w-14 group-hover:bg-[#C9A45C] transition-all duration-300" />
                </div>
              </Link>
            </motion.div>

            {/* Right Side: 2 Rows (Row 1: Spices & Nuts, Row 2: Dry Fruits, Rice, Peas & Lentils) */}
            <div className="w-full max-w-[420px] mx-auto sm:max-w-none flex-1 flex flex-col justify-between gap-3.5 sm:gap-5 lg:gap-6">

              {/* Row 1: Spices (334x153) & Nuts (336x153) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-5 lg:gap-6">
                {/* 2. SPICES */}
                <motion.div
                  initial={{ opacity: 0, x: 42, scale: 0.88 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.12 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    to="/products#spices"
                    className="group relative flex flex-row items-stretch w-full h-[155px] sm:h-auto sm:aspect-[334/153] rounded-[20px] overflow-hidden border border-[#C9A45C]/45 bg-[#FAF5E8] shadow-xs hover:shadow-2xl hover:border-[#D4AF37] lg:hover:-translate-y-2 lg:hover:scale-[1.01] transition-all duration-300 ease-out cursor-pointer"
                  >
                    <div className="relative w-[58%] sm:w-[64%] h-full overflow-hidden flex-shrink-0 bg-white">
                      <CategoryMotionImage
                        src="/images/manjal.jpg"
                        alt="SPICES"
                        fallback="/images/spices.jpg"
                        isContain
                        variant={1}
                      />
                      <div className="absolute top-0 bottom-0 -right-[1px] w-7 sm:w-10 lg:w-12 h-full pointer-events-none z-10">
                        <svg viewBox="0 0 32 100" preserveAspectRatio="none" className="w-full h-full text-[#FAF5E8]">
                          <path d="M32,0 L0,0 C20,28 20,72 0,100 L32,100 Z" fill="currentColor" />
                          <path d="M0,0 C20,28 20,72 0,100" fill="none" stroke="#C9A45C" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col items-center justify-center p-3 sm:p-4 text-center bg-[#FAF5E8] relative z-10">
                      <div className="flex items-center justify-center mb-1">
                        <img
                          src="/Icon/logo_symbol.png"
                          alt="Logo"
                          className="h-5 sm:h-6 w-auto object-contain drop-shadow-xs group-hover:scale-110 transition-transform duration-300"
                          onError={(e) => {
                            e.currentTarget.onerror = null
                            e.currentTarget.src = '/Icon/Logo.png'
                          }}
                        />
                      </div>
                      <h3 className="font-serif font-bold text-base sm:text-lg lg:text-xl text-[#173D2B] tracking-[0.08em] uppercase group-hover:text-[#25110B] transition-colors leading-tight">
                        SPICES
                      </h3>
                      <span className="w-8 sm:w-10 h-[2px] bg-[#C9A45C]/75 mt-1.5 rounded-full group-hover:w-12 group-hover:bg-[#C9A45C] transition-all duration-300" />
                    </div>
                  </Link>
                </motion.div>

                {/* 3. NUTS */}
                <motion.div
                  initial={{ opacity: 0, x: -36, scale: 0.88 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.12 }}
                  transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    to="/products#nuts"
                    className="group relative flex flex-row items-stretch w-full h-[155px] sm:h-auto sm:aspect-[336/153] rounded-[20px] overflow-hidden border border-[#C9A45C]/45 bg-[#FAF5E8] shadow-xs hover:shadow-2xl hover:border-[#D4AF37] lg:hover:-translate-y-2 lg:hover:scale-[1.01] transition-all duration-300 ease-out cursor-pointer"
                  >
                    <div className="relative w-[58%] sm:w-[62%] h-full overflow-hidden flex-shrink-0 bg-white">
                      <CategoryMotionImage
                        src="/images/nuts.jpg"
                        alt="NUTS"
                        fallback="/images/grid/nuts_photo.jpg"
                        isContain
                        variant={2}
                      />
                      <div className="absolute top-0 bottom-0 -right-[1px] w-7 sm:w-10 lg:w-12 h-full pointer-events-none z-10">
                        <svg viewBox="0 0 32 100" preserveAspectRatio="none" className="w-full h-full text-[#FAF5E8]">
                          <path d="M32,0 L0,0 C20,28 20,72 0,100 L32,100 Z" fill="currentColor" />
                          <path d="M0,0 C20,28 20,72 0,100" fill="none" stroke="#C9A45C" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col items-center justify-center p-3 sm:p-4 text-center bg-[#FAF5E8] relative z-10">
                      <div className="flex items-center justify-center mb-1">
                        <img
                          src="/Icon/logo_symbol.png"
                          alt="Logo"
                          className="h-5 sm:h-6 w-auto object-contain drop-shadow-xs group-hover:scale-110 transition-transform duration-300"
                          onError={(e) => {
                            e.currentTarget.onerror = null
                            e.currentTarget.src = '/Icon/Logo.png'
                          }}
                        />
                      </div>
                      <h3 className="font-serif font-bold text-base sm:text-lg lg:text-xl text-[#173D2B] tracking-[0.08em] uppercase group-hover:text-[#25110B] transition-colors leading-tight">
                        NUTS
                      </h3>
                      <span className="w-8 sm:w-10 h-[2px] bg-[#C9A45C]/75 mt-1.5 rounded-full group-hover:w-12 group-hover:bg-[#C9A45C] transition-all duration-300" />
                    </div>
                  </Link>
                </motion.div>
              </div>

              {/* Row 2: Dry Fruits, Rice, Peas & Lentils (Balanced aspect ratio on mobile & desktop) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-5 lg:gap-6">
                {/* 4. DRY FRUITS */}
                <motion.div
                  initial={{ opacity: 0, x: 36, scale: 0.88 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.12 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    to="/products#dry-fruits"
                    className="group relative flex flex-row items-stretch w-full h-[155px] sm:h-auto sm:aspect-[220/153] rounded-[20px] overflow-hidden border border-[#C9A45C]/45 bg-[#FAF5E8] shadow-xs hover:shadow-2xl hover:border-[#D4AF37] lg:hover:-translate-y-2 lg:hover:scale-[1.01] transition-all duration-300 ease-out cursor-pointer"
                  >
                    <div className="relative w-[58%] sm:w-[58%] h-full overflow-hidden flex-shrink-0 bg-white">
                      <CategoryMotionImage
                        src="/images/dryfruits.jpg"
                        alt="DRY FRUITS"
                        fallback="/images/grid/dry-fruits_photo.jpg"
                        isContain
                        variant={3}
                      />
                      <div className="absolute top-0 bottom-0 -right-[1px] w-6 sm:w-8 lg:w-9 h-full pointer-events-none z-10">
                        <svg viewBox="0 0 32 100" preserveAspectRatio="none" className="w-full h-full text-[#FAF5E8]">
                          <path d="M32,0 L0,0 C20,28 20,72 0,100 L32,100 Z" fill="currentColor" />
                          <path d="M0,0 C20,28 20,72 0,100" fill="none" stroke="#C9A45C" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col items-center justify-center p-2.5 sm:p-2 text-center bg-[#FAF5E8] relative z-10">
                      <div className="flex items-center justify-center mb-1 sm:mb-0.5">
                        <img
                          src="/Icon/logo_symbol.png"
                          alt="Logo"
                          className="h-5 sm:h-4 lg:h-5 w-auto object-contain drop-shadow-xs group-hover:scale-110 transition-transform duration-300"
                          onError={(e) => {
                            e.currentTarget.onerror = null
                            e.currentTarget.src = '/Icon/Logo.png'
                          }}
                        />
                      </div>
                      <h3 className="font-serif font-bold text-sm sm:text-xs lg:text-[15px] text-[#173D2B] tracking-[0.06em] uppercase group-hover:text-[#25110B] transition-colors leading-tight">
                        <span className="inline sm:block">DRY </span>
                        <span className="inline sm:block">FRUITS</span>
                      </h3>
                      <span className="w-7 sm:w-6 lg:w-8 h-[2px] bg-[#C9A45C]/75 mt-1 rounded-full group-hover:w-10 group-hover:bg-[#C9A45C] transition-all duration-300" />
                    </div>
                  </Link>
                </motion.div>

                {/* 5. RICE */}
                <motion.div
                  initial={{ opacity: 0, x: -36, scale: 0.88 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.12 }}
                  transition={{ duration: 0.7, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    to="/products#rice"
                    className="group relative flex flex-row items-stretch w-full h-[155px] sm:h-auto sm:aspect-[220/153] rounded-[20px] overflow-hidden border border-[#C9A45C]/45 bg-[#FAF5E8] shadow-xs hover:shadow-2xl hover:border-[#D4AF37] lg:hover:-translate-y-2 lg:hover:scale-[1.01] transition-all duration-300 ease-out cursor-pointer"
                  >
                    <div className="relative w-[58%] sm:w-[58%] h-full overflow-hidden flex-shrink-0 bg-white">
                      <CategoryMotionImage
                        src="/images/rice.jpg"
                        alt="RICE"
                        fallback="/images/grid/rice_photo.jpg"
                        isContain
                        variant={4}
                      />
                      <div className="absolute top-0 bottom-0 -right-[1px] w-6 sm:w-8 lg:w-9 h-full pointer-events-none z-10">
                        <svg viewBox="0 0 32 100" preserveAspectRatio="none" className="w-full h-full text-[#FAF5E8]">
                          <path d="M32,0 L0,0 C20,28 20,72 0,100 L32,100 Z" fill="currentColor" />
                          <path d="M0,0 C20,28 20,72 0,100" fill="none" stroke="#C9A45C" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col items-center justify-center p-2.5 sm:p-2 text-center bg-[#FAF5E8] relative z-10">
                      <div className="flex items-center justify-center mb-1 sm:mb-0.5">
                        <img
                          src="/Icon/logo_symbol.png"
                          alt="Logo"
                          className="h-5 sm:h-4 lg:h-5 w-auto object-contain drop-shadow-xs group-hover:scale-110 transition-transform duration-300"
                          onError={(e) => {
                            e.currentTarget.onerror = null
                            e.currentTarget.src = '/Icon/Logo.png'
                          }}
                        />
                      </div>
                      <h3 className="font-serif font-bold text-sm sm:text-xs lg:text-[15px] text-[#173D2B] tracking-[0.06em] uppercase group-hover:text-[#25110B] transition-colors leading-tight">
                        RICE
                      </h3>
                      <span className="w-7 sm:w-6 lg:w-8 h-[2px] bg-[#C9A45C]/75 mt-1 rounded-full group-hover:w-10 group-hover:bg-[#C9A45C] transition-all duration-300" />
                    </div>
                  </Link>
                </motion.div>

                {/* 6. PEAS & LENTILS */}
                <motion.div
                  initial={{ opacity: 0, x: 36, scale: 0.88 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.12 }}
                  transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    to="/products#peas-lentils"
                    className="group relative flex flex-row items-stretch w-full h-[155px] sm:h-auto sm:aspect-[220/153] rounded-[20px] overflow-hidden border border-[#C9A45C]/45 bg-[#FAF5E8] shadow-xs hover:shadow-2xl hover:border-[#D4AF37] lg:hover:-translate-y-2 lg:hover:scale-[1.01] transition-all duration-300 ease-out cursor-pointer"
                  >
                    <div className="relative w-[58%] sm:w-[58%] h-full overflow-hidden flex-shrink-0 bg-white">
                      <CategoryMotionImage
                        src="/images/peas_lentils.jpg"
                        alt="PEAS & LENTILS"
                        fallback="/images/grid/peas-lentils_photo.jpg"
                        variant={5}
                      />
                      <div className="absolute top-0 bottom-0 -right-[1px] w-6 sm:w-8 lg:w-9 h-full pointer-events-none z-10">
                        <svg viewBox="0 0 32 100" preserveAspectRatio="none" className="w-full h-full text-[#FAF5E8]">
                          <path d="M32,0 L0,0 C20,28 20,72 0,100 L32,100 Z" fill="currentColor" />
                          <path d="M0,0 C20,28 20,72 0,100" fill="none" stroke="#C9A45C" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col items-center justify-center p-2.5 sm:p-2 text-center bg-[#FAF5E8] relative z-10">
                      <div className="flex items-center justify-center mb-1 sm:mb-0.5">
                        <img
                          src="/Icon/logo_symbol.png"
                          alt="Logo"
                          className="h-5 sm:h-4 lg:h-5 w-auto object-contain drop-shadow-xs group-hover:scale-110 transition-transform duration-300"
                          onError={(e) => {
                            e.currentTarget.onerror = null
                            e.currentTarget.src = '/Icon/Logo.png'
                          }}
                        />
                      </div>
                      <h3 className="font-serif font-bold text-xs sm:text-[11px] lg:text-xs text-[#173D2B] tracking-[0.04em] uppercase group-hover:text-[#25110B] transition-colors leading-tight">
                        <span className="inline sm:block">PEAS &amp; </span>
                        <span className="inline sm:block">LENTILS</span>
                      </h3>
                      <span className="w-7 sm:w-6 lg:w-8 h-[2px] bg-[#C9A45C]/75 mt-1 rounded-full group-hover:w-10 group-hover:bg-[#C9A45C] transition-all duration-300" />
                    </div>
                  </Link>
                </motion.div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ─── 5. DIRECT HARVEST COMMODITIES (FEATURED CROP SELECTIONS) ─── */}
      <section className="py-20 px-4 sm:px-8 bg-[#F7F4EC] border-b border-[#E7E2D5] overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-12">
            <motion.div
              initial={{ opacity: 0, x: -36, scale: 0.90 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="font-ui text-xs uppercase tracking-[0.25em] text-[#C9A45C] font-bold block mb-1">
                Direct Harvest Commodities
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#18372A]">
                Featured Crop Selections
              </h2>
              <p className="font-body text-[#252820]/70 text-sm mt-1 max-w-xl">
                Premium grade agricultural commodities photographed in our commercial trading warehouse.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 36, scale: 0.90 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                to="/products"
                className="inline-flex items-center gap-2 bg-[#18372A] text-white hover:bg-[#25110B] font-ui text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-full transition-all shadow-xs hover:shadow-md"
              >
                <span>Explore All Products</span>
                <ArrowRight size={13} className="text-[#C9A45C]" />
              </Link>
            </motion.div>
          </div>

          {/* Single-Row Professional Commodity Showcase (Continuous Right-to-Left Loop) */}
          <div className="relative marquee-container overflow-hidden py-3 -mx-2 px-2">
            {/* Subtle Left & Right Fade Edges */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-16 bg-gradient-to-r from-[#F7F4EC] via-[#F7F4EC]/70 to-transparent z-20" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-16 bg-gradient-to-l from-[#F7F4EC] via-[#F7F4EC]/70 to-transparent z-20" />

            <div className="flex w-max animate-marquee-rtl">
              {[0, 1].map((loopCopy) => (
                <div
                  key={loopCopy}
                  aria-hidden={loopCopy === 1}
                  className="flex flex-nowrap items-stretch gap-5 sm:gap-6 pr-5 sm:pr-6 flex-shrink-0"
                >
                  {featuredCommodities.map((item, idx) => {
                    const isPistachio = item.name === 'Pistachio'
                    const isDryApricot = item.name === 'Dry Apricot'
                    const categoryLabel = {
                      coffee: 'Coffee',
                      spices: 'Spices',
                      nuts: 'Nuts',
                      'dry-fruits': 'Dry Fruits',
                      rice: 'Basmati Rice',
                    }[item.categoryId] || 'Commodity'

                    return (
                      <Link
                        key={`${loopCopy}-${item.name}`}
                        to={`/products#${item.categoryId}`}
                        tabIndex={loopCopy === 1 ? -1 : undefined}
                        className="group relative w-[250px] sm:w-[275px] lg:w-[295px] flex-shrink-0 rounded-2xl border border-[#E7E2D5] bg-[#FFFFFF] overflow-hidden shadow-xs hover:shadow-xl hover:border-[#C9A45C] hover:-translate-y-1.5 transition-all duration-300 ease-out flex flex-col justify-between text-left cursor-pointer focus:outline-hidden h-[340px] sm:h-[355px]"
                      >
                        {/* Subtle top gold illumination line on hover */}
                        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C9A45C] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20" />

                        {/* Top-Left Brand Emblem */}
                        <div className="absolute top-3 left-3 w-8 h-8 rounded-full bg-white/95 backdrop-blur-xs border border-[#E7E2D5] flex items-center justify-center shadow-2xs pointer-events-none z-10 group-hover:scale-105 transition-transform duration-300">
                          <img
                            src="/Icon/logo_symbol.png"
                            alt="Ard Al Jannat Logo"
                            className="w-5 h-5 object-contain"
                            onError={(e) => {
                              e.currentTarget.onerror = null
                              e.currentTarget.src = '/Icon/Logo.png'
                            }}
                          />
                        </div>

                        {/* Top-Right Category Pill */}
                        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#F7F4EC]/95 backdrop-blur-xs border border-[#E7E2D5] font-ui text-[10px] font-bold uppercase tracking-wider text-[#18372A] pointer-events-none z-10">
                          {categoryLabel}
                        </div>

                        {/* Prominent Product Motion Clip View at Top */}
                        <div className="h-48 sm:h-52 w-full relative overflow-hidden bg-white flex items-center justify-center flex-shrink-0 border-b border-[#E7E2D5]/80">
                          <div className="w-full h-full transition-transform duration-500 group-hover:scale-105">
                            <CategoryMotionImage
                              src={item.homeImage}
                              alt={item.name}
                              isContain={isPistachio || isDryApricot}
                              mobileContain={!isPistachio && !isDryApricot}
                              variant={idx}
                              className={`drop-shadow-xs ${isPistachio
                                ? 'p-3 sm:p-4'
                                ? 'p-1.5 sm:p-2.5'
                                : isDryApricot
                                  ? 'p-2.5 sm:p-3.5'
                                  : 'p-2 sm:p-0'
                                  ? 'p-1 sm:p-2'
                                  : ''
                                }`}
                            />
                          </div>
                        </div>

                        {/* Bottom Info Row: Product Name + Origin + Circular Arrow Button */}
                        <div className="p-4 sm:p-5 flex-1 flex items-center justify-between gap-3 w-full bg-[#FAF7F0]">
                          <div className="min-w-0 flex-1">
                            <h3 className="font-serif font-bold text-base sm:text-lg text-[#18372A] group-hover:text-[#25110B] transition-colors truncate">
                              {item.name}
                            </h3>
                            <div className="flex items-center gap-1.5 text-xs font-ui text-[#252820]/75 mt-1 truncate">
                              <span className="font-semibold text-[#18372A]">Origin:</span>
                              <span className="truncate">{item.origin}</span>
                            </div>
                          </div>

                          <div className="w-9 h-9 rounded-full bg-[#18372A] group-hover:bg-[#C9A45C] text-white flex items-center justify-center shadow-xs group-hover:scale-105 group-hover:shadow-md transition-all duration-300 flex-shrink-0">
                            <ArrowUpRight size={15} className="text-white group-hover:text-[#18372A] transition-colors" />
                          </div>
                        </div>
                      </Link>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── 6. EXPORT PACKAGING & PROCESSING SOLUTIONS ─── */}
      <section className="py-20 lg:py-24 px-6 sm:px-12 bg-[#FFFFFF] border-b border-[#E7E2D5] overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
            <motion.div
              initial={{ opacity: 0, x: -36, scale: 0.90 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="font-ui text-xs font-bold uppercase tracking-[0.25em] text-[#C9A45C] block mb-2">
                Packaging &amp; Processing
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#18372A] tracking-tight">
                Export Packaging &amp; Warehousing Solutions
              </h2>
              <p className="font-body text-[#252820]/75 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
                Engineered export packaging solutions designed to withstand extended maritime voyages, lock in harvest freshness, and prevent humidity damage.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 36, scale: 0.90 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-2.5 bg-[#F7F4EC] border border-[#E7E2D5] px-4 py-2.5 rounded-full font-ui text-xs font-semibold text-[#18372A]"
            >
              <PackageCheck size={18} className="text-[#C9A45C]" />
              <span>Food-Grade Direct Export Packaging</span>
            </motion.div>
          </div>

          {/* Packaging Solutions 4-Column Grid (Old Grid Layout with Smooth Entrance & Interactive Hover Motion) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {packagingSolutions.map((sol, idx) => {
              const IconComp = sol.icon
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -36 : 36, scale: 0.88 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.12 }}
                  transition={{ duration: 0.65, delay: (idx % 2) * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -9, transition: { duration: 0.25, ease: 'easeOut' } }}
                  className="bg-[#FFFFFF] rounded-2xl border border-[#E7E2D5] p-6 sm:p-7 flex flex-col justify-between hover:shadow-2xl hover:border-[#C9A45C] hover:scale-[1.015] transition-all duration-300 group cursor-default relative overflow-hidden"
                >
                  {/* Subtle top gold illumination line on hover */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C9A45C] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div>
                    {/* Header: Floating Icon, Badge & Number */}
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <div className="w-12 h-12 rounded-xl bg-[#F7F4EC] border border-[#E7E2D5] flex items-center justify-center text-[#18372A] shadow-2xs group-hover:bg-[#18372A] group-hover:text-[#C9A45C] group-hover:scale-115 group-hover:-translate-y-1.5 group-hover:rotate-[-4deg] transition-all duration-300">
                        <IconComp size={22} />
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`font-ui text-[10px] font-bold px-2.5 py-1 rounded-full transition-transform duration-300 group-hover:scale-105 ${sol.badgeColor}`}>
                          {sol.badge}
                        </span>
                        <span className="font-heading text-lg font-light text-[#E7E2D5] group-hover:text-[#C9A45C] group-hover:scale-110 transition-all duration-300 select-none">
                          {sol.num}
                        </span>
                      </div>
                    </div>

                    <span className="font-ui text-[10px] font-bold uppercase tracking-wider text-[#252820]/50 block mb-1">
                      {sol.category}
                    </span>
                    <h3 className="font-heading text-lg font-bold text-[#18372A] mb-2 group-hover:text-[#25110B] group-hover:translate-x-1 transition-all duration-300">
                      {sol.title}
                    </h3>
                    <p className="font-body text-xs text-[#252820]/75 leading-relaxed mb-4">
                      {sol.desc}
                    </p>

                    {/* Suitable For Mini Tag Strip */}
                    <div className="mb-4 py-1 px-2.5 rounded-lg bg-[#F7F4EC] border border-[#E7E2D5] flex items-center gap-2 group-hover:border-[#C9A45C]/40 group-hover:bg-[#FAF6ED] transition-colors">
                      <span className="font-ui text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-[#18372A] text-white">
                        For
                      </span>
                      <span className="font-ui text-[11px] font-medium text-[#18372A] truncate">
                        {sol.suitableFor}
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E7E2D5] space-y-2">
                    {sol.specs.map((item, sIdx) => (
                      <div
                        key={sIdx}
                        className="flex items-center gap-2 text-xs text-[#252820]/80 group-hover:translate-x-1 transition-transform duration-300"
                        style={{ transitionDelay: `${sIdx * 45}ms` }}
                      >
                        <CheckCircle2 size={13} className="text-[#18372A] group-hover:text-[#C9A45C] group-hover:scale-115 transition-all duration-300 flex-shrink-0" />
                        <span className="font-ui text-[11px] font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Global Logistics Capabilities Bar */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.90 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 bg-gradient-to-r from-[#18372A] via-[#1e4635] to-[#25110B] text-white p-7 sm:p-9 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-[#C9A45C]/30"
          >
            <div className="space-y-1.5 text-center md:text-left">
              <h4 className="font-heading text-lg sm:text-xl font-bold text-[#FFFFFF]">Standardized International Shipping Terms</h4>
              <p className="font-body text-[#F7F4EC]/85 text-xs sm:text-sm">
                We support flexible contracting: FOB (Origin Ports), CIF (Worldwide Delivery), CFR, and Ex-Warehouse Dubai.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <div className="flex items-center gap-2 bg-[#FFFFFF]/10 backdrop-blur-md px-4 py-2 rounded-full font-ui text-xs font-medium text-white border border-white/10">
                <CheckCircle2 size={14} className="text-[#C9A45C]" />
                <span>20ft &amp; 40ft FCL Bulk</span>
              </div>
              <div className="flex items-center gap-2 bg-[#FFFFFF]/10 backdrop-blur-md px-4 py-2 rounded-full font-ui text-xs font-medium text-white border border-white/10">
                <FileCheck size={14} className="text-[#C9A45C]" />
                <span>Dubai Chamber COO</span>
              </div>
              <div className="flex items-center gap-2 bg-[#FFFFFF]/10 backdrop-blur-md px-4 py-2 rounded-full font-ui text-xs font-medium text-white border border-white/10">
                <ShieldCheck size={14} className="text-[#C9A45C]" />
                <span>Phytosanitary Clearance</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── 7. PRE-SHIPMENT QUALITY ASSURANCE ─── */}
      <section className="bg-[#F7F4EC] py-20 px-6 sm:px-12 border-b border-[#E7E2D5] overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <span className="font-ui text-xs font-bold uppercase tracking-[0.25em] text-[#C9A45C] mb-2 block">
              Quality Assurance
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#18372A]">
              Direct Export Supply Protocol
            </h2>
            <p className="font-body text-[#252820]/75 text-sm mt-3">
              We ensure consistent quality standards before consignments leave port through direct trade controls.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {[
              {
                num: '01',
                icon: ShieldCheck,
                title: 'Quality Verified',
                desc: 'Every batch is selected and graded for moisture, purity, and direct export quality.'
              },
              {
                num: '02',
                icon: Truck,
                title: 'Containerized Export',
                desc: 'Year-round availability with Full Container Load (FCL) and palletized consolidation for distributors and supermarket chains.'
              },
              {
                num: '03',
                icon: Headphones,
                title: 'Instant Commercial Support',
                desc: 'Direct commercial responses via phone and WhatsApp from Managing Director Muhammad Usman within 24 hours.'
              }
            ].map((item, idx) => {
              const IconComp = item.icon
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -36 : 36, scale: 0.88 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.12 }}
                  transition={{ duration: 0.65, delay: (idx % 2) * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -9, transition: { duration: 0.25, ease: 'easeOut' } }}
                  className="p-7 rounded-2xl border border-[#E7E2D5] bg-[#FFFFFF] shadow-xs hover:border-[#C9A45C] hover:shadow-2xl hover:scale-[1.015] transition-all duration-300 flex flex-col sm:flex-row items-start gap-4 group cursor-default relative overflow-hidden"
                >
                  {/* Subtle top gold illumination line on hover */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C9A45C] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="w-13 h-13 rounded-xl bg-[#F7F4EC] border border-[#E7E2D5] text-[#18372A] flex items-center justify-center flex-shrink-0 shadow-2xs group-hover:bg-[#18372A] group-hover:text-[#C9A45C] group-hover:scale-115 group-hover:-translate-y-1.5 group-hover:rotate-[-4deg] transition-all duration-300">
                    <IconComp size={24} />
                  </div>
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="font-heading text-lg font-bold text-[#18372A] group-hover:text-[#25110B] group-hover:translate-x-1 transition-all duration-300">
                        {item.title}
                      </h3>
                      <span className="font-heading text-base font-light text-[#E7E2D5] group-hover:text-[#C9A45C] transition-colors select-none">
                        {item.num}
                      </span>
                    </div>
                    <p className="font-body text-xs sm:text-sm text-[#252820]/75 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── 8. COMMERCIAL EXPORT & B2B INDUSTRY SECTORS ─── */}
      <section className="py-20 px-6 sm:px-12 bg-[#FFFFFF] border-b border-[#E7E2D5] overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <span className="font-ui text-xs font-bold uppercase tracking-[0.25em] text-[#C9A45C] mb-2 block">
              B2B Commercial Solutions
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#18372A]">
              Serving Key International Food Sectors
            </h2>
            <p className="font-body text-[#252820]/75 text-sm mt-3 leading-relaxed">
              From industrial manufacturing ingredients to supermarket retail programs, our flexible bulk packaging and calibrated grading meet exact commercial specifications.
            </p>
          </motion.div>

          {/* B2B Industry Sectors 3-Column Grid with Smooth Entrance & Interactive Hover Motion */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {industrySectors.map((sector, idx) => {
              const IconComp = sector.icon
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -36 : 36, scale: 0.88 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.12 }}
                  transition={{ duration: 0.65, delay: (idx % 2) * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -9, transition: { duration: 0.25, ease: 'easeOut' } }}
                  className="bg-[#FFFFFF] rounded-2xl border border-[#E7E2D5] p-6 sm:p-7 flex flex-col justify-between hover:shadow-2xl hover:border-[#C9A45C] hover:scale-[1.015] transition-all duration-300 group cursor-default relative overflow-hidden"
                >
                  {/* Subtle top gold illumination line on hover */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C9A45C] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div>
                    {/* Header: Floating Icon, Badge & Number */}
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <div className="w-12 h-12 rounded-xl bg-[#F7F4EC] border border-[#E7E2D5] flex items-center justify-center text-[#18372A] shadow-2xs group-hover:bg-[#18372A] group-hover:text-[#C9A45C] group-hover:scale-115 group-hover:-translate-y-1.5 group-hover:rotate-[-4deg] transition-all duration-300">
                        <IconComp size={22} />
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`font-ui text-[10px] font-bold px-2.5 py-1 rounded-full transition-transform duration-300 group-hover:scale-105 ${sector.badgeColor}`}>
                          {sector.badge}
                        </span>
                        <span className="font-heading text-lg font-light text-[#E7E2D5] group-hover:text-[#C9A45C] group-hover:scale-110 transition-all duration-300 select-none">
                          {sector.num}
                        </span>
                      </div>
                    </div>

                    <span className="font-ui text-[10px] font-bold uppercase tracking-wider text-[#252820]/50 block mb-1">
                      {sector.category}
                    </span>
                    <h3 className="font-heading text-lg font-bold text-[#18372A] mb-2 group-hover:text-[#25110B] group-hover:translate-x-1 transition-all duration-300">
                      {sector.title}
                    </h3>
                    <p className="font-body text-xs text-[#252820]/75 leading-relaxed mb-6">
                      {sector.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E7E2D5] space-y-2">
                    {sector.points.map((pt, pIdx) => (
                      <div
                        key={pIdx}
                        className="flex items-center gap-2 text-xs text-[#252820]/80 group-hover:translate-x-1 transition-transform duration-300"
                        style={{ transitionDelay: `${pIdx * 45}ms` }}
                      >
                        <CheckCircle2 size={13} className="text-[#18372A] group-hover:text-[#C9A45C] group-hover:scale-115 transition-all duration-300 flex-shrink-0" />
                        <span className="font-ui font-medium text-[11px] sm:text-xs">{pt}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── 9. COMMERCIAL DESK SECTION (CALLOUT BOX) ─── */}
      <section className="bg-[#F7F4EC] text-[#252820] py-18 px-6 sm:px-12 border-b border-[#E7E2D5] overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left bg-[#FFFFFF] p-8 sm:p-12 rounded-3xl border border-[#E7E2D5] shadow-md">
          <motion.div
            initial={{ opacity: 0, x: -40, scale: 0.88 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="font-ui text-xs uppercase tracking-[0.25em] text-[#C9A45C] font-bold block mb-1">
              Commercial Desk
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-[#18372A] mt-1 mb-2">
              Have a Specific Requirement or Looking for Wholesale Samples?
            </h2>
            <p className="font-body text-[#252820]/75 text-sm max-w-xl">
              Connect directly with Managing Director Muhammad Usman and our procurement specialists for CIF / FOB quotations.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.88 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center justify-center gap-3.5"
          >
            <a
              href="tel:+971506882868"
              className="inline-flex items-center gap-2 bg-[#FFFFFF] text-[#18372A] font-ui font-semibold text-xs px-5 py-3.5 rounded-full border border-[#E7E2D5] hover:bg-[#F7F4EC] transition-colors shadow-xs cursor-pointer"
            >
              <Phone size={14} className="text-[#C9A45C]" />
              <span>Call +971 50 6882868</span>
            </a>

            <a
              href="https://wa.me/971506882868"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-black font-ui font-bold text-xs px-5 py-3.5 rounded-full hover:bg-[#20ba59] transition-colors shadow-xs cursor-pointer"
            >
              <WhatsAppIcon size={16} className="text-black" />
              <span>WhatsApp Message</span>
            </a>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#E96345] hover:bg-[#d85535] text-white font-ui font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-full transition-all shadow-md shadow-[#E96345]/20 cursor-pointer"
            >
              <span>Contact Trade Desk</span>
              <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  )
}