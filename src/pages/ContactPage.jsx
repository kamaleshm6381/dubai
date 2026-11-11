import { Phone, Mail, MapPin, Clock, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import WhatsAppIcon from '../components/WhatsAppIcon'

export default function ContactPage() {
  return (
    <div className="bg-[#fcfcfc] text-gray-800">
      
      {/* ─── Clean Header (Centered, Minimal, Professional) ─── */}
      <div className="bg-white border-b border-gray-200 py-14 sm:py-20 px-4 sm:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <span className="text-xs uppercase tracking-widest text-[#1e70bf] font-bold block mb-2">
            Get In Touch
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0f2d1e] mb-3">
            Contact Us
          </h1>
          <p className="text-gray-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Connect directly with our trade team in Dubai for bulk agricultural commodity inquiries, technical specifications, and shipping schedules.
          </p>
        </div>
      </div>

      {/* ─── Main Content Container ─── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14 sm:py-16 space-y-12">
        
        {/* ─── 4 Clean Contact Cards Grid ─── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1: Phone & WhatsApp */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs hover:border-[#1e70bf] hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#1e70bf] flex items-center justify-center mb-4">
                <Phone size={22} />
              </div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                Phone &amp; WhatsApp
              </div>
              <a
                href="tel:+971506882868"
                className="text-base sm:text-lg font-bold text-gray-900 hover:text-[#1e70bf] transition-colors block mt-1"
              >
                +971 50 6882868
              </a>
              <div className="text-xs text-gray-500 mt-1">
                Managing Director: Muhammad Usman
              </div>
            </div>
            <div className="pt-4 border-t border-gray-100 mt-4">
              <a
                href="https://wa.me/971506882868"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#25D366] hover:underline"
              >
                <WhatsAppIcon size={14} className="text-[#25D366]" />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Card 2: Official Email */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs hover:border-[#1e70bf] hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                <Mail size={22} />
              </div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                Official Email
              </div>
              <a
                href="mailto:ardaljannatfoodstuff@gmail.com"
                className="text-xs sm:text-sm font-bold text-gray-900 hover:text-[#1e70bf] transition-colors block mt-1 break-all"
              >
                ardaljannatfoodstuff@gmail.com
              </a>
              <div className="text-xs text-gray-500 mt-1">
                Direct trade correspondence
              </div>
            </div>
            <div className="pt-4 border-t border-gray-100 mt-4">
              <a
                href="mailto:ardaljannatfoodstuff@gmail.com"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1e70bf] hover:underline"
              >
                <span>Send Direct Email</span>
                <ArrowRight size={13} />
              </a>
            </div>
          </div>

          {/* Card 3: Corporate Location */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs hover:border-[#1e70bf] hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
                <MapPin size={22} />
              </div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                Corporate Location
              </div>
              <div className="text-sm sm:text-base font-bold text-gray-900 mt-1">
                Dubai, United Arab Emirates
              </div>
              <div className="text-xs text-gray-500 mt-1">
                Logistics via Jebel Ali Port
              </div>
            </div>
            <div className="pt-4 border-t border-gray-100 mt-4">
              <span className="text-xs text-gray-500">
                Global Gateway Port
              </span>
            </div>
          </div>

          {/* Card 4: Operating Hours */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs hover:border-[#1e70bf] hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-4">
                <Clock size={22} />
              </div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                Business Hours
              </div>
              <div className="text-xs sm:text-sm font-bold text-gray-900 mt-1">
                Monday to Saturday
              </div>
              <div className="text-xs text-gray-500 mt-1">
                9:00 AM – 7:00 PM (GST)
              </div>
            </div>
            <div className="pt-4 border-t border-gray-100 mt-4">
              <span className="text-xs text-emerald-600 font-semibold">
                WhatsApp active for urgent vessel inquiries
              </span>
            </div>
          </div>

        </div>

        {/* ─── Direct Instant Contact Banner & Actions ─── */}
        <div className="bg-white rounded-2xl border border-gray-200 p-8 sm:p-12 shadow-xs text-center max-w-4xl mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-[#25D366]/15 text-[#25D366] flex items-center justify-center mx-auto mb-4">
            <WhatsAppIcon size={32} className="text-[#25D366]" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#0f2d1e] mb-2">
            Direct Trade Communications
          </h2>
          <p className="text-gray-600 text-xs sm:text-sm max-w-lg mx-auto mb-6 leading-relaxed">
            Reach out via WhatsApp or phone for immediate commodity pricing, current harvest stock status, and container shipping schedules.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://wa.me/971506882868"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-black font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl transition-all shadow-xs hover:scale-105"
            >
              <WhatsAppIcon size={16} className="text-black" />
              <span>WhatsApp: +971 50 6882868</span>
            </a>

            <a
              href="tel:+971506882868"
              className="inline-flex items-center gap-2 bg-[#0f2d1e] hover:bg-[#18462f] text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl transition-all shadow-xs hover:scale-105"
            >
              <Phone size={15} className="text-[#c9a84c]" />
              <span>Call Trade Desk</span>
            </a>

            <a
              href="mailto:ardaljannatfoodstuff@gmail.com"
              className="inline-flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl transition-all shadow-xs"
            >
              <Mail size={15} className="text-[#1e70bf]" />
              <span>Email Us</span>
            </a>
          </div>
        </div>

        {/* ─── Dubai Operations Visual Card ─── */}
        <div className="relative rounded-2xl overflow-hidden border border-gray-200 shadow-md bg-gray-900 group max-w-5xl mx-auto h-[260px] sm:h-[340px]">
          <img
            src="/images/office_dubai.jpg"
            alt="Dubai International Trade Operations"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent flex flex-col justify-end p-6 sm:p-10 text-white">
            <div className="text-xs uppercase font-bold text-[#c9a84c] tracking-widest mb-1">
              Regional &amp; Global Supply Gateway
            </div>
            <h3 className="text-xl sm:text-2xl font-bold font-serif mb-2">
              Ard Al Jannat Foodstuff Trading LLC
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl leading-relaxed">
              Strategically centered in Dubai, UAE to seamlessly coordinate direct farm harvest consolidations, port-to-port maritime dispatches, and regional food distribution across the GCC and worldwide.
            </p>
          </div>
        </div>

      </div>

    </div>
  )
}
