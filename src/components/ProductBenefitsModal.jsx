import React, { useEffect } from 'react'
import { X, CheckCircle2, Sparkles, Phone, ShieldCheck, ArrowRight } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon'

export default function ProductBenefitsModal({ product, onClose }) {
  useEffect(() => {
    if (!product) return

    // Prevent body scrolling when modal is open
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    // Close on Escape key press
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [product, onClose])

  if (!product) return null

  const whatsappMessage = encodeURIComponent(
    `Hello Ard Al Jannat Foodstuff Trading, I would like to inquire about wholesale commercial supply for ${product.name}.`
  )

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
    >
      <div 
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 bg-gray-50/80">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 text-[11px] font-bold px-2.5 py-1 rounded-full border border-emerald-200 uppercase tracking-wider">
              <Sparkles size={12} className="text-emerald-600" />
              <span>Product Benefits &amp; Specifications</span>
            </span>
          </div>

          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-200/60 rounded-full transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Modal Content */}
        <div className="overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* Top Hero Section: Product Visual + Title */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
            <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-xl bg-gray-50 border border-gray-200 p-2 flex items-center justify-center flex-shrink-0 overflow-hidden shadow-2xs">
              <img
                src={product.image || product.homeImage}
                alt={product.name}
                className="w-full h-full object-contain drop-shadow-xs"
              />
            </div>

            <div className="flex-1 text-center sm:text-left">
              <h2 id="modal-product-title" className="text-2xl sm:text-3xl font-bold font-serif text-[#0f2d1e] tracking-tight">
                {product.name}
              </h2>
              {product.spec && (
                <p className="text-xs font-semibold text-gray-500 mt-1">
                  Grade / Specs: <span className="text-gray-800">{product.spec}</span>
                </p>
              )}
              {product.benefitSummary && (
                <p className="text-xs sm:text-sm text-gray-700 mt-2.5 leading-relaxed bg-amber-50/70 border border-amber-200/60 rounded-lg p-3">
                  {product.benefitSummary}
                </p>
              )}
            </div>
          </div>

          {/* Core Health & Commercial Benefits List */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900 mb-3 flex items-center gap-2">
              <ShieldCheck size={15} className="text-[#1e70bf]" />
              <span>Key Health &amp; Commercial Benefits</span>
            </h3>

            {product.benefits && product.benefits.length > 0 ? (
              <ul className="space-y-2.5">
                {product.benefits.map((benefit, idx) => (
                  <li 
                    key={idx} 
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700 bg-gray-50/60 rounded-lg p-2.5 border border-gray-100"
                  >
                    <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span className="leading-snug">{benefit}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-gray-500">Premium agricultural commodity sourced under strict international quality standards.</p>
            )}
          </div>

          {/* Key Nutritional / Active Compounds Strip */}
          {product.keyNutrients && (
            <div className="bg-emerald-50/40 border border-emerald-100 rounded-xl p-3.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-900 block mb-1">
                Active Compounds &amp; Key Nutrients:
              </span>
              <p className="text-xs font-medium text-emerald-950">
                {product.keyNutrients}
              </p>
            </div>
          )}

          {/* Medical Disclaimer Reference Footnote */}
          <div className="pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-gray-500">
            <span>*Nutritional information is published for general reference only.</span>
            <a 
              href="/medical-disclaimer" 
              onClick={onClose} 
              className="text-[#1e70bf] hover:underline font-medium"
            >
              Read Medical Disclaimer &rarr;
            </a>
          </div>
        </div>

        {/* Modal Footer / WhatsApp & Contact Action Hub */}
        <div className="p-4 sm:p-5 bg-gray-50 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-gray-500 text-center sm:text-left">
            <span>Commercial Inquiries: </span>
            <a href="tel:+971506882868" className="font-bold text-gray-900 hover:text-[#1e70bf]">
              +971 50 6882868
            </a>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-none text-xs font-semibold px-4 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
            >
              Close
            </button>
            <a
              href={`https://wa.me/971506882868?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-bold px-5 py-2.5 rounded-lg transition-colors shadow-xs"
            >
              <WhatsAppIcon size={15} />
              <span>Inquire on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

