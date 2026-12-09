import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView, animate } from 'framer-motion'
import { ShieldCheck, Globe, Award, ArrowRight, Phone, Mail, Building2, Truck, Layers, Sparkles, CheckCircle2 } from 'lucide-react'
import WhatsAppIcon from '../components/WhatsAppIcon'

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

export default function AboutPage() {
  const pillars = [
    {
      num: '01',
      title: 'Direct Origin Sourcing',
      category: 'Farm-Gate Procurement',
      badgeColor: 'bg-[#18372A]/10 text-[#18372A] border border-[#18372A]/20',
      desc: 'We cultivate direct trade relationships with farmers, trusted aggregators, and processing mills across South Asia, Africa, and North America, eliminating redundant middlemen.',
      icon: Globe,
    },
    {
      num: '02',
      title: 'Guaranteed Physical & Chemical Purity',
      category: 'Quality Control',
      badgeColor: 'bg-[#C9A45C]/15 text-[#8C6D28] border border-[#C9A45C]/30',
      desc: 'Every container of spices, nuts, and grains is evaluated for moisture levels, count calibration, and foreign material thresholds before dispatch.',
      icon: ShieldCheck,
    },
    {
      num: '03',
      title: 'Dubai Hub Logistics & Warehousing',
      category: 'Strategic Crossroads',
      badgeColor: 'bg-[#E96345]/15 text-[#E96345] border border-[#E96345]/30',
      desc: 'Operating from Dubai, UAE — the crossroads of global trade. We coordinate seamless ocean freight and inland distribution across the Middle East and worldwide.',
      icon: Truck,
    },
    {
      num: '04',
      title: 'Long-Term Contractual Integrity',
      category: 'Commercial Certainty',
      badgeColor: 'bg-[#18372A]/10 text-[#18372A] border border-[#18372A]/20',
      desc: 'We prioritize transparent communication, honest market intelligence, and sustainable forward contracts that protect buyers from international commodity price swings.',
      icon: Award,
    }
  ]

  const corporateStats = [
    {
      value: 100,
      suffix: '%',
      label: 'Export Graded',
      sub: 'Containerized bulk supply',
      icon: Award,
    },
    {
      value: 6,
      suffix: '',
      label: 'Core Categories',
      sub: 'Spices, Nuts, Coffee, Rice & More',
      icon: Layers,
    },
    {
      value: 20,
      suffix: '+',
      label: 'Selected Products',
      sub: 'Calibrated commercial grades',
      icon: Sparkles,
    },
    {
      value: 100,
      suffix: '%',
      label: 'Direct Export',
      sub: 'Direct container shipments',
      icon: ShieldCheck,
    },
  ]

  return (
    <div className="bg-[#F7F4EC] text-[#252820] font-body">

      {/* ─── Company Narrative & Office Image (Editorial Lead Section with Header Clearance) ─── */}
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
              <span>Corporate Profile · Who We Are</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#18372A] mb-6 leading-tight">
              Supplying Quality, Trust, and Reliability to the Global Food Industry
            </h1>
            <div className="space-y-4 font-body text-[#252820]/80 text-sm sm:text-base leading-relaxed">
              <p>
                Registered in Dubai, UAE, <strong className="text-[#18372A] font-semibold">Ard Al Jannat Foodstuff Trading LLC</strong> operates as a dedicated international merchant of high-grade food commodities. Our core business encompasses the selective procurement, grading, and bulk supply of <strong>Spices, Edible Nuts, Unroasted Green Coffee, Sun-Dried Fruits, Basmati Rice, and Cleaned Pulses</strong>.
              </p>
              <p>
                From harvest belts in India, Vietnam, Pakistan, Brazil, and East Africa, we oversee complete supply integrity. We cater directly to supermarket chains, wholesale distributors, food packaging operations, and institutional food processors across the United Arab Emirates, Oman, Saudi Arabia, and international destinations.
              </p>
              <p>
                With deep market intelligence and robust financial standing, our commercial desk ensures prompt contract execution, transparent pricing models, and dependable maritime shipping schedules.
              </p>
            </div>

            <div className="pt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/products"
                className="inline-flex items-center gap-2.5 bg-[#18372A] hover:bg-[#25110B] text-white font-ui font-bold text-xs uppercase tracking-[0.12em] px-7 py-3.5 rounded-full transition-all duration-300 shadow-md shadow-[#18372A]/20"
              >
                <span>Explore Products</span>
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

          {/* Corporate Trading Office Image */}
          <motion.div
            initial={{ opacity: 0, x: 48, scale: 0.88 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.12 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-[#E7E2D5] bg-[#FFFFFF] group">
              <img
                src="/images/office_trading.jpg"
                alt="Ard Al Jannat Foodstuff Trading Corporate Commercial Office"
                className="w-full h-[400px] sm:h-[480px] object-cover group-hover:scale-104 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#18120E]/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 bg-[#FFFFFF]/95 backdrop-blur-md p-4 rounded-2xl border border-[#E7E2D5] shadow-lg">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#18372A] text-[#C9A45C] flex items-center justify-center flex-shrink-0 shadow-xs">
                    <Building2 size={22} />
                  </div>
                  <div>
                    <div className="font-heading text-sm font-bold text-[#18372A]">Commercial Trading Desk &amp; Headquarters</div>
                    <div className="font-ui text-xs text-[#252820]/70 mt-0.5">Dubai Commercial Hub · United Arab Emirates</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ─── Corporate Stats Counter Cards (Unified Luxury Styling) ─── */}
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
              Proven Track Record
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#18372A]">
              Commercial Scale &amp; Performance
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {corporateStats.map((st, idx) => {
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
                      <StatCounter end={st.value} suffix={st.suffix} duration={1.6 + idx * 0.15} />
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

      {/* ─── Operational Strengths / 4 Pillars ─── */}
      <section className="py-20 lg:py-24 px-6 sm:px-12 max-w-7xl mx-auto overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.92 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="font-ui text-xs font-bold uppercase tracking-[0.25em] text-[#C9A45C] mb-2">
            Why Ard Al Jannat
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#18372A]">
            Our Pillars of Commercial Excellence
          </h2>
          <p className="font-body text-[#252820]/75 text-sm sm:text-base mt-3">
            Rigorous sourcing standards and operational discipline backing every international trade contract.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-8">
          {pillars.map((item, idx) => {
            const IconComp = item.icon
            return (
              <motion.div
                key={item.title}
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
                  {/* Header: Floating Icon, Category Badge & Number */}
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-13 h-13 rounded-2xl bg-[#F7F4EC] border border-[#E7E2D5] text-[#18372A] flex items-center justify-center flex-shrink-0 shadow-2xs group-hover:bg-[#18372A] group-hover:text-[#C9A45C] group-hover:scale-115 group-hover:-translate-y-1.5 group-hover:rotate-[-4deg] transition-all duration-300">
                      <IconComp size={24} />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`font-ui text-[10px] font-bold px-2.5 py-1 rounded-full transition-transform duration-300 group-hover:scale-105 ${item.badgeColor}`}>
                        {item.category}
                      </span>
                      <span className="font-heading text-lg font-light text-[#E7E2D5] group-hover:text-[#C9A45C] group-hover:scale-110 transition-all duration-300 select-none">
                        {item.num}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold font-heading text-[#18372A] mb-2.5 group-hover:text-[#25110B] group-hover:translate-x-1 transition-all duration-300">
                    {item.title}
                  </h3>
                  <p className="font-body text-[#252820]/75 text-xs sm:text-sm leading-relaxed mb-6">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E7E2D5] flex items-center justify-between text-xs text-[#252820]/70 group-hover:border-[#C9A45C]/35 transition-colors mt-auto">
                  <span className="font-ui text-[11px] font-medium flex items-center gap-1.5 text-[#18372A]">
                    <CheckCircle2 size={13} className="text-[#18372A] group-hover:text-[#C9A45C] group-hover:scale-115 transition-all duration-300" />
                    Operational Standard
                  </span>
                  <ArrowRight size={13} className="text-[#C9A45C] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                </div>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* ─── Leadership Desk ─── */}
      <section className="py-18 px-6 sm:px-12 bg-[#FFFFFF] border-t border-[#E7E2D5] overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.90 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl mx-auto bg-[#F7F4EC] rounded-3xl border border-[#E7E2D5] p-8 sm:p-12 flex flex-col sm:flex-row items-center gap-8 shadow-sm"
          >
            <div className="w-24 h-24 rounded-full bg-[#18372A] text-[#C9A45C] flex items-center justify-center font-heading text-3xl font-extrabold border-4 border-[#C9A45C]/30 flex-shrink-0 shadow-md">
              MU
            </div>
            <div className="space-y-3 text-center sm:text-left flex-1">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold font-heading text-[#18372A]">
                  Muhammad Usman
                </h3>
                <div className="font-ui text-xs font-bold text-[#C9A45C] uppercase tracking-[0.16em] mt-1">
                  Managing Director · Commercial Trading Desk
                </div>
              </div>
              <p className="font-body text-[#252820]/80 text-xs sm:text-sm leading-relaxed">
                Directing commodity procurement and international commercial partnerships across the Middle East, Asia, and Africa.
              </p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 pt-2 font-ui text-xs text-[#252820]">
                <a href="tel:+971506882868" className="flex items-center gap-1.5 hover:text-[#18372A] font-semibold transition-colors">
                  <Phone size={14} className="text-[#C9A45C]" />
                  <span>+971 50 6882868</span>
                </a>
                <a href="mailto:ardaljannatfoodstuff@gmail.com" className="flex items-center gap-1.5 hover:text-[#18372A] font-semibold transition-colors">
                  <Mail size={14} className="text-[#C9A45C]" />
                  <span>ardaljannatfoodstuff@gmail.com</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── READY TO DISCUSS SECTION (WARM CREAM CALLOUT) ─── */}
      <section className="bg-[#F7F4EC] text-[#252820] py-18 px-6 sm:px-12 text-center border-t border-[#E7E2D5] overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.90 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto bg-[#FFFFFF] p-8 sm:p-12 rounded-3xl border border-[#E7E2D5] shadow-md space-y-4"
        >
          <span className="font-ui text-xs uppercase tracking-[0.25em] text-[#C9A45C] font-bold block">
            Direct Commercial Desk
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-[#18372A]">
            Ready to Discuss Your Commodity Requirements?
          </h2>
          <p className="font-body text-[#252820]/75 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Contact our Dubai trading desk directly for real-time CIF prices, product specifications, and sample dispatch.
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
              <span>WhatsApp Message</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#E96345] hover:bg-[#d85535] text-white font-ui font-bold text-xs uppercase tracking-wider px-7 py-3.5 rounded-full transition-colors shadow-md shadow-[#E96345]/20"
            >
              <span>Submit Inquiry Form</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </motion.div>
      </section>

    </div>
  )
}