import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView, animate } from 'framer-motion'
import { 
  ShieldCheck, 
  Truck, 
  Award, 
  CheckCircle2, 
  FileText, 
  Globe, 
  ArrowRight, 
  Check, 
  Sparkles, 
  Phone
} from 'lucide-react'
import WhatsAppIcon from '../components/WhatsAppIcon'

// Number count-up animation when element enters the viewport
function StatCounter({ end, decimals = 0, prefix = '', suffix = '', duration = 1.8 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })

  useEffect(() => {
    if (!inView) return

    const controls = animate(0, end, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(value) {
        setCount(decimals > 0 ? Number(value.toFixed(decimals)) : Math.round(value))
      }
    })

    return () => controls.stop()
  }, [inView, end, duration, decimals])

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}{decimals > 0 ? count.toFixed(decimals) : count}{suffix}
    </span>
  )
}

export default function WhyUsPage() {
  const qualityPillars = [
    {
      num: '01',
      icon: ShieldCheck,
      title: 'Origin Quality Verification',
      tag: 'Farm-Gate Contracts',
      badgeColor: 'bg-[#18372A]/10 text-[#18372A] border border-[#18372A]/20',
      desc: 'We partner directly with origin mills and agricultural cooperatives. Every batch is evaluated at source for quality grading, moisture parameters, and freshness.',
    },
    {
      num: '02',
      icon: FileText,
      title: 'Direct Export Documentation',
      tag: 'Origin Specifications',
      badgeColor: 'bg-[#C9A45C]/15 text-[#8C6D28] border border-[#C9A45C]/30',
      desc: 'Prior to export container loading, comprehensive trade documentation is completed. Commercial specifications, origin documents, and export packing declarations accompany each consignment.',
    },
    {
      num: '03',
      icon: Sparkles,
      title: 'Optical & Sortex Cleaning',
      tag: '99.5%+ Purity Sorting',
      badgeColor: 'bg-[#E96345]/15 text-[#E96345] border border-[#E96345]/30',
      desc: 'Our grains, lentils, and seeds pass through state-of-the-art Sortex optical color sorters to eliminate foreign matter, discolored seeds, and dust, assuring 99.5%+ minimum purity.',
    },
    {
      num: '04',
      icon: Truck,
      title: 'Strategic Dubai Logistics Hub',
      tag: 'Global Consolidation',
      badgeColor: 'bg-[#18372A]/10 text-[#18372A] border border-[#18372A]/20',
      desc: 'Leveraging Dubai’s world-class maritime and airport infrastructure, we offer rapid consolidation, re-bagging, and scheduled ocean container dispatch across GCC, Asia, Europe, and Africa.',
    },
    {
      num: '05',
      icon: Globe,
      title: 'Contractual Price Certainty',
      tag: 'Forward Hedging',
      badgeColor: 'bg-[#C9A45C]/15 text-[#8C6D28] border border-[#C9A45C]/30',
      desc: 'We support our commercial clients with forward contracts that hedge against commodity price swings, locking in budgets and guaranteeing steady year-round supply.',
    },
    {
      num: '06',
      icon: CheckCircle2,
      title: 'Direct Commercial Desk',
      tag: 'Executive Trading Desk',
      badgeColor: 'bg-[#18372A]/10 text-[#18372A] border border-[#18372A]/20',
      desc: 'Managing Director Muhammad Usman and our commodity brokers manage every account directly, providing transparent status reports from pre-shipment sampling to final port delivery.',
    }
  ]

  const performanceStats = [
    {
      value: 99.5,
      decimals: 1,
      suffix: '%+',
      label: 'Sortex Optical Purity',
      sub: 'Sortex & optical mechanical grading',
      icon: Sparkles,
    },
    {
      value: 100,
      suffix: '%',
      label: 'Quality Verified',
      sub: 'Mandatory moisture & purity verification',
      icon: ShieldCheck,
    },
    {
      isRange: true,
      startVal: 4,
      endVal: 14,
      suffix: ' Days',
      label: 'Maritime Lead Times',
      sub: 'Direct vessel routes into Jebel Ali',
      icon: Truck,
    },
    {
      value: 24,
      suffix: ' Hours',
      label: 'Direct Commercial Quote',
      sub: 'CIF quotations & specification sheets',
      icon: Award,
    }
  ]

  const qualityStandards = [
    'Commercial export documentation provided with every shipment',
    'Standard export-grade moisture control and desiccant placement in containers',
    'Hermetic packaging, vacuum packing, and multi-wall barrier bags upon request',
    'Full traceability back to verified agricultural growing regions',
    'Strict compliance with Dubai Municipality and GCC Food Safety regulations',
    'Comprehensive pre-loading container sanitation and direct export preparation'
  ]

  return (
    <div className="bg-[#F7F4EC] text-[#252820] font-body">
      
      {/* ─── Direct Export Visual & Standards (Editorial Lead with Header Clearance) ─── */}
      <section className="pt-28 sm:pt-36 pb-20 lg:pb-24 px-6 sm:px-12 max-w-7xl mx-auto overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -48, scale: 0.88 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.12 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="font-ui text-xs font-bold uppercase tracking-[0.25em] text-[#C9A45C] mb-3 flex items-center gap-2">
              <span className="w-6 h-[1.5px] bg-[#C9A45C]" />
              <span>Direct Export &amp; Trade Reliability</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#18372A] mb-6 leading-tight">
              Precision Quality Grading and Direct Export
            </h1>
            <p className="font-body text-[#252820]/80 text-sm sm:text-base leading-relaxed mb-4">
              In international agricultural trade, consistency is everything. At <strong className="text-[#18372A] font-semibold">Ard Al Jannat Foodstuff Trading LLC</strong>, we bridge the gap between remote harvest belts and demanding industrial buyers through reliable direct export supply.
            </p>
            <p className="font-body text-[#252820]/80 text-sm sm:text-base leading-relaxed mb-6">
              Whether you are importing whole black peppercorns from Vietnam, raw green coffee beans from Ethiopia, or calibrated basmati rice from India and Pakistan, our direct export protocols ensure consistent grade lots before loading begins.
            </p>

            <div className="space-y-3 bg-[#FFFFFF] p-6 sm:p-7 rounded-3xl border border-[#E7E2D5] shadow-xs">
              <div className="font-ui text-xs font-bold uppercase tracking-wider text-[#18372A] mb-2">
                Mandatory Quality Checkpoints
              </div>
              {qualityStandards.map((std) => (
                <div key={std} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#252820]/80">
                  <Check size={16} className="text-[#C9A45C] flex-shrink-0 mt-0.5" />
                  <span>{std}</span>
                </div>
              ))}
            </div>

            <div className="pt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/products"
                className="inline-flex items-center gap-2.5 bg-[#18372A] hover:bg-[#25110B] text-white font-ui font-bold text-xs uppercase tracking-[0.12em] px-7 py-3.5 rounded-full transition-all duration-300 shadow-md shadow-[#18372A]/20"
              >
                <span>View Product Portfolio</span>
                <ArrowRight size={14} className="text-[#C9A45C]" />
              </Link>
              <a
                href="https://wa.me/971506882868"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-black font-ui font-bold text-xs px-6 py-3.5 rounded-full transition-all duration-300 shadow-xs"
              >
                <WhatsAppIcon size={16} className="text-black" />
                <span>Contact via WhatsApp</span>
              </a>
            </div>
          </motion.div>

          {/* Direct Export Image */}
          <motion.div
            initial={{ opacity: 0, x: 48, scale: 0.88 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.12 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-[#E7E2D5] bg-[#FFFFFF] group">
              <img
                src="/images/direct_export_bulk.jpg"
                alt="Direct export containerized maritime cargo logistics and bulk agricultural commodity supply"
                className="w-full h-[400px] sm:h-[480px] object-cover group-hover:scale-104 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#18120E]/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 bg-[#FFFFFF]/95 backdrop-blur-md p-4 rounded-2xl border border-[#E7E2D5] shadow-lg">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#18372A] text-[#C9A45C] flex items-center justify-center flex-shrink-0 shadow-xs">
                    <Truck size={22} />
                  </div>
                  <div>
                    <div className="font-heading text-sm font-bold text-[#18372A]">Direct Export Bulk Supply</div>
                    <div className="font-ui text-xs text-[#252820]/70 mt-0.5">Containerized freight, port logistics &amp; direct wholesale supply</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ─── PERFORMANCE STATS COUNTER SECTION (Unified Luxury Look) ─── */}
      <section className="bg-[#FFFFFF] border-y border-[#E7E2D5] py-18 px-6 sm:px-12 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-xl mx-auto mb-12"
          >
            <span className="font-ui text-xs font-bold uppercase tracking-[0.25em] text-[#C9A45C] block mb-2">
              Quality Benchmarks
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#18372A]">
              Operational Excellence &amp; Purity Standards
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {performanceStats.map((st, idx) => {
              const IconComp = st.icon
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -36 : 36, scale: 0.88 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.12 }}
                  transition={{ duration: 0.65, delay: (idx % 2) * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-[#F7F4EC]/60 rounded-2xl border border-[#E7E2D5] p-7 shadow-xs hover:shadow-xl hover:border-[#C9A45C] transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-[#FFFFFF] border border-[#E7E2D5] text-[#18372A] flex items-center justify-center flex-shrink-0 group-hover:bg-[#18372A] group-hover:text-[#C9A45C] transition-colors shadow-2xs">
                      <IconComp size={22} />
                    </div>
                    <span className="font-ui text-xs font-bold text-[#C9A45C]">
                      0{idx + 1}
                    </span>
                  </div>

                  <div>
                    <div className="text-3xl sm:text-4xl font-bold font-heading text-[#18372A] mb-1.5">
                      {st.isRange ? (
                        <>
                          <StatCounter end={st.startVal} duration={1.5} />
                          <span>–</span>
                          <StatCounter end={st.endVal} suffix={st.suffix} duration={1.8} />
                        </>
                      ) : (
                        <StatCounter
                          end={st.value}
                          decimals={st.decimals || 0}
                          suffix={st.suffix}
                          duration={1.6 + idx * 0.15}
                        />
                      )}
                    </div>
                    <div className="font-ui text-sm font-bold text-[#252820] mb-1">
                      {st.label}
                    </div>
                    <p className="font-body text-xs text-[#252820]/70 leading-relaxed">
                      {st.sub}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── Six Commercial Advantages ─── */}
      <section className="py-20 lg:py-24 px-6 sm:px-12 max-w-7xl mx-auto overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.92 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="font-ui text-xs font-bold uppercase tracking-[0.25em] text-[#C9A45C] mb-2">
            Commercial Advantages
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#18372A]">
            Built for Commercial Success
          </h2>
          <p className="font-body text-[#252820]/75 text-sm sm:text-base mt-3 leading-relaxed">
            How our operational model delivers peace of mind to buyers, repackers, and industrial processors across global markets.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {qualityPillars.map((p, idx) => {
            const IconComp = p.icon
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -36 : 36, scale: 0.88 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.12 }}
                transition={{ duration: 0.65, delay: (idx % 2) * 0.06, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -9, transition: { duration: 0.25, ease: 'easeOut' } }}
                className="p-7 sm:p-8 rounded-3xl border border-[#E7E2D5] bg-[#FFFFFF] shadow-xs hover:shadow-2xl hover:border-[#C9A45C] hover:scale-[1.015] transition-all duration-300 flex flex-col justify-between group cursor-default relative overflow-hidden"
              >
                {/* Subtle top gold illumination line on hover */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C9A45C] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-[#F7F4EC] border border-[#E7E2D5] text-[#18372A] flex items-center justify-center flex-shrink-0 group-hover:bg-[#18372A] group-hover:text-[#C9A45C] group-hover:scale-115 group-hover:-translate-y-1.5 group-hover:rotate-[-4deg] transition-all duration-300 shadow-2xs">
                      <IconComp size={22} />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`font-ui text-[10px] font-bold px-2.5 py-1 rounded-full transition-transform duration-300 group-hover:scale-105 ${p.badgeColor}`}>
                        {p.tag}
                      </span>
                      <span className="font-heading text-lg font-light text-[#E7E2D5] group-hover:text-[#C9A45C] group-hover:scale-110 transition-all duration-300 select-none">
                        {p.num}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold font-heading text-[#18372A] mb-2.5 group-hover:text-[#25110B] group-hover:translate-x-1 transition-all duration-300">
                    {p.title}
                  </h3>
                  <p className="font-body text-[#252820]/75 text-xs sm:text-sm leading-relaxed mb-4">
                    {p.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E7E2D5] flex items-center justify-between text-xs text-[#252820]/70 group-hover:border-[#C9A45C]/35 transition-colors">
                  <span className="font-ui text-[11px] font-medium flex items-center gap-1.5 text-[#18372A]">
                    <CheckCircle2 size={13} className="text-[#18372A] group-hover:text-[#C9A45C] group-hover:scale-115 transition-all duration-300" />
                    Direct Export Standard
                  </span>
                  <ArrowRight size={13} className="text-[#C9A45C] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                </div>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* ─── CTA Box ─── */}
      <section className="bg-[#F7F4EC] text-[#252820] py-18 px-6 sm:px-12 text-center border-t border-[#E7E2D5] overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.90 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto bg-[#FFFFFF] p-8 sm:p-12 rounded-3xl border border-[#E7E2D5] shadow-md space-y-4"
        >
          <span className="font-ui text-xs uppercase tracking-[0.25em] text-[#C9A45C] font-bold block">
            Custom Quotation &amp; Specification
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-[#18372A]">
            Discuss Your Quality Specifications with Our Commercial Team
          </h2>
          <p className="font-body text-[#252820]/75 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Send us your required moisture limits, grain calibration, or packing requirements. We will review and provide a comprehensive CIF quotation within 24 hours.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="tel:+971506882868"
              className="inline-flex items-center gap-2 bg-[#FFFFFF] text-[#18372A] font-ui font-semibold text-xs px-5 py-3.5 rounded-full border border-[#E7E2D5] hover:bg-[#F7F4EC] transition-colors shadow-xs"
            >
              <Phone size={14} className="text-[#C9A45C]" />
              <span>Call +971 50 6882868</span>
            </a>
            <a
              href="https://wa.me/971506882868"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-black font-ui font-bold text-xs px-5 py-3.5 rounded-full transition-colors shadow-xs"
            >
              <WhatsAppIcon size={16} className="text-black" />
              <span>WhatsApp Commercial Desk</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#E96345] hover:bg-[#d85535] text-white font-ui font-bold text-xs uppercase tracking-wider px-7 py-3.5 rounded-full transition-colors shadow-md shadow-[#E96345]/20"
            >
              <span>Request Commercial Quote</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </motion.div>
      </section>

    </div>
  )
}