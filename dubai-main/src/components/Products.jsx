import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'

const categories = [
  {
    id: 'coffee',
    num: '01',
    name: 'Green Coffee',
    tagline: 'Pure & Unroasted',
    color: '#27ae60',
    colorLight: '#6dbf82',
    bgGrad: 'from-[#002810] via-[#001508] to-[#000a04]',
    borderHover: 'hover:border-[#27ae60]/60',
    description: 'Raw, unroasted green coffee beans carefully dried and sorted. Highly prized for health extracts, specialty roasting profiles, and artisanal coffee blends worldwide.',
    items: ['Green Coffee Beans'],
    origin: 'Ethiopia & India',
    packing: 'Bulk Jute Bags with Hermetic GrainPro Protection',
    grade: 'Screen 18+ / Plantation A & AA',
    svg: (
      <svg viewBox="0 0 160 160" className="w-full h-full" fill="none">
        <circle cx="80" cy="80" r="70" fill="#27ae60" fillOpacity="0.12" />
        <ellipse cx="65" cy="80" rx="16" ry="24" fill="#27ae60" fillOpacity="0.6" transform="rotate(-15 65 80)" />
        <path d="M65 56 Q65 80 65 104" stroke="#0e5a28" strokeWidth="2" fill="none" />
        <ellipse cx="95" cy="75" rx="16" ry="24" fill="#27ae60" fillOpacity="0.5" transform="rotate(20 95 75)" />
        <path d="M95 51 Q95 75 95 99" stroke="#0e5a28" strokeWidth="2" fill="none" />
        <ellipse cx="78" cy="105" rx="14" ry="20" fill="#27ae60" fillOpacity="0.4" transform="rotate(-30 78 105)" />
      </svg>
    ),
  },
  {
    id: 'spices',
    num: '02',
    name: 'Spices',
    tagline: 'Aromatic & Pure',
    color: '#c0392b',
    colorLight: '#e74c3c',
    bgGrad: 'from-[#3a0a00] via-[#200500] to-[#0d0200]',
    borderHover: 'hover:border-[#c0392b]/60',
    description: 'Directly sourced from prime farm belts in Nigeria and India. Harvested at peak potency, carefully cleaned, and preserved to retain volatile essential oils and rich pungency.',
    items: ['Nigerian Dried Split Ginger', 'Turmeric', 'Cumin Seed'],
    origin: 'Nigeria & India',
    packing: 'Bulk Export Bags & Custom Bulk Liners',
    grade: 'Export Quality (Machine Cleaned)',
    svg: (
      <svg viewBox="0 0 160 160" className="w-full h-full" fill="none">
        <circle cx="80" cy="80" r="70" fill="#c0392b" fillOpacity="0.12" />
        <path d="M80 30 Q110 50 110 90 Q110 130 80 130 Q50 130 50 90 Q50 50 80 30Z" fill="#c0392b" fillOpacity="0.4" />
        <path d="M80 30 Q75 18 80 10" stroke="#27ae60" strokeWidth="3" strokeLinecap="round" />
        {[65, 80, 95].map((cx, i) => (
          <circle key={i} cx={cx} cy={90 + (i % 2) * 10} r="7" fill="#e74c3c" fillOpacity="0.8" />
        ))}
      </svg>
    ),
  },
  {
    id: 'nuts',
    num: '03',
    name: 'Nuts',
    tagline: 'Finest Grade Harvests',
    color: '#c9a84c',
    colorLight: '#f0d060',
    bgGrad: 'from-[#2a1c00] via-[#171000] to-[#0a0700]',
    borderHover: 'hover:border-[#c9a84c]/60',
    description: 'Wholesome, nutrient-dense tree nuts selected for uniform size, moisture-controlled freshness, and rich oil content. Ideal for roasting, confectionery, and retail packing.',
    items: ['Cashew', 'Pistachio', 'Almond', 'Walnut'],
    origin: 'USA, Iran, Vietnam & India',
    packing: 'Bulk Vacuum Packs & Corrugated Master Cartons',
    grade: 'Premium Kernels (Jumbo & Standard)',
    svg: (
      <svg viewBox="0 0 160 160" className="w-full h-full" fill="none">
        <circle cx="80" cy="80" r="70" fill="#c9a84c" fillOpacity="0.12" />
        <ellipse cx="65" cy="75" rx="20" ry="28" fill="#c9a84c" fillOpacity="0.5" transform="rotate(-15 65 75)" />
        <path d="M95 55 Q125 70 115 95 Q105 115 85 105 Q70 90 82 72 Z" fill="#d4a56a" fillOpacity="0.6" />
        <circle cx="85" cy="115" r="18" fill="#8b5e3c" fillOpacity="0.5" />
      </svg>
    ),
  },

  {
    id: 'dryfruits',
    num: '04',
    name: 'Dry Fruits',
    tagline: 'Naturally Sweet & Rich',
    color: '#8e44ad',
    colorLight: '#bb8fce',
    bgGrad: 'from-[#220033] via-[#11001a] to-[#06000a]',
    borderHover: 'hover:border-[#8e44ad]/60',
    description: 'Naturally dehydrated fruits packed with minerals, vitamins, and concentrated natural fructose. Sourced from high-altitude valleys known for optimal ripening conditions.',
    items: ['Dry Apricot', 'Black Raisins', 'Green Raisins', 'Golden Raisins', 'Fig Dry'],
    origin: 'Afghanistan, Turkey & Iran',
    packing: 'Bulk Corrugated Food-Grade Cartons with Moisture Liner',
    grade: 'AAA / Grade 1 Selection',
    svg: (
      <svg viewBox="0 0 160 160" className="w-full h-full" fill="none">
        <circle cx="80" cy="80" r="70" fill="#8e44ad" fillOpacity="0.12" />
        <ellipse cx="65" cy="75" rx="22" ry="25" fill="#e67e22" fillOpacity="0.6" />
        <ellipse cx="100" cy="72" rx="10" ry="14" fill="#8e44ad" fillOpacity="0.7" />
        <ellipse cx="112" cy="85" rx="9" ry="12" fill="#8e44ad" fillOpacity="0.6" />
        <ellipse cx="80" cy="115" rx="18" ry="20" fill="#922b21" fillOpacity="0.6" />
      </svg>
    ),
  },
  {
    id: 'rice',
    num: '05',
    name: 'Basmati Rice',
    tagline: 'Aged Long Grain',
    color: '#2980b9',
    colorLight: '#7fb3d3',
    bgGrad: 'from-[#001c33] via-[#000e1a] to-[#00050a]',
    borderHover: 'hover:border-[#2980b9]/60',
    description: 'Authentic 1121 and Super Basmati varieties. Naturally aged 1-2 years to develop distinct non-sticky texture, exceptional elongation upon cooking, and delicate floral fragrance.',
    items: ['Indian Basmati', 'Pakistani Basmati'],
    origin: 'India & Pakistan',
    packing: 'Bulk Non-Woven & BOPP Export Sacks',
    grade: 'Extra Long Grain (Average Grain 8.35mm+)',
    svg: (
      <svg viewBox="0 0 160 160" className="w-full h-full" fill="none">
        <circle cx="80" cy="80" r="70" fill="#2980b9" fillOpacity="0.12" />
        {[-30, -15, 0, 15, 30].map((rot, i) => (
          <ellipse key={i} cx={55 + i * 13} cy={80 + (i % 2) * 8} rx="5" ry="16" fill="white" fillOpacity="0.7"
            transform={`rotate(${rot} ${55 + i * 13} ${80})`} />
        ))}
        <path d="M40 95 Q80 135 120 95" stroke="#2980b9" strokeWidth="2" fill="none" opacity="0.5" />
      </svg>
    ),
  },
  {
    id: 'lentils',
    num: '06',
    name: 'Peas & Lentils',
    tagline: 'Nutritious & Graded',
    color: '#16a085',
    colorLight: '#76d7c4',
    bgGrad: 'from-[#00221c] via-[#00120f] to-[#000705]',
    borderHover: 'hover:border-[#16a085]/60',
    description: 'Comprehensive line of whole and split legumes. Mechanically sorted and color-graded to deliver spotless peas and lentils with consistent cooking times and exceptional protein profiles.',
    items: ['Whole Yellow Peas', 'Red Lentils (Masoor)', 'Green Lentils', 'Yellow Split Lentils'],
    origin: 'Canada, Australia & India',
    packing: 'Bulk Woven Polypropylene Export Sacks',
    grade: 'Sortex Cleaned 99.5% Purity',
    svg: (
      <svg viewBox="0 0 160 160" className="w-full h-full" fill="none">
        <circle cx="80" cy="80" r="70" fill="#16a085" fillOpacity="0.12" />
        {[
          [55, 65, '#e74c3c'], [75, 60, '#c9a84c'], [95, 68, '#e67e22'],
          [50, 85, '#27ae60'], [70, 82, '#e74c3c'], [90, 80, '#c9a84c'], [110, 84, '#e67e22'],
          [60, 105, '#c9a84c'], [80, 102, '#27ae60'], [100, 105, '#e74c3c'],
        ].map(([cx, cy, fill], i) => (
          <ellipse key={i} cx={cx} cy={cy} rx="9" ry="7" fill={fill} fillOpacity="0.8" />
        ))}
      </svg>
    ),
  },
]

export default function Products() {
  const [selected, setSelected] = useState(null)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="products" ref={ref} className="py-28 md:py-36 bg-[#0d1409] relative overflow-hidden">
      {/* Background radial spot */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#c9a84c]/3 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 md:px-10">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#c9a84c]" />
              <span className="text-[#c9a84c] text-xs tracking-[0.4em] uppercase font-semibold">Commodity Portfolio</span>
            </div>
            <h2
              className="text-4xl md:text-6xl font-light text-white leading-tight"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Our Core <span className="gold-text italic font-normal">Categories</span>
            </h2>
          </div>
          <p className="text-white/40 text-xs md:text-sm max-w-sm tracking-wide leading-6">
            Six foundational food product groups supplied in bulk to distributors, supermarket chains, and food manufacturers.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.6, 0.05, 0.01, 0.9] }}
              onClick={() => setSelected(cat)}
              className={`group relative border border-white/10 ${cat.borderHover} cursor-pointer transition-all duration-400 overflow-hidden bg-gradient-to-br ${cat.bgGrad}`}
            >
              {/* Top Accent line */}
              <div
                className="h-1 w-full transition-all duration-300"
                style={{ background: cat.color }}
              />

              <div className="p-7 md:p-8">
                {/* Header row */}
                <div className="flex items-center justify-between mb-6">
                  <span
                    className="text-xs font-bold tracking-widest px-2.5 py-1 border"
                    style={{ color: cat.colorLight, borderColor: cat.color + '40', background: cat.color + '15' }}
                  >
                    {cat.num}
                  </span>
                  <div className="w-10 h-10 border border-white/10 group-hover:border-white/30 flex items-center justify-center transition-colors">
                    <ArrowUpRight size={16} className="text-white/40 group-hover:text-white transition-colors" />
                  </div>
                </div>

                {/* SVG Illustration */}
                <div className="w-24 h-24 mb-6 group-hover:scale-105 transition-transform duration-300">
                  {cat.svg}
                </div>

                {/* Category Name */}
                <h3
                  className="text-2xl font-light text-white mb-1 group-hover:text-[#c9a84c] transition-colors"
                  style={{ fontFamily: 'Playfair Display' }}
                >
                  {cat.name}
                </h3>
                <div className="text-xs text-white/40 tracking-wider uppercase mb-5">
                  {cat.tagline}
                </div>

                {/* Item pills */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {cat.items.map((it) => (
                    <span
                      key={it}
                      className="text-[11px] px-2.5 py-1 bg-white/5 border border-white/10 text-white/70"
                    >
                      {it}
                    </span>
                  ))}
                </div>

                {/* Click hint */}
                <div className="flex items-center gap-2 text-[11px] tracking-widest uppercase font-semibold" style={{ color: cat.colorLight }}>
                  <span>View Specifications</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>

              {/* Bottom Glow */}
              <div
                className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-48 h-20 rounded-full blur-2xl opacity-0 group-hover:opacity-30 transition-opacity pointer-events-none"
                style={{ background: cat.color }}
              />
            </motion.div>
          ))}
        </div>

      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              transition={{ duration: 0.35, ease: [0.6, 0.05, 0.01, 0.9] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#111a11] border border-white/20 max-w-xl w-full overflow-hidden shadow-2xl relative"
            >
              {/* Colored top bar */}
              <div className="h-1.5 w-full" style={{ background: selected.color }} />

              <div className="p-8">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <span className="text-xs tracking-widest uppercase" style={{ color: selected.colorLight }}>
                      Category {selected.num}
                    </span>
                    <h3
                      className="text-3xl font-light text-white mt-1"
                      style={{ fontFamily: 'Playfair Display' }}
                    >
                      {selected.name}
                    </h3>
                  </div>
                  <button
                    onClick={() => setSelected(null)}
                    className="w-9 h-9 border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>

                <p className="text-white/60 text-sm leading-6 mb-6">
                  {selected.description}
                </p>

                {/* Specs table */}
                <div className="border border-white/10 divide-y divide-white/10 mb-6 text-xs">
                  <div className="p-3 flex justify-between">
                    <span className="text-white/40 uppercase tracking-wider">Products</span>
                    <span className="text-white font-medium">{selected.items.join(', ')}</span>
                  </div>
                  <div className="p-3 flex justify-between">
                    <span className="text-white/40 uppercase tracking-wider">Origin</span>
                    <span className="text-white font-medium">{selected.origin}</span>
                  </div>
                  <div className="p-3 flex justify-between">
                    <span className="text-white/40 uppercase tracking-wider">Packaging</span>
                    <span className="text-white font-medium">{selected.packing}</span>
                  </div>
                  <div className="p-3 flex justify-between">
                    <span className="text-white/40 uppercase tracking-wider">Quality Grade</span>
                    <span className="text-white font-medium">{selected.grade}</span>
                  </div>
                </div>

                {/* CTA */}
                <button
                  onClick={() => {
                    setSelected(null)
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="w-full py-4 text-xs tracking-[0.3em] uppercase font-bold text-black transition-all duration-300"
                  style={{ background: selected.colorLight }}
                >
                  Request Quote for {selected.name}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
