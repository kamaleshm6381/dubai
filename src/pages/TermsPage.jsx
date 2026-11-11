import { Link } from 'react-router-dom'
import { FileText, ShieldCheck, Scale, Globe, CheckCircle2, Phone, Mail, ArrowRight } from 'lucide-react'
import WhatsAppIcon from '../components/WhatsAppIcon'

export default function TermsPage() {
  return (
    <div className="bg-[#fcfcfc] text-gray-800">
      
      {/* ─── Hero / Header ─── */}
      <div className="bg-white border-b border-gray-200 py-14 sm:py-20 px-4 sm:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-[#1e70bf] border border-blue-200 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <Scale size={14} className="text-[#1e70bf]" />
            <span>Commercial Trade Framework</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0f2d1e] mb-4">
            Terms &amp; Conditions
          </h1>
          <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Standard commercial terms, export protocols, and operational guidelines governing wholesale commodity transactions with Ard Al Jannat Foodstuff Trading LLC.
          </p>
        </div>
      </div>

      {/* ─── Content Body ─── */}
      <div className="max-w-4xl mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-8">

        {/* Section 1: Scope of Operations */}
        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1e70bf] flex items-center justify-center">
              <Globe size={20} />
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-[#0f2d1e] font-serif">
              1. Commercial Scope &amp; Wholesale Nature
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
            Ard Al Jannat Foodstuff Trading LLC operates strictly as a business-to-business (B2B) international foodstuff merchant and wholesale exporter. All commercial transactions, price quotations, and forward agreements are executed under mutual commercial contracts, proforma invoices, and international Incoterms (e.g., FOB, CIF, CFR, EXW).
          </p>
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
            This website serves solely as a digital corporate portfolio presenting our commercial commodity supply capabilities. Nothing on this website constitutes a direct retail offer, binding online checkout, or consumer transaction.
          </p>
        </section>

        {/* Section 2: Quality Calibration & Testing */}
        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <ShieldCheck size={20} />
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-[#0f2d1e] font-serif">
              2. Quality Specifications &amp; Pre-Shipment Inspection
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
            Agricultural commodities (spices, tree nuts, green coffee, dry fruits, basmati rice, and pulses) are natural farm crops subject to seasonal, climatic, and natural variations. All export consignments are subject to agreed contract specifications:
          </p>
          <ul className="space-y-2 text-xs sm:text-sm text-gray-700 pl-2">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0 mt-0.5" />
              <span><strong>Inspection Certificates:</strong> Independent pre-shipment surveyor reports (e.g., SGS, Bureau Veritas, or equivalent accredited agencies) may be arranged prior to vessel dispatch.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0 mt-0.5" />
              <span><strong>Phytosanitary &amp; Health Certificates:</strong> Every container is accompanied by official quarantine and phytosanitary clearance issued by source port authorities.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0 mt-0.5" />
              <span><strong>Moisture &amp; Purity Limits:</strong> Specific moisture percentages, screen counts, and purity grades are documented in the respective proforma contract.</span>
            </li>
          </ul>
        </section>

        {/* Section 3: Medical and Health Reference Link */}
        <section className="bg-amber-50/60 p-6 sm:p-8 rounded-2xl border border-amber-200 shadow-xs space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-amber-950 font-serif">
            3. Health &amp; Nutritional Content Notice
          </h2>
          <p className="text-xs sm:text-sm text-amber-900 leading-relaxed">
            All statements on this website regarding product benefits, active compounds, antioxidants, and nutritional values are provided strictly for general reference and educational purposes. They do not constitute medical or therapeutic advice. For comprehensive details, please review our official{' '}
            <Link to="/medical-disclaimer" className="text-[#1e70bf] underline font-bold hover:text-blue-800">
              Medical &amp; Health Disclaimer
            </Link>.
          </p>
        </section>

        {/* Section 4: Jurisdiction & Governing Law */}
        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <Scale size={20} />
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-[#0f2d1e] font-serif">
              4. Governing Law &amp; Jurisdiction
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
            All commercial trading operations, export contracts, and legal correspondences are executed under and governed by the laws and commercial regulations of the <strong>Emirate of Dubai and the United Arab Emirates (UAE)</strong>. Any disputes arising from commercial contracts shall be subject to the exclusive jurisdiction of the competent courts of Dubai, UAE.
          </p>
        </section>

        {/* Contact Footer Box */}
        <div className="bg-[#0f2d1e] text-white p-6 sm:p-8 rounded-2xl shadow-md flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-lg font-bold font-serif text-white">
              Commercial Desk Inquiries
            </h3>
            <p className="text-xs sm:text-sm text-gray-300">
              Managing Director Muhammad Usman (+971 50 6882868) manages all international contract inquiries.
            </p>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            <Link
              to="/contact"
              className="text-xs font-semibold px-4 py-2.5 rounded-lg border border-white/20 text-white hover:bg-white/10 transition-colors"
            >
              Contact Us
            </Link>
            <a
              href="https://wa.me/971506882868"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-black text-xs font-bold px-4 py-2.5 rounded-lg hover:bg-[#20ba59] transition-colors shadow-xs"
            >
              <WhatsAppIcon size={14} className="text-black" />
              <span>WhatsApp Trade Desk</span>
            </a>
          </div>
        </div>

      </div>

    </div>
  )
}

