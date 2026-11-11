import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon'

export default function Footer() {
  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Our Products', path: '/products' },
    { name: 'Why Choose Us', path: '/why-us' },
    { name: 'Contact Us', path: '/contact' },
  ]

  const categories = [
    { name: 'Spices' },
    { name: 'Nuts' },
    { name: 'Coffee' },
    { name: 'Dry Fruits' },
    { name: 'Rice' },
    { name: 'Peas & Lentils' },
  ]

  return (
    <footer className="bg-[#0b1f15] text-gray-300 border-t border-[#18442e]">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Company Info & Logo */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <img
                src="/Icon/Logo.png"
                alt="Ard Al Jannat Logo"
                className="h-12 w-auto object-contain rounded bg-white/10 p-1"
                onError={(e) => {
                  if (!e.currentTarget.src.endsWith('Logo.jpg')) {
                    e.currentTarget.src = '/Icon/Logo.jpg'
                  }
                }}
              />
              <div>
                <div className="font-extrabold text-white text-base tracking-wider leading-tight">
                  ARD AL JANNAT
                </div>
                <div className="text-[10px] tracking-[0.25em] text-[#c9a84c] font-bold uppercase">
                  Foodstuff Trading LLC
                </div>
              </div>
            </Link>

            <p className="text-gray-400 text-xs leading-relaxed max-w-sm">
              Global food commodity merchant based in Dubai, UAE. We source, import, and supply premium agricultural staples with guaranteed quality and international shipment reliability.
            </p>

            <div className="text-xs text-gray-400 pt-1">
              <span className="text-white font-semibold">Managing Director:</span> Muhammad Usman
            </div>

            <div className="pt-2">
              <a
                href="https://wa.me/971506882868"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-black font-bold text-xs px-3.5 py-2 rounded transition-colors shadow-xs"
              >
                <WhatsAppIcon size={16} className="text-black" />
                <span>WhatsApp: +971 50 6882868</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-white border-b border-[#18442e] pb-2">
              Navigation
            </div>
            <ul className="space-y-2 text-xs">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-[#c9a84c] transition-colors flex items-center gap-1.5"
                  >
                    <ArrowRight size={11} className="text-[#c9a84c]" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products (Changed from Our Portfolio, subcategory names removed) */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-white border-b border-[#18442e] pb-2">
              Products
            </div>
            <ul className="space-y-2.5 text-xs">
              {categories.map((cat) => (
                <li key={cat.name}>
                  <Link
                    to="/products"
                    className="text-gray-300 hover:text-[#c9a84c] font-medium transition-colors block"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-white border-b border-[#18442e] pb-2">
              Dubai Office
            </div>
            <div className="space-y-2.5 text-xs text-gray-400">
              <div className="flex items-start gap-2.5">
                <MapPin size={15} className="text-[#c9a84c] flex-shrink-0 mt-0.5" />
                <span>Dubai, United Arab Emirates</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={15} className="text-[#c9a84c] flex-shrink-0" />
                <a href="tel:+971506882868" className="hover:text-white transition-colors">
                  +971 50 6882868
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail size={15} className="text-[#c9a84c] flex-shrink-0 mt-0.5" />
                <a href="mailto:ardaljannatfoodstuff@gmail.com" className="hover:text-white transition-colors break-all">
                  ardaljannatfoodstuff@gmail.com
                </a>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/contact"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#c9a84c] text-black hover:bg-[#d8b85c] font-bold text-xs py-2.5 px-4 rounded transition-colors"
              >
                <span>Submit Inquiry</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Rights Bar */}
        <div className="mt-12 pt-6 border-t border-[#18442e] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <div>
            &copy; {new Date().getFullYear()} Ard Al Jannat Foodstuff Trading LLC. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <Link to="/terms" className="text-gray-400 hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <span className="text-[#18442e]">·</span>
            <Link to="/medical-disclaimer" className="text-amber-400/90 hover:text-amber-300 font-medium transition-colors">
              Medical Disclaimer
            </Link>
            <span className="text-[#18442e]">·</span>
            <span className="text-gray-400">Dubai, United Arab Emirates</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
