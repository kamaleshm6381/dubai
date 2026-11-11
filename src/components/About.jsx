import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { CheckCircle2, Globe, Shield, Sparkles } from 'lucide-react'

const highlights = [
  { icon: <Shield size={18} />, label: 'Direct Sourcing', desc: 'No middlemen. Directly from trusted farmers in South Asia & the Middle East.' },
  { icon: <CheckCircle2 size={18} />, label: 'Strict QC Checks', desc: 'Moisture, aroma, grade & purity tested before every dispatch.' },
  { icon: <Globe size={18} />, label: 'GCC & Global Reach', desc: 'Reliable bulk logistics serving UAE, Oman, and international markets.' },
  { icon: <Sparkles size={18} />, label: 'Consistent Supply', desc: 'Year-round availability with locked contract pricing options.' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" ref={ref} className="py-28 md:py-36 bg-[#0a0f0a] relative overflow-hidden">
      {/* Decorative ambient spots */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-[#c9a84c]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-72 h-72 bg-[#27ae60]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left: Graphic Composition */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.6, 0.05, 0.01, 0.9] }}
            className="relative"
          >
            {/* Main visual box */}
            <div className="relative border border-white/10 p-2">
              <div className="bg-gradient-to-br from-[#1a2a1a] via-[#101c10] to-[#0a120a] p-8 md:p-12 relative overflow-hidden">

                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#c9a84c]" />
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#c9a84c]" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#c9a84c]" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#c9a84c]" />

                {/* Central graphic */}
                <div className="text-center py-8">
                  <div className="w-20 h-20 mx-auto mb-6 relative">
                    <div className="absolute inset-0 border border-[#c9a84c]/30 rounded-full animate-spin" style={{ animationDuration: '20s' }} />
                    <div className="absolute inset-2 border border-dashed border-[#c9a84c]/20 rounded-full animate-spin" style={{ animationDuration: '12s', animationDirection: 'reverse' }} />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-3xl font-bold text-[#c9a84c]" style={{ fontFamily: 'Playfair Display' }}>A</span>
                    </div>
                  </div>

                  <div className="text-2xl md:text-3xl font-light text-white mb-2" style={{ fontFamily: 'Playfair Display' }}>
                    Ard Al Jannat
                  </div>
                  <div className="text-xs text-[#c9a84c] tracking-[0.4em] uppercase font-semibold mb-6">
                    Foodstuff Trading LLC
                  </div>

                  <div className="h-px w-24 mx-auto bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent mb-6" />

                  <p className="text-white/40 text-xs tracking-widest uppercase">
                    Dubai, United Arab Emirates
                  </p>
                  <p className="text-white/30 text-xs tracking-wider mt-1">
                    Spices · Nuts · Green Coffee · Dry Fruits · Rice · Lentils
                  </p>
                </div>
              </div>
            </div>

            {/* Floating stats card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute -bottom-6 -right-4 md:-bottom-8 md:-right-8 bg-[#c9a84c] text-black p-6 shadow-2xl"
            >
              <div className="text-3xl md:text-4xl font-black" style={{ fontFamily: 'Playfair Display' }}>10+</div>
              <div className="text-[10px] tracking-[0.25em] uppercase font-bold mt-0.5">Years of Trading Excellence</div>
            </motion.div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.6, 0.05, 0.01, 0.9] }}
          >
            {/* Tag */}
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-8 bg-[#c9a84c]" />
              <span className="text-[#c9a84c] text-xs tracking-[0.4em] uppercase font-semibold">About The Company</span>
            </div>

            {/* Heading */}
            <h2
              className="text-4xl md:text-5xl font-light text-white leading-tight mb-6"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Connecting World Farms to{' '}
              <span className="gold-text font-normal italic">GCC Markets</span>
            </h2>

            {/* Description */}
            <p className="text-white/60 text-sm leading-7 mb-4">
              <strong className="text-white font-medium">Ard Al Jannat Foodstuff Trading LLC</strong> is a Dubai-based,
              forward-looking trading house established to supply the highest grade agricultural commodities.
              We specialize in the bulk import, export, and regional distribution of spices, premium nuts,
              unroasted green coffee, sun-dried fruits, aromatic basmati rice, and protein-packed pulses.
            </p>

            <p className="text-white/60 text-sm leading-7 mb-8">
              Under the visionary leadership of <strong className="text-[#c9a84c]">Muhammad Usman</strong>, Managing Director,
              we have built reliable procurement channels that guarantee purity, consistency, and competitive pricing for
              supermarkets, distributors, and food processors across the region.
            </p>

            {/* Highlights Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {highlights.map((h, i) => (
                <motion.div
                  key={h.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                  className="p-4 border border-white/10 hover:border-[#c9a84c]/50 transition-colors group bg-white/[0.02]"
                >
                  <div className="text-[#c9a84c] mb-2 group-hover:scale-110 transition-transform w-fit">
                    {h.icon}
                  </div>
                  <div className="text-white font-medium text-xs tracking-wider uppercase mb-1">{h.label}</div>
                  <div className="text-white/40 text-xs leading-5">{h.desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
