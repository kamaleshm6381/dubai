import { Link } from 'react-router-dom'
import { ShieldCheck, Globe, Award, CheckCircle2, ArrowRight, Phone, Mail, Building2, Truck, Users, Layers, Sparkles } from 'lucide-react'
import WhatsAppIcon from '../components/WhatsAppIcon'

export default function AboutPage() {
  const pillars = [
    {
      title: 'Direct Origin Sourcing',
      category: 'FARM-GATE PROCUREMENT',
      desc: 'We cultivate direct trade relationships with farmers, certified aggregators, and processing mills across South Asia, Africa, and North America, eliminating redundant middlemen.',
      icon: Globe,
      cardBg: 'bg-blue-50/60 border-blue-200 hover:border-blue-400 hover:bg-white',
      iconBg: 'bg-blue-600 text-white',
      tagColor: 'text-blue-600',
      titleColor: 'text-blue-950'
    },
    {
      title: 'Guaranteed Physical & Chemical Purity',
      category: 'LABORATORY TESTING',
      desc: 'Every container of spices, nuts, and grains is evaluated for moisture levels, count calibration, aflatoxin safety, and foreign material thresholds before dispatch.',
      icon: ShieldCheck,
      cardBg: 'bg-emerald-50/60 border-emerald-200 hover:border-emerald-400 hover:bg-white',
      iconBg: 'bg-emerald-600 text-white',
      tagColor: 'text-emerald-600',
      titleColor: 'text-emerald-950'
    },
    {
      title: 'Dubai Hub Logistics & Warehousing',
      category: 'STRATEGIC CROSSROADS',
      desc: 'Operating from Dubai, UAE — the crossroads of global trade. We coordinate seamless ocean freight, customs clearance, and inland distribution across the Middle East and worldwide.',
      icon: Truck,
      cardBg: 'bg-amber-50/60 border-amber-200 hover:border-amber-400 hover:bg-white',
      iconBg: 'bg-amber-600 text-white',
      tagColor: 'text-amber-600',
      titleColor: 'text-amber-950'
    },
    {
      title: 'Long-Term Contractual Integrity',
      category: 'COMMERCIAL CERTAINTY',
      desc: 'We prioritize transparent communication, honest market intelligence, and sustainable forward contracts that protect buyers from international commodity price swings.',
      icon: Award,
      cardBg: 'bg-purple-50/60 border-purple-200 hover:border-purple-400 hover:bg-white',
      iconBg: 'bg-purple-600 text-white',
      tagColor: 'text-purple-600',
      titleColor: 'text-purple-950'
    }
  ]

  const corporateStats = [
    { 
      number: '10+', 
      label: 'Years Industry Trust', 
      sub: 'Direct agricultural bulk trade',
      icon: Award,
      cardBg: 'bg-gradient-to-b from-blue-50/80 to-white border-blue-200 hover:border-blue-400',
      iconBg: 'bg-blue-600 text-white shadow-xs',
      numberColor: 'text-blue-900',
      borderAccent: 'border-t-4 border-t-blue-600'
    },
    { 
      number: '6', 
      label: 'Core Categories', 
      sub: 'Spices, Nuts, Coffee, Rice & More',
      icon: Layers,
      cardBg: 'bg-gradient-to-b from-emerald-50/80 to-white border-emerald-200 hover:border-emerald-400',
      iconBg: 'bg-emerald-600 text-white shadow-xs',
      numberColor: 'text-emerald-900',
      borderAccent: 'border-t-4 border-t-emerald-600'
    },
    { 
      number: '20+', 
      label: 'Selected Products', 
      sub: 'Calibrated commercial grades',
      icon: Sparkles,
      cardBg: 'bg-gradient-to-b from-amber-50/80 to-white border-amber-200 hover:border-amber-400',
      iconBg: 'bg-amber-600 text-white shadow-xs',
      numberColor: 'text-amber-900',
      borderAccent: 'border-t-4 border-t-amber-600'
    },
    { 
      number: '100%', 
      label: 'Pre-Shipment Inspected', 
      sub: 'Certified lab batch testing',
      icon: ShieldCheck,
      cardBg: 'bg-gradient-to-b from-purple-50/80 to-white border-purple-200 hover:border-purple-400',
      iconBg: 'bg-purple-600 text-white shadow-xs',
      numberColor: 'text-purple-900',
      borderAccent: 'border-t-4 border-t-purple-600'
    },
  ]

  return (
    <div className="bg-white text-gray-800">
      
      {/* ─── Company Narrative & Office Image (First Green Card Banner Removed) ─── */}
      <section className="py-16 sm:py-20 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-[#1e70bf] mb-2">
              Corporate Profile · Who We Are
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0f2d1e] mb-6 leading-tight">
              Supplying Quality, Trust, and Reliability to the Global Food Industry
            </h1>
            <div className="space-y-4 text-gray-600 text-sm sm:text-base leading-relaxed">
              <p>
                Registered in Dubai, UAE, <strong className="text-gray-900">Ard Al Jannat Foodstuff Trading LLC</strong> operates as a dedicated international merchant of high-grade food commodities. Our core business encompasses the selective procurement, grading, and bulk supply of <strong>Spices, Edible Nuts, Unroasted Green Coffee, Sun-Dried Fruits, Basmati Rice, and Cleaned Pulses</strong>.
              </p>
              <p>
                From harvest belts in India, Vietnam, Pakistan, Brazil, and East Africa, we oversee complete supply integrity. We cater directly to supermarket chains, wholesale distributors, food packaging operations, and institutional food processors across the United Arab Emirates, Oman, Saudi Arabia, and international destinations.
              </p>
              <p>
                With deep market intelligence and robust financial standing, our commercial desk ensures prompt contract execution, transparent pricing models, and dependable maritime shipping schedules.
              </p>
            </div>

            <div className="pt-6 flex flex-wrap items-center gap-4">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 bg-[#1e70bf] hover:bg-[#165a9b] text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded transition-colors shadow-xs"
              >
                <span>Explore Products</span>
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

          {/* Corporate Trading Office Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-gray-100 group">
              <img
                src="/images/office_trading.jpg"
                alt="Ard Al Jannat Foodstuff Trading Corporate Commercial Office"
                className="w-full h-[400px] sm:h-[460px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-xl border border-gray-200 shadow-md">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#0f2d1e] text-[#c9a84c] flex items-center justify-center flex-shrink-0">
                    <Building2 size={20} />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900">Commercial Trading Desk &amp; Headquarters</div>
                    <div className="text-[11px] text-gray-500">Dubai Commercial Hub · United Arab Emirates</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ─── Corporate Stats Counter Cards (COLORFUL STATS SECTION) ─── */}
      <section className="bg-gray-50/80 border-y border-gray-200 py-16 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1e70bf] block mb-1">
              Proven Track Record
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#0f2d1e]">
              Commercial Scale &amp; Performance
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {corporateStats.map((st, idx) => {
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

      {/* ─── Operational Strengths / 4 Pillars (COLORFUL CARDS AS REQUESTED) ─── */}
      <section className="py-20 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="text-xs font-bold uppercase tracking-widest text-[#1e70bf] mb-2">
            Why Ard Al Jannat
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#0f2d1e]">
            Our Pillars of Commercial Excellence
          </h2>
          <p className="text-gray-600 text-sm mt-2">
            Rigorous sourcing standards and operational discipline backing every international trade contract.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {pillars.map((item) => {
            const IconComp = item.icon
            return (
              <div
                key={item.title}
                className={`p-7 sm:p-8 rounded-2xl border shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row items-start gap-5 ${item.cardBg} group`}
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm group-hover:scale-105 transition-transform ${item.iconBg}`}>
                  <IconComp size={26} />
                </div>
                <div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider block mb-1 ${item.tagColor}`}>
                    {item.category}
                  </span>
                  <h3 className={`text-lg sm:text-xl font-bold font-serif mb-2 ${item.titleColor}`}>
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* ─── Leadership Desk ─── */}
      <section className="py-16 px-4 sm:px-8 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-200 p-8 sm:p-10 flex flex-col sm:flex-row items-center gap-8">
            <div className="w-24 h-24 rounded-full bg-[#1e70bf] text-white flex items-center justify-center font-serif text-3xl font-extrabold border-4 border-blue-100 flex-shrink-0 shadow-sm">
              MU
            </div>
            <div className="space-y-3 text-center sm:text-left flex-1">
              <div>
                <h3 className="text-2xl font-bold font-serif text-[#0f2d1e]">
                  Muhammad Usman
                </h3>
                <div className="text-xs font-bold text-[#1e70bf] uppercase tracking-wider">
                  Managing Director · Commercial Trading Desk
                </div>
              </div>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                Directing commodity procurement and international commercial partnerships across the Middle East, Asia, and Africa.
              </p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 pt-1 text-xs text-gray-700">
                <a href="tel:+971506882868" className="flex items-center gap-1.5 hover:text-[#1e70bf] font-semibold">
                  <Phone size={14} className="text-[#1e70bf]" />
                  <span>+971 50 6882868</span>
                </a>
                <a href="mailto:ardaljannatfoodstuff@gmail.com" className="flex items-center gap-1.5 hover:text-[#1e70bf] font-semibold">
                  <Mail size={14} className="text-[#1e70bf]" />
                  <span>ardaljannatfoodstuff@gmail.com</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── READY TO DISCUSS SECTION (WHITE BACKGROUND AS REQUESTED) ─── */}
      <section className="bg-white text-gray-900 py-16 px-4 sm:px-8 text-center border-t border-gray-200">
        <div className="max-w-3xl mx-auto bg-gray-50/80 p-8 sm:p-12 rounded-3xl border border-gray-200 shadow-xs space-y-4">
          <span className="text-xs uppercase tracking-widest text-[#1e70bf] font-bold block">
            Direct Commercial Desk
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#0f2d1e]">
            Ready to Discuss Your Commodity Requirements?
          </h2>
          <p className="text-gray-600 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Contact our Dubai trading desk directly for real-time CIF prices, laboratory test specifications, and sample dispatch.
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
              <span>WhatsApp Message</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#0f2d1e] hover:bg-[#18462f] text-white font-bold text-xs px-6 py-3 rounded-lg transition-colors shadow-xs"
            >
              <span>Submit Inquiry Form</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}
