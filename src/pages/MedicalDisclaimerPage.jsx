import { Link } from 'react-router-dom'
import { AlertCircle, ShieldAlert, HeartPulse, FileText, CheckCircle2, Phone, Mail, ArrowRight, Info } from 'lucide-react'
import WhatsAppIcon from '../components/WhatsAppIcon'

export default function MedicalDisclaimerPage() {
  return (
    <div className="bg-[#fcfcfc] text-gray-800">
      
      {/* ─── Hero / Header ─── */}
      <div className="bg-white border-b border-gray-200 py-14 sm:py-20 px-4 sm:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <ShieldAlert size={14} className="text-amber-600" />
            <span>General Reference Notice</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0f2d1e] mb-4">
            Medical &amp; Health Disclaimer
          </h1>
          <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            All dietary, nutritional, and wellness information published on this website is provided solely for general reference and educational purposes.
          </p>
        </div>
      </div>

      {/* ─── Content Body ─── */}
      <div className="max-w-4xl mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-8">

        {/* Primary Callout Box */}
        <div className="bg-amber-50/80 border-l-4 border-amber-500 p-6 sm:p-7 rounded-r-2xl shadow-xs">
          <div className="flex items-start gap-3.5">
            <AlertCircle size={22} className="text-amber-700 flex-shrink-0 mt-0.5" />
            <div className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-amber-950 font-serif">
                Important: Not Intended as Medical Advice or Serious Clinical Guidance
              </h2>
              <p className="text-xs sm:text-sm text-amber-900 leading-relaxed">
                The contents of this website—including all statements regarding commodity benefits, antioxidants, active compounds, vitamins, and nutritional properties—are strictly for informational and reference purposes. Do not interpret, rely on, or treat any information on this site as medical advice, clinical diagnosis, prescription, or therapeutic treatment.
              </p>
            </div>
          </div>
        </div>

        {/* Section 1: For Reference & Educational Purposes Only */}
        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1e70bf] flex items-center justify-center">
              <Info size={20} />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-[#0f2d1e] font-serif">
              1. General Informational Reference Only
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
            The health, culinary, and dietary notes published on our product pages are compiled from publicly available agricultural research, food science literature, traditional culinary practices, and general nutritional databases. They are designed solely to highlight the general agricultural attributes and traditional culinary value of whole spices, nuts, dry fruits, green coffee, rice, and pulses.
          </p>
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
            These summaries are not intended to substitute for thorough medical research, professional dietary evaluations, or laboratory clinical trials.
          </p>
        </section>

        {/* Section 2: No Doctor-Patient Relationship & Consultation with Professionals */}
        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <HeartPulse size={20} />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-[#0f2d1e] font-serif">
              2. Consult a Qualified Healthcare Professional
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
            You should never use information on this website to self-diagnose, prevent, treat, cure, or manage any chronic medical condition, illness, or metabolic disorder. Always consult with a licensed physician, certified medical doctor, or registered dietitian before making changes to your diet, especially if you:
          </p>
          <ul className="space-y-2 text-xs sm:text-sm text-gray-700 pl-2">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0 mt-0.5" />
              <span>Are pregnant, nursing, or planning a pregnancy.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0 mt-0.5" />
              <span>Are currently taking prescription medications that may interact with active compounds (such as high doses of piperine, curcumin, or concentrated caffeine).</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0 mt-0.5" />
              <span>Have known or suspected food allergies, tree nut sensitivities, or celiac/digestive conditions.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0 mt-0.5" />
              <span>Are managing cardiovascular, diabetic, renal, or hypertensive conditions.</span>
            </li>
          </ul>
        </section>

        {/* Section 3: Commercial Wholesale Trading Scope */}
        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <FileText size={20} />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-[#0f2d1e] font-serif">
              3. Commercial Trading Nature of Our Business
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
            <strong>Ard Al Jannat Foodstuff Trading LLC</strong> is an international commercial merchant and wholesale supplier of raw, unprocessed, and sorted agricultural commodities headquartered in Dubai, UAE. We are not a medical institution, pharmaceutical manufacturer, clinical laboratory, or healthcare advisory service.
          </p>
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
            Our products are supplied in commercial wholesale packaging (e.g. 10kg, 25kg, 50kg bags, and containerized FCL shipments) intended for food manufacturing, industrial milling, commercial packaging, hospitality, and retail distribution. Wholesale buyers and importers are solely responsible for ensuring compliance with destination market labeling, health claims, and food safety regulations.
          </p>
        </section>

        {/* Section 4: Allergens & Individual Sensitivities */}
        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
              <AlertCircle size={20} />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-[#0f2d1e] font-serif">
              4. Food Allergens &amp; Cross-Contact Notice
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
            Edible tree nuts (including cashews, almonds, pistachios, and walnuts) and certain agricultural seeds are recognized major food allergens. Individuals with known allergies must exercise extreme caution. Ard Al Jannat Foodstuff Trading LLC accepts no liability for adverse reactions resulting from individual sensitivities, cross-contact during downstream processing, or improper culinary usage.
          </p>
        </section>

        {/* Section 5: Limitation of Liability */}
        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-xs space-y-4">
          <h3 className="text-lg sm:text-xl font-bold text-[#0f2d1e] font-serif">
            5. Limitation of Liability
          </h3>
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
            Under no circumstances shall Ard Al Jannat Foodstuff Trading LLC, its directors, officers, or representatives be held liable for any direct, indirect, incidental, or consequential damages resulting from reliance on the informational content provided on this website. By browsing this website, you acknowledge and agree that your use of the site and its informational content is entirely at your own discretion.
          </p>
        </section>

        {/* Technical Specification & Certificate Inquiries */}
        <div className="bg-[#0f2d1e] text-white p-6 sm:p-8 rounded-2xl shadow-md flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-lg font-bold font-serif text-white">
              Questions Regarding Laboratory COA or Technical Specs?
            </h4>
            <p className="text-xs sm:text-sm text-gray-300">
              Contact our Dubai trade desk for official Certificates of Analysis, phytosanitary certifications, and moisture calibrations.
            </p>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            <Link
              to="/terms"
              className="text-xs font-semibold px-4 py-2.5 rounded-lg border border-white/20 text-white hover:bg-white/10 transition-colors"
            >
              View Terms &amp; Conditions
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

