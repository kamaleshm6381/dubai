import { useState } from 'react'
import { X, Send } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon'

export default function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false)
  const [customMsg, setCustomMsg] = useState('')

  const handleSend = (e) => {
    e.preventDefault()
    const text = customMsg.trim() || 'Hello, I would like to inquire about your foodstuff trading products.'
    window.open(`https://wa.me/971506882868?text=${encodeURIComponent(text)}`, '_blank')
    setIsOpen(false)
    setCustomMsg('')
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 font-body">
      {/* Popover Chat Box */}
      {isOpen && (
        <div className="mb-3 w-80 bg-[#FFFFFF] rounded-2xl shadow-2xl border border-[#E7E2D5] overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="bg-[#18372A] text-white p-4 flex items-center justify-between border-b border-[#C9A45C]/30">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-[#C9A45C] text-black font-bold font-heading flex items-center justify-center text-sm shadow-xs">
                  MU
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[#18372A]" />
              </div>
              <div>
                <div className="font-ui text-sm font-bold leading-tight text-white">Muhammad Usman</div>
                <div className="font-ui text-[11px] text-[#C9A45C]">Managing Director · Online</div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-[#F7F4EC]/70 hover:text-white transition-colors cursor-pointer p-1"
              aria-label="Close WhatsApp chat"
            >
              <X size={18} />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 bg-[#F7F4EC] text-xs text-[#252820] space-y-3">
            <div className="bg-[#FFFFFF] p-3 rounded-xl shadow-2xs border border-[#E7E2D5] max-w-[92%] leading-relaxed font-body">
              Hello! Welcome to <strong className="text-[#18372A]">Ard Al Jannat Foodstuff Trading</strong>. How can we assist with your bulk commodity inquiry today?
            </div>

            <form onSubmit={handleSend} className="space-y-2 pt-1 font-ui">
              <input
                type="text"
                value={customMsg}
                onChange={(e) => setCustomMsg(e.target.value)}
                placeholder="Type your inquiry (e.g. Cashew, Rice, Spices)..."
                className="w-full bg-[#FFFFFF] border border-[#E7E2D5] rounded-xl px-3 py-2 text-xs text-[#252820] placeholder-[#252820]/50 focus:outline-none focus:border-[#18372A]"
              />
              <button
                type="submit"
                className="w-full bg-[#25D366] hover:bg-[#20ba59] text-black font-bold text-xs py-2.5 rounded-full flex items-center justify-center gap-1.5 transition-colors shadow-xs cursor-pointer"
              >
                <WhatsAppIcon size={15} className="text-black" />
                <span>Start WhatsApp Chat</span>
                <Send size={12} className="ml-1" />
              </button>
            </form>
          </div>

          {/* Footer note */}
          <div className="bg-[#FFFFFF] px-4 py-2 text-[10px] text-[#252820]/60 text-center font-ui font-medium border-t border-[#E7E2D5]">
            Direct Commercial Line: +971 50 6882868
          </div>
        </div>
      )}

      {/* Floating Circular WhatsApp Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 cursor-pointer border-2 border-white/20"
        aria-label="Chat with us on WhatsApp"
        title="Chat on WhatsApp"
      >
        <WhatsAppIcon size={32} className="text-white" />
      </button>
    </div>
  )
}