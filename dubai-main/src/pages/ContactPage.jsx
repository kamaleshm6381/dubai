import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, ArrowRight, CheckCircle2 } from 'lucide-react'
import WhatsAppIcon from '../components/WhatsAppIcon'

export default function ContactPage() {
  const contactCards = [
    {
      num: '01',
      icon: Phone,
      category: 'Direct Trade Line',
      tag: 'Phone & WhatsApp',
      badgeColor: 'bg-[#18372A]/10 text-[#18372A] border border-[#18372A]/20',
      title: '+971 50 6882868',
      href: 'tel:+971506882868',
      desc: 'Managing Director: Muhammad Usman',
      actionText: 'Message on WhatsApp',
      actionHref: 'https://wa.me/971506882868',
      isWhatsApp: true,
      isExternal: true
    },
    {
      num: '02',
      icon: Mail,
      category: 'Written Inquiries',
      tag: 'Official Email',
      badgeColor: 'bg-[#C9A45C]/15 text-[#8C6D28] border border-[#C9A45C]/30',
      title: 'ardaljannatfoodstuff@gmail.com',
      href: 'mailto:ardaljannatfoodstuff@gmail.com',
      desc: 'Direct trade correspondence & specifications',
      actionText: 'Send Direct Email',
      actionHref: 'mailto:ardaljannatfoodstuff@gmail.com',
      isWhatsApp: false,
      isExternal: false
    },
    {
      num: '03',
      icon: MapPin,
      category: 'Trading Hub',
      tag: 'Corporate Location',
      badgeColor: 'bg-[#E96345]/15 text-[#E96345] border border-[#E96345]/30',
      title: 'Dubai, United Arab Emirates',
      href: null,
      desc: 'Maritime logistics via Jebel Ali Port Gateway',
      actionText: 'Global Gateway Port',
      actionHref: null,
      isWhatsApp: false,
      isExternal: false
    },
    {
      num: '04',
      icon: Clock,
      category: 'Commercial Desk',
      tag: 'Business Hours',
      badgeColor: 'bg-[#18372A]/10 text-[#18372A] border border-[#18372A]/20',
      title: 'Monday to Saturday',
      href: null,
      desc: '9:00 AM – 7:00 PM (GST / Dubai Time)',
      actionText: 'Active for vessel inquiries',
      actionHref: null,
      isWhatsApp: false,
      isExternal: false
    }
  ]

  return (
    <div className="bg-[#F7F4EC] text-[#252820] font-body">
      
      {/* ─── Clean Header (Editorial Lead with Header Clearance) ─── */}
      <div className="bg-[#FFFFFF] border-b border-[#E7E2D5] pt-28 sm:pt-36 pb-14 sm:pb-16 px-4 sm:px-8 text-center overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.92 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto"
        >
          <span className="font-ui text-xs uppercase tracking-[0.25em] text-[#C9A45C] font-bold block mb-2">
            Get In Touch
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#18372A] mb-3">
            Contact Us
          </h1>
          <p className="font-body text-[#252820]/75 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Connect directly with our trade team in Dubai for bulk agricultural commodity inquiries, technical specifications, and shipping schedules.
          </p>
        </motion.div>
      </div>

      {/* ─── Main Content Container ─── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-20 space-y-14 overflow-hidden">
        
        {/* ─── 4 Clean Contact Cards Grid with Smooth Entrance & Interactive Hover Motion ─── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactCards.map((card, idx) => {
            const IconComp = card.icon
            return (
              <motion.div
                key={card.num}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -36 : 36, scale: 0.88 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.12 }}
                transition={{ duration: 0.65, delay: (idx % 2) * 0.06, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -9, transition: { duration: 0.25, ease: 'easeOut' } }}
                className="bg-[#FFFFFF] p-6 sm:p-7 rounded-3xl border border-[#E7E2D5] shadow-xs hover:border-[#C9A45C] hover:shadow-2xl hover:scale-[1.015] transition-all duration-300 flex flex-col justify-between group cursor-default relative overflow-hidden"
              >
                {/* Subtle top gold illumination line on hover */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C9A45C] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div>
                  {/* Header: Floating Icon, Badge & Number */}
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className="w-12 h-12 rounded-xl bg-[#F7F4EC] border border-[#E7E2D5] text-[#18372A] flex items-center justify-center flex-shrink-0 shadow-2xs group-hover:bg-[#18372A] group-hover:text-[#C9A45C] group-hover:scale-115 group-hover:-translate-y-1.5 group-hover:rotate-[-4deg] transition-all duration-300">
                      <IconComp size={22} />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`font-ui text-[10px] font-bold px-2.5 py-1 rounded-full transition-transform duration-300 group-hover:scale-105 ${card.badgeColor}`}>
                        {card.tag}
                      </span>
                      <span className="font-heading text-lg font-light text-[#E7E2D5] group-hover:text-[#C9A45C] group-hover:scale-110 transition-all duration-300 select-none">
                        {card.num}
                      </span>
                    </div>
                  </div>

                  <span className="font-ui text-[10px] font-bold uppercase tracking-wider text-[#252820]/50 block mb-1">
                    {card.category}
                  </span>

                  {card.href ? (
                    <a
                      href={card.href}
                      className="font-heading text-base sm:text-lg font-bold text-[#18372A] group-hover:text-[#25110B] group-hover:translate-x-1 transition-all duration-300 block break-words"
                    >
                      {card.title}
                    </a>
                  ) : (
                    <h3 className="font-heading text-base sm:text-lg font-bold text-[#18372A] group-hover:text-[#25110B] group-hover:translate-x-1 transition-all duration-300">
                      {card.title}
                    </h3>
                  )}

                  <p className="font-body text-xs text-[#252820]/75 leading-relaxed mt-1.5 mb-4">
                    {card.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E7E2D5] mt-auto">
                  {card.actionHref ? (
                    <a
                      href={card.actionHref}
                      target={card.isExternal ? '_blank' : undefined}
                      rel={card.isExternal ? 'noopener noreferrer' : undefined}
                      className={`inline-flex items-center gap-2 font-ui text-xs font-bold transition-all duration-300 group-hover:translate-x-1 ${
                        card.isWhatsApp ? 'text-[#25D366] hover:underline' : 'text-[#18372A] group-hover:text-[#C9A45C]'
                      }`}
                    >
                      {card.isWhatsApp ? (
                        <WhatsAppIcon size={14} className="text-[#25D366]" />
                      ) : (
                        <CheckCircle2 size={13} className="text-[#18372A] group-hover:text-[#C9A45C] group-hover:scale-115 transition-all duration-300" />
                      )}
                      <span>{card.actionText}</span>
                      <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </a>
                  ) : (
                    <div className="flex items-center gap-2 font-ui text-xs text-[#18372A]/80">
                      <CheckCircle2 size={13} className="text-[#18372A] group-hover:text-[#C9A45C] group-hover:scale-115 transition-all duration-300 flex-shrink-0" />
                      <span className="font-medium text-[11px] sm:text-xs truncate">{card.actionText}</span>
                    </div>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* ─── Direct Instant Contact Banner & Actions ─── */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.90 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#FFFFFF] rounded-3xl border border-[#E7E2D5] p-8 sm:p-14 shadow-md text-center max-w-4xl mx-auto"
        >
          <div className="w-16 h-16 rounded-2xl bg-[#25D366]/15 text-[#25D366] flex items-center justify-center mx-auto mb-5 shadow-xs">
            <WhatsAppIcon size={32} className="text-[#25D366]" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-[#18372A] mb-3">
            Direct Trade Communications
          </h2>
          <p className="font-body text-[#252820]/75 text-sm sm:text-base max-w-lg mx-auto mb-8 leading-relaxed">
            Reach out via WhatsApp or phone for immediate commodity pricing, current harvest stock status, and container shipping schedules.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://wa.me/971506882868"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-black font-ui font-bold text-xs uppercase tracking-wider px-7 py-3.5 rounded-full transition-all shadow-sm hover:scale-104 cursor-pointer"
            >
              <WhatsAppIcon size={16} className="text-black" />
              <span>WhatsApp: +971 50 6882868</span>
            </a>

            <a
              href="tel:+971506882868"
              className="inline-flex items-center gap-2 bg-[#18372A] hover:bg-[#25110B] text-white font-ui font-bold text-xs uppercase tracking-wider px-7 py-3.5 rounded-full transition-all shadow-sm hover:scale-104 cursor-pointer"
            >
              <Phone size={15} className="text-[#C9A45C]" />
              <span>Call Trade Desk</span>
            </a>

            <a
              href="mailto:ardaljannatfoodstuff@gmail.com"
              className="inline-flex items-center gap-2 bg-[#F7F4EC] hover:bg-[#FFFFFF] text-[#18372A] border border-[#E7E2D5] hover:border-[#C9A45C] font-ui font-bold text-xs uppercase tracking-wider px-7 py-3.5 rounded-full transition-all shadow-2xs"
            >
              <Mail size={15} className="text-[#18372A]" />
              <span>Email Us</span>
            </a>
          </div>
        </motion.div>

        {/* ─── Dubai Operations Visual Card ─── */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.92 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.12 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl overflow-hidden border border-[#E7E2D5] shadow-2xl bg-[#18120E] group max-w-5xl mx-auto h-[280px] sm:h-[360px]"
        >
          <img
            src="/images/office_dubai.jpg"
            alt="Dubai International Trade Operations"
            className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-700 opacity-90 brightness-[0.85]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#18120E]/90 via-[#18120E]/40 to-transparent flex flex-col justify-end p-7 sm:p-12 text-white">
            <div className="font-ui text-xs uppercase font-bold text-[#C9A45C] tracking-[0.25em] mb-1.5 flex items-center gap-2">
              <span className="w-5 h-[1.5px] bg-[#C9A45C]" />
              <span>Regional &amp; Global Supply Gateway</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold font-heading mb-2">
              Ard Al Jannat Foodstuff Trading LLC
            </h3>
            <p className="font-body text-xs sm:text-sm text-[#F7F4EC]/85 max-w-2xl leading-relaxed">
              Strategically centered in Dubai, UAE to seamlessly coordinate direct farm harvest consolidations, port-to-port maritime dispatches, and regional food distribution across the GCC and worldwide.
            </p>
          </div>
        </motion.div>

      </div>

    </div>
  )
}