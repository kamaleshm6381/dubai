import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ShieldCheck, Truck, Award, Users2, Sparkles, Handshake } from 'lucide-react'

const features = [
  {
    icon: <ShieldCheck size={24} />,
    title: 'Pre-Shipment Lab Testing',
    desc: 'Moisture, count-per-ounce, aflatoxin, and pesticide residue tested before any container is loaded.',
    tag: 'Quality',
  },
  {
    icon: <Truck size={24} />,
    title: 'Containerized Bulk Logistics',
    desc: 'Seamless ocean freight and land transport from origin ports directly to Dubai and regional warehouses.',
    tag: 'Logistics',
  },
  {
    icon: <Award size={24} />,
    title: 'Direct Origin Contracts',
    desc: 'Procurement directly from plantations in India, Vietnam, Ethiopia, and the US — no trader markups.',
    tag: 'Sourcing',
  },
  {
    icon: <Users2 size={24} />,
    title: 'Dedicated Account Managers',
    desc: 'One point of contact from sample evaluation, proforma invoice, customs clearing, to warehouse delivery.',
    tag: 'Service',
  },
  {
    icon: <Sparkles size={24} />,
    title: 'Custom Packaging & Branding',
    desc: 'Supply in plain export bags, retail-ready pouches, or under your private label specification.',
    tag: 'Flexibility',
  },
  {
    icon: <Handshake size={24} />,
    title: 'Long-Term Contract Locking',
    desc: 'Hedge against commodity price volatility with flexible forward contracts and staggered shipments.',
    tag: 'Finance',
  },
]

export default function WhyUs() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="whyus" ref={ref} className="py-28 md:py-36 bg-[#0a0f0a] relative overflow-hidden">
      {/* Decorative large word */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 text-[140px] md:text-[220px] font-black text-white/[0.015] select-none pointer-events-none tracking-tighter"
        style={{ fontFamily: 'Playfair Display' }}
      >
        TRUST
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-10 relative z-10">

        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-[#c9a84c]" />
            <span className="text-[#c9a84c] text-xs tracking-[0.4em] uppercase font-semibold">Our Value Proposition</span>
          </div>
          <h2
            className="text-4xl md:text-6xl font-light text-white leading-tight"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Why Industry Leaders Choose{' '}
            <span className="gold-text italic font-normal">Ard Al Jannat</span>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="p-8 border border-white/10 hover:border-[#c9a84c]/40 transition-all duration-300 group bg-white/[0.01] hover:bg-white/[0.03]"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 border border-[#c9a84c]/30 text-[#c9a84c] flex items-center justify-center group-hover:bg-[#c9a84c] group-hover:text-black transition-all duration-300">
                  {f.icon}
                </div>
                <span className="text-[10px] tracking-[0.3em] uppercase text-white/30 group-hover:text-[#c9a84c] transition-colors">
                  {f.tag}
                </span>
              </div>

              <h3
                className="text-xl font-light text-white mb-3 group-hover:text-[#c9a84c] transition-colors"
                style={{ fontFamily: 'Playfair Display' }}
              >
                {f.title}
              </h3>

              <p className="text-white/50 text-xs leading-6">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
