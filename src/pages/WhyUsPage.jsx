import { Link } from 'react-router-dom'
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
  Phone,
  Layers 
} from 'lucide-react'
import WhatsAppIcon from '../components/WhatsAppIcon'

export default function WhyUsPage() {
  const qualityPillars = [
    {
      icon: ShieldCheck,
      title: 'Origin Quality Verification',
      tag: 'FARM-GATE CONTRACTS',
      desc: 'We partner directly with certified mills and agricultural cooperatives. Every batch is evaluated at source for pesticide residue compliance, moisture parameters, and freshness.',
      cardBg: 'bg-blue-50/60 border-blue-200 hover:border-blue-400 hover:bg-white',
      iconBg: 'bg-blue-600 text-white',
      tagColor: 'text-blue-600',
      titleColor: 'text-blue-950'
    },
    {
      icon: FileText,
      title: 'Certified Laboratory Testing',
      tag: 'COA & PHYTOSANITARY',
      desc: 'Prior to export container loading, comprehensive independent testing is completed. Certificates of Analysis (COA), Phytosanitary Certificates, and Non-GMO verifications accompany each consignment.',
      cardBg: 'bg-emerald-50/60 border-emerald-200 hover:border-emerald-400 hover:bg-white',
      iconBg: 'bg-emerald-600 text-white',
      tagColor: 'text-emerald-600',
      titleColor: 'text-emerald-950'
    },
    {
      icon: Sparkles,
      title: 'Optical & Sortex Cleaning',
      tag: '99.5%+ PURITY SORTING',
      desc: 'Our grains, lentils, and seeds pass through state-of-the-art Sortex optical color sorters to eliminate foreign matter, discolored seeds, and dust, assuring 99.5%+ minimum purity.',
      cardBg: 'bg-amber-50/60 border-amber-200 hover:border-amber-400 hover:bg-white',
      iconBg: 'bg-amber-600 text-white',
      tagColor: 'text-amber-600',
      titleColor: 'text-amber-950'
    },
    {
      icon: Truck,
      title: 'Strategic Dubai Logistics Hub',
      tag: 'GLOBAL CONSOLIDATION',
      desc: 'Leveraging Dubai’s world-class maritime and airport infrastructure, we offer rapid consolidation, re-bagging, and scheduled ocean container dispatch across GCC, Asia, Europe, and Africa.',
      cardBg: 'bg-purple-50/60 border-purple-200 hover:border-purple-400 hover:bg-white',
      iconBg: 'bg-purple-600 text-white',
      tagColor: 'text-purple-600',
      titleColor: 'text-purple-950'
    },
    {
      icon: Globe,
      title: 'Contractual Price Certainty',
      tag: 'FORWARD HEDGING',
      desc: 'We support our commercial clients with forward contracts that hedge against commodity price swings, locking in budgets and guaranteeing steady year-round supply.',
      cardBg: 'bg-indigo-50/60 border-indigo-200 hover:border-indigo-400 hover:bg-white',
      iconBg: 'bg-indigo-600 text-white',
      tagColor: 'text-indigo-600',
      titleColor: 'text-indigo-950'
    },
    {
      icon: CheckCircle2,
      title: 'Direct Commercial Desk',
      tag: 'EXECUTIVE TRADING DESK',
      desc: 'Managing Director Muhammad Usman and our commodity brokers manage every account directly, providing transparent status reports from pre-shipment sampling to final port delivery.',
      cardBg: 'bg-teal-50/60 border-teal-200 hover:border-teal-400 hover:bg-white',
      iconBg: 'bg-teal-600 text-white',
      tagColor: 'text-teal-600',
      titleColor: 'text-teal-950'
    }
  ]

  const performanceStats = [
    {
      number: '99.5%+',
      label: 'Sortex Optical Purity',
      sub: 'Laser cleaning for micro impurities',
      icon: Sparkles,
      iconBg: 'bg-blue-600 text-white shadow-xs',
      numberColor: 'text-blue-900',
      borderAccent: 'border-t-4 border-t-blue-600'
    },
    {
      number: '100%',
      label: 'Laboratory Verified',
      sub: 'Mandatory moisture & purity testing',
      icon: ShieldCheck,
      iconBg: 'bg-emerald-600 text-white shadow-xs',
      numberColor: 'text-emerald-900',
      borderAccent: 'border-t-4 border-t-emerald-600'
    },
    {
      number: '4–14 Days',
      label: 'Maritime Lead Times',
      sub: 'Direct vessel routes into Jebel Ali',
      icon: Truck,
      iconBg: 'bg-amber-600 text-white shadow-xs',
      numberColor: 'text-amber-900',
      borderAccent: 'border-t-4 border-t-amber-600'
    },
    {
      number: '24 Hours',
      label: 'Direct Commercial Quote',
      sub: 'CIF quotations & specification sheets',
      icon: Award,
      iconBg: 'bg-purple-600 text-white shadow-xs',
      numberColor: 'text-purple-900',
      borderAccent: 'border-t-4 border-t-purple-600'
    }
  ]

  const qualityStandards = [
    'Complete Certificate of Analysis (COA) issued with every shipment',
    'Standard export-grade moisture control and desiccant placement in containers',
    'Hermetic packaging, vacuum packing, and multi-wall barrier bags upon request',
    'Full traceability back to verified agricultural growing regions',
    'Strict compliance with Dubai Municipality and GCC Food Safety regulations',
    'Comprehensive pre-loading container sanitation and physical inspection'
  ]

  return (
    <div className="bg-white text-gray-800">
      
      {/* ─── Quality Inspection Visual & Standards (First Green Banner Removed) ─── */}
      <section className="py-16 sm:py-20 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-[#1e70bf] mb-2">
              Quality Assurance &amp; Trade Reliability
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0f2d1e] mb-6 leading-tight">
              Precision Quality Grading and Trade Reliability
            </h1>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-4">
              In international agricultural trade, consistency is everything. At <strong className="text-gray-900">Ard Al Jannat Foodstuff Trading LLC</strong>, we bridge the gap between remote harvest belts and demanding industrial buyers through strict pre-shipment quality grading.
            </p>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6">
              Whether you are importing whole black peppercorns from Vietnam, raw green coffee beans from Ethiopia, or calibrated basmati rice from India and Pakistan, our inspection protocols eliminate substandard lots before loading begins.
            </p>

            <div className="space-y-3 bg-gray-50/80 p-6 rounded-2xl border border-gray-200">
              <div className="text-xs font-bold uppercase tracking-wider text-[#1e70bf] mb-2">
                Mandatory Quality Checkpoints
              </div>
              {qualityStandards.map((std) => (
                <div key={std} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700">
                  <Check size={16} className="text-[#1e70bf] flex-shrink-0 mt-0.5" />
                  <span>{std}</span>
                </div>
              ))}
            </div>

            <div className="pt-6 flex flex-wrap items-center gap-4">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 bg-[#1e70bf] hover:bg-[#165a9b] text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded transition-colors shadow-xs"
              >
                <span>View Product Portfolio</span>
                <ArrowRight size={14} />
              </Link>
              <a
                href="https://wa.me/971506882868"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-black font-bold text-xs px-5 py-3.5 rounded transition-colors shadow-xs"
              >
                <WhatsAppIcon size={16} className="text-black" />
                <span>Contact via WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quality Inspection Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-gray-100 group">
              <img
                src="/images/why_us_quality_lab.jpg"
                alt="Food quality assurance laboratory inspection, calibration, and grading of nuts and spices"
                className="w-full h-[400px] sm:h-[480px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-xl border border-gray-200 shadow-md">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#1e70bf] text-white flex items-center justify-center flex-shrink-0">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900">Certified Pre-Shipment Laboratory Inspection</div>
                    <div className="text-[11px] text-gray-500">Moisture control, purity calibration, and grading verification</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ─── COLORFUL STATS COUNTER SECTION (SAME AS ABOUT PAGE) ─── */}
      <section className="bg-gray-50/80 border-y border-gray-200 py-16 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1e70bf] block mb-1">
              Quality Benchmarks
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#0f2d1e]">
              Operational Excellence &amp; Purity Standards
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {performanceStats.map((st, idx) => {
              const IconComp = st.icon
              return (
                <div
                  key={idx}
                  className={`bg-white rounded-2xl border border-gray-200 p-6 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between ${st.borderAccent} group`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform ${st.iconBg}`}>
                      <IconComp size={24} />
                    </div>
                    <span className="text-xs font-bold text-gray-400 group-hover:text-gray-600 transition-colors">
                      0{idx + 1}
                    </span>
                  </div>

                  <div>
                    <div className={`text-3xl sm:text-4xl font-extrabold font-serif mb-1 ${st.numberColor}`}>
                      {st.number}
                    </div>
                    <div className="text-sm font-bold text-gray-900 mb-1">
                      {st.label}
                    </div>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      {st.sub}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── Six Commercial Advantages (COLORFUL CARDS) ─── */}
      <section className="py-20 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-xs font-bold uppercase tracking-widest text-[#1e70bf] mb-2">
            Commercial Advantages
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#0f2d1e]">
            Built for Commercial Success
          </h2>
          <p className="text-gray-600 text-sm mt-2 leading-relaxed">
            How our operational model delivers peace of mind to buyers, repackers, and industrial processors across global markets.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {qualityPillars.map((p) => {
            const IconComp = p.icon
            return (
              <div
                key={p.title}
                className={`p-7 sm:p-8 rounded-2xl border shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between ${p.cardBg} group`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform ${p.iconBg}`}>
                      <IconComp size={24} />
                    </div>
                    <span className={`text-[10px] font-bold uppercase tracking-wider ${p.tagColor}`}>
                      {p.tag}
                    </span>
                  </div>

                  <h3 className={`text-lg sm:text-xl font-bold font-serif mb-2.5 ${p.titleColor}`}>
                    {p.title}
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4">
                    {p.desc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* ─── CTA Box (WHITE BACKGROUND AS REQUESTED) ─── */}
      <section className="bg-white text-gray-900 py-16 px-4 sm:px-8 text-center border-t border-gray-200">
        <div className="max-w-3xl mx-auto bg-gray-50/80 p-8 sm:p-12 rounded-3xl border border-gray-200 shadow-xs space-y-4">
          <span className="text-xs uppercase tracking-widest text-[#1e70bf] font-bold block">
            Custom Quotation &amp; Specification
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#0f2d1e]">
            Discuss Your Quality Specifications with Our Commercial Team
          </h2>
          <p className="text-gray-600 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Send us your required moisture limits, grain calibration, or packing requirements. We will review and provide a comprehensive CIF quotation within 24 hours.
          </p>
          <div className="pt-3 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="tel:+971506882868"
              className="inline-flex items-center gap-2 bg-white text-gray-900 font-bold text-xs px-5 py-3 rounded-lg border border-gray-300 hover:bg-gray-100 transition-colors shadow-xs"
            >
              <Phone size={14} className="text-[#1e70bf]" />
              <span>Call +971 50 6882868</span>
            </a>
            <a
              href="https://wa.me/971506882868"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-black font-bold text-xs px-5 py-3 rounded-lg transition-colors shadow-xs"
            >
              <WhatsAppIcon size={16} className="text-black" />
              <span>WhatsApp Commercial Desk</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#0f2d1e] hover:bg-[#18462f] text-white font-bold text-xs px-6 py-3 rounded-lg transition-colors shadow-xs"
            >
              <span>Request Commercial Quote</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}
