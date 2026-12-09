import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Scale, Globe, ShieldCheck, CheckCircle2 } from 'lucide-react'
import WhatsAppIcon from '../components/WhatsAppIcon'

export default function TermsPage() {
  return (
    <div className="bg-[#F7F4EC] text-[#252820] font-body">
      
      {/* ─── Hero / Header (with Header Clearance) ─── */}
      <div className="bg-[#FFFFFF] border-b border-[#E7E2D5] pt-28 sm:pt-36 pb-14 sm:pb-16 px-4 sm:px-8 text-center overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.92 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 bg-[#F7F4EC] text-[#18372A] border border-[#E7E2D5] px-4 py-1.5 rounded-full text-xs font-ui font-bold uppercase tracking-[0.2em] mb-4">
            <Scale size={14} className="text-[#C9A45C]" />
            <span>Commercial Trade Framework</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#18372A] mb-4">
            Terms &amp; Conditions
          </h1>
          <p className="font-body text-[#252820]/75 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Standard commercial terms, export protocols, and operational guidelines governing wholesale commodity transactions with Ard Al Jannat Foodstuff Trading LLC.
          </p>
        </motion.div>
      </div>

      {/* ─── Content Body ─── */}
      <div className="max-w-4xl mx-auto px-4 sm:px-8 py-14 sm:py-16 space-y-8 overflow-hidden">

        {/* Section 1: Scope of Operations */}
        <motion.section
          initial={{ opacity: 0, x: -36, scale: 0.90 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.12 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#FFFFFF] p-7 sm:p-9 rounded-3xl border border-[#E7E2D5] shadow-xs space-y-4"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#F7F4EC] border border-[#E7E2D5] text-[#18372A] flex items-center justify-center">
              <Globe size={20} />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#18372A] font-heading">
              1. Commercial Scope &amp; Wholesale Nature
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#252820]/80 leading-relaxed font-body">
            Ard Al Jannat Foodstuff Trading LLC operates strictly as a business-to-business (B2B) international foodstuff merchant and wholesale exporter. All commercial transactions, price quotations, and forward agreements are executed under mutual commercial contracts, proforma invoices, and international Incoterms (e.g., FOB, CIF, CFR, EXW).
          </p>
          <p className="text-xs sm:text-sm text-[#252820]/80 leading-relaxed font-body">
            This website serves solely as a digital corporate portfolio presenting our commercial commodity supply capabilities. Nothing on this website constitutes a direct retail offer, binding online checkout, or consumer transaction.
          </p>
        </motion.section>

        {/* Section 2: Quality Calibration & Testing */}
        <motion.section
          initial={{ opacity: 0, x: 36, scale: 0.90 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.12 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#FFFFFF] p-7 sm:p-9 rounded-3xl border border-[#E7E2D5] shadow-xs space-y-4"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#F7F4EC] border border-[#E7E2D5] text-[#18372A] flex items-center justify-center">
              <ShieldCheck size={20} />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#18372A] font-heading">
              2. Quality Specifications &amp; Direct Export Terms
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#252820]/80 leading-relaxed font-body">
            Agricultural commodities (spices, tree nuts, green coffee, dry fruits, basmati rice, and peas &amp; lentils) are natural farm crops subject to seasonal, climatic, and natural variations. All export consignments are subject to agreed contract specifications:
          </p>
          <ul className="space-y-2.5 text-xs sm:text-sm text-[#252820]/80 pl-2 font-body">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 size={16} className="text-[#18372A] flex-shrink-0 mt-0.5" />
              <span><strong>Direct Export Terms:</strong> Independent pre-shipment surveyor reports may be arranged upon buyer agreement prior to vessel dispatch.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 size={16} className="text-[#18372A] flex-shrink-0 mt-0.5" />
              <span><strong>Export Quarantine Clearance:</strong> Every container is accompanied by official quarantine clearance issued by source port authorities.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 size={16} className="text-[#18372A] flex-shrink-0 mt-0.5" />
              <span><strong>Moisture &amp; Purity Limits:</strong> Specific moisture percentages, screen counts, and purity grades are documented in the respective proforma contract.</span>
            </li>
          </ul>
        </motion.section>

        {/* Section 3: Commercial Specifications Notice */}
        <motion.section
          initial={{ opacity: 0, x: -36, scale: 0.90 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.12 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#FFFFFF] p-7 sm:p-9 rounded-3xl border border-[#C9A45C]/40 shadow-xs space-y-3"
        >
          <h2 className="text-lg sm:text-xl font-bold text-[#18372A] font-heading">
            3. Commercial Specifications &amp; Grading Notice
          </h2>
          <p className="text-xs sm:text-sm text-[#252820]/80 leading-relaxed font-body">
            All product specifications, grades, moisture thresholds, count calibrations, and agricultural descriptions provided on this website are for commercial export reference only. Official contract parameters are confirmed via proforma invoice and commercial specification sheets prior to dispatch.
          </p>
        </motion.section>

        {/* Section 4: Jurisdiction & Governing Law */}
        <motion.section
          initial={{ opacity: 0, x: 36, scale: 0.90 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.12 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#FFFFFF] p-7 sm:p-9 rounded-3xl border border-[#E7E2D5] shadow-xs space-y-4"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#F7F4EC] border border-[#E7E2D5] text-[#18372A] flex items-center justify-center">
              <Scale size={20} />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#18372A] font-heading">
              4. Governing Law &amp; Jurisdiction
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#252820]/80 leading-relaxed font-body">
            All commercial trading operations, export contracts, and legal correspondences are executed under and governed by the laws and commercial regulations of the <strong>Emirate of Dubai and the United Arab Emirates (UAE)</strong>. Any disputes arising from commercial contracts shall be subject to the exclusive jurisdiction of the competent courts of Dubai, UAE.
          </p>
        </motion.section>

        {/* Contact Footer Box */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.90 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#18372A] text-white p-7 sm:p-9 rounded-3xl shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 border border-[#C9A45C]/30"
        >
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-lg font-bold font-heading text-white">
              Commercial Desk Inquiries
            </h3>
            <p className="font-body text-xs sm:text-sm text-[#F7F4EC]/80">
              Managing Director Muhammad Usman (+971 50 6882868) manages all international contract inquiries.
            </p>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0 font-ui">
            <Link
              to="/contact"
              className="text-xs font-semibold px-5 py-2.5 rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors"
            >
              Contact Us
            </Link>
            <a
              href="https://wa.me/971506882868"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-black text-xs font-bold px-5 py-2.5 rounded-full hover:bg-[#20ba59] transition-colors shadow-xs"
            >
              <WhatsAppIcon size={14} className="text-black" />
              <span>WhatsApp Trade Desk</span>
            </a>
          </div>
        </motion.div>

      </div>

    </div>
  )
}