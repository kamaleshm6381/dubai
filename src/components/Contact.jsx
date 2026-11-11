import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Phone, Mail, MapPin, Send, MessageSquare, ArrowRight } from 'lucide-react'

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  const [form, setForm] = useState({
    name: '', email: '', company: '', phone: '', category: '', quantity: '', message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = `Trade Enquiry from ${form.name} (${form.company})`
    const body = `Name: ${form.name}%0ACompany: ${form.company}%0APhone: ${form.phone}%0ACategory: ${form.category}%0AEst Quantity: ${form.quantity}%0A%0AMessage:%0A${form.message}`
    window.location.href = `mailto:ardaljannatfoodstuff@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`
    setSubmitted(true)
  }

  return (
    <section id="contact" ref={ref} className="py-28 md:py-36 bg-[#070c07] relative overflow-hidden border-t border-white/5">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#c9a84c]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 md:px-10 relative z-10">

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">

          {/* Left Info Column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#c9a84c]" />
              <span className="text-[#c9a84c] text-xs tracking-[0.4em] uppercase font-semibold">Direct Communication</span>
            </div>

            <h2
              className="text-4xl md:text-5xl font-light text-white leading-tight mb-6"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Start Your <span className="gold-text italic font-normal">Trade Enquiry</span>
            </h2>

            <p className="text-white/50 text-xs md:text-sm leading-6 mb-10">
              Whether you need full container loads or mixed pallets, our commercial desk is ready to provide specifications, COA certificates, and competitive CIF/FOB pricing.
            </p>

            {/* Contact Items */}
            <div className="space-y-6 mb-10">
              <a
                href="tel:+971506882868"
                className="flex items-start gap-4 p-4 border border-white/10 hover:border-[#c9a84c]/40 transition-colors group"
              >
                <div className="w-10 h-10 bg-[#c9a84c]/10 text-[#c9a84c] flex items-center justify-center flex-shrink-0 group-hover:bg-[#c9a84c] group-hover:text-black transition-colors">
                  <Phone size={18} />
                </div>
                <div>
                  <div className="text-[10px] tracking-widest uppercase text-white/40 mb-0.5">Direct Line & WhatsApp</div>
                  <div className="text-white text-sm font-medium group-hover:text-[#c9a84c] transition-colors">+971 50 6882868</div>
                  <div className="text-white/30 text-xs mt-0.5">Sunday - Friday, 9:00 AM - 7:00 PM (GST)</div>
                </div>
              </a>

              <a
                href="mailto:ardaljannatfoodstuff@gmail.com"
                className="flex items-start gap-4 p-4 border border-white/10 hover:border-[#c9a84c]/40 transition-colors group"
              >
                <div className="w-10 h-10 bg-[#c9a84c]/10 text-[#c9a84c] flex items-center justify-center flex-shrink-0 group-hover:bg-[#c9a84c] group-hover:text-black transition-colors">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="text-[10px] tracking-widest uppercase text-white/40 mb-0.5">Commercial Desk Email</div>
                  <div className="text-white text-sm font-medium group-hover:text-[#c9a84c] transition-colors break-all">ardaljannatfoodstuff@gmail.com</div>
                  <div className="text-white/30 text-xs mt-0.5">Fast turnaround on price indications</div>
                </div>
              </a>

              <div className="flex items-start gap-4 p-4 border border-white/10">
                <div className="w-10 h-10 bg-[#c9a84c]/10 text-[#c9a84c] flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="text-[10px] tracking-widest uppercase text-white/40 mb-0.5">Commercial Headquarters</div>
                  <div className="text-white text-sm font-medium">Dubai, United Arab Emirates</div>
                  <div className="text-white/30 text-xs mt-0.5">Serving UAE, Oman, Saudi Arabia & Global Ports</div>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp link */}
            <a
              href="https://wa.me/971506882868"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#25D366] text-black font-semibold text-xs tracking-widest uppercase px-6 py-3.5 hover:bg-[#20ba59] transition-colors"
            >
              <MessageSquare size={16} />
              Open WhatsApp Chat
            </a>

            {/* Managing Director Signature */}
            <div className="mt-10 pt-8 border-t border-white/10">
              <div className="text-[10px] tracking-widest uppercase text-white/40 mb-1">Commercial Lead</div>
              <div className="text-white text-lg font-light" style={{ fontFamily: 'Playfair Display' }}>
                Muhammad Usman
              </div>
              <div className="text-[#c9a84c] text-xs tracking-wider uppercase mt-0.5">
                Managing Director · Ard Al Jannat Foodstuff Trading LLC
              </div>
            </div>
          </motion.div>

          {/* Right Form Column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-3 border border-white/10 p-8 md:p-10 bg-white/[0.01]"
          >
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16">
                <div className="w-14 h-14 bg-[#c9a84c] text-black flex items-center justify-center mb-6">
                  <Send size={24} />
                </div>
                <h3 className="text-2xl font-light text-white mb-2" style={{ fontFamily: 'Playfair Display' }}>
                  Enquiry Prepared
                </h3>
                <p className="text-white/50 text-xs max-w-md leading-6 mb-6">
                  Your email client has been prompted with the trade details. Send the draft to receive our official catalog and CIF quotation.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-xs text-[#c9a84c] tracking-widest uppercase underline"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="border-b border-white/10 pb-4 mb-6">
                  <h3 className="text-xl font-light text-white" style={{ fontFamily: 'Playfair Display' }}>
                    Request a Formal Quotation
                  </h3>
                  <p className="text-white/40 text-xs mt-1">
                    Fill in your product needs and destination for immediate CIF / FOB pricing.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">
                      Full Name *
                    </label>
                    <input
                      required
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. John Doe"
                      className="w-full bg-white/5 border border-white/10 px-4 py-3 text-xs text-white placeholder-white/20 outline-none focus:border-[#c9a84c] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">
                      Corporate Email *
                    </label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      placeholder="e.g. buyer@company.com"
                      className="w-full bg-white/5 border border-white/10 px-4 py-3 text-xs text-white placeholder-white/20 outline-none focus:border-[#c9a84c] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">
                      Company Name
                    </label>
                    <input
                      value={form.company}
                      onChange={e => setForm({ ...form, company: e.target.value })}
                      placeholder="e.g. Gulf Food Distributors LLC"
                      className="w-full bg-white/5 border border-white/10 px-4 py-3 text-xs text-white placeholder-white/20 outline-none focus:border-[#c9a84c] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">
                      Phone Number (WhatsApp)
                    </label>
                    <input
                      value={form.phone}
                      onChange={e => setForm({ ...form, phone: e.target.value })}
                      placeholder="e.g. +971 50 123 4567"
                      className="w-full bg-white/5 border border-white/10 px-4 py-3 text-xs text-white placeholder-white/20 outline-none focus:border-[#c9a84c] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">
                      Primary Commodity Interest
                    </label>
                    <select
                      value={form.category}
                      onChange={e => setForm({ ...form, category: e.target.value })}
                      className="w-full bg-[#111a11] border border-white/10 px-4 py-3 text-xs text-white outline-none focus:border-[#c9a84c] transition-colors"
                    >
                      <option value="">Select Category...</option>
                      <option value="Spices">Spices (Black Pepper, Cumin, Turmeric)</option>
                      <option value="Nuts">Nuts (Cashew, Pistachio, Almond, Walnut)</option>
                      <option value="Green Coffee">Green Coffee Beans</option>
                      <option value="Dry Fruits">Dry Fruits (Apricot, Raisins, Fig)</option>
                      <option value="Basmati Rice">Basmati Rice (Indian / Pakistani)</option>
                      <option value="Peas & Lentils">Peas & Lentils</option>
                      <option value="Multiple">Multiple Categories (Container Mix)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">
                      Estimated Volume
                    </label>
                    <input
                      value={form.quantity}
                      onChange={e => setForm({ ...form, quantity: e.target.value })}
                      placeholder="e.g. 1x20ft FCL or 5 Metric Tons"
                      className="w-full bg-white/5 border border-white/10 px-4 py-3 text-xs text-white placeholder-white/20 outline-none focus:border-[#c9a84c] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">
                    Specifications & Delivery Terms
                  </label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    placeholder="Provide details on required grade, packing requirements, discharge port (e.g. Jebel Ali, Sohar, Dammam)..."
                    className="w-full bg-white/5 border border-white/10 px-4 py-3 text-xs text-white placeholder-white/20 outline-none focus:border-[#c9a84c] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#c9a84c] text-black font-bold text-xs tracking-[0.3em] uppercase py-4 flex items-center justify-center gap-3 hover:bg-[#d4b55c] transition-colors"
                >
                  <Send size={14} />
                  Submit Trade Enquiry
                </button>
              </form>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  )
}
