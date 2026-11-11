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
    <div className="fixed bottom-6 right-6 z-50">
      {/* Popover Chat Box */}
      {isOpen && (
        <div className="mb-3 w-80 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="bg-[#0f2d1e] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-[#c9a84c] text-black font-bold font-serif flex items-center justify-center text-sm">
                  MU
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[#0f2d1e]" />
              </div>
              <div>
                <div className="text-sm font-bold leading-tight">Muhammad Usman</div>
                <div className="text-[11px] text-[#c9a84c]">Managing Director · Online</div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-300 hover:text-white transition-colors cursor-pointer"
              aria-label="Close WhatsApp chat"
            >
              <X size={18} />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 bg-gray-50 text-xs text-gray-700 space-y-3">
            <div className="bg-white p-3 rounded-lg shadow-2xs border border-gray-100 max-w-[92%] leading-relaxed">
              Hello! Welcome to <strong className="text-[#0f2d1e]">Ard Al Jannat Foodstuff Trading</strong>. How can we assist with your bulk commodity inquiry today?
            </div>

            <form onSubmit={handleSend} className="space-y-2 pt-1">
              <input
                type="text"
                value={customMsg}
                onChange={(e) => setCustomMsg(e.target.value)}
                placeholder="Type your inquiry (e.g. Cashew, Rice, Spices)..."
                className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-xs text-gray-900 focus:outline-none focus:border-[#0f2d1e]"
              />
              <button
                type="submit"
                className="w-full bg-[#25D366] hover:bg-[#20ba59] text-black font-bold text-xs py-2 rounded flex items-center justify-center gap-1.5 transition-colors shadow-xs cursor-pointer"
              >
                <WhatsAppIcon size={15} className="text-black" />
                <span>Start WhatsApp Chat</span>
                <Send size={12} className="ml-1" />
              </button>
            </form>
          </div>

          {/* Footer note */}
          <div className="bg-gray-100 px-4 py-1.5 text-[10px] text-gray-500 text-center font-medium">
            Direct Commercial Line: +971 50 6882868
          </div>
        </div>
      )}

      {/* Floating Circular WhatsApp Button (matching reference bottom-right icon) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center shadow-xl transition-all duration-300 hover:scale-110 cursor-pointer"
        aria-label="Chat with us on WhatsApp"
        title="Chat on WhatsApp"
      >
        <WhatsAppIcon size={32} className="text-white" />
      </button>
    </div>
  )
}
