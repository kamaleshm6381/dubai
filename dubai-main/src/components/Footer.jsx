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
    { name: 'Coffee' },
    { name: 'Spices' },
    { name: 'Nuts' },
    { name: 'Dry Fruits' },
    { name: 'Rice' },
    { name: 'Peas & Lentils' },
  ]

  return (
    <footer className="bg-[#18372A] text-[#F7F4EC]/85 border-t border-[#C9A45C]/30 font-body">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Company Info & Logo */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="flex items-center gap-3.5 group">
              <img
                src="/Icon/Logo.png"
                alt="Ard Al Jannat Logo"
                className="h-12 w-auto object-contain rounded bg-[#FFFFFF]/10 p-1 transition-transform group-hover:scale-103"
                onError={(e) => {
                  e.currentTarget.onerror = null
                  if (!e.currentTarget.src.endsWith('Logo.jpg')) {
                    e.currentTarget.src = '/Icon/Logo.jpg'
                  }
                }}
              />
              <div>
                <div className="font-heading font-bold text-white text-base sm:text-lg tracking-[0.06em] leading-tight">
                  ARD AL JANNAT
                </div>
                <div className="font-ui text-[10px] tracking-[0.28em] text-[#C9A45C] font-semibold uppercase">
                  Foodstuff Trading LLC
                </div>
              </div>
            </Link>

            <p className="font-body text-[#F7F4EC]/75 text-xs leading-relaxed max-w-sm">
              Global food commodity merchant based in Dubai, UAE. We source, import, and supply premium agricultural staples with guaranteed quality and international shipment reliability.
            </p>

            <div className="font-ui text-xs text-[#F7F4EC]/80 pt-1">
              <span className="text-[#C9A45C] font-semibold">Managing Director:</span> Muhammad Usman
            </div>

            <div className="pt-2">
              <a
                href="https://wa.me/971506882868"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-black font-ui font-bold text-xs px-4 py-2.5 rounded-full transition-colors shadow-xs"
              >
                <WhatsAppIcon size={16} className="text-black" />
                <span>WhatsApp: +971 50 6882868</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <div className="font-ui text-xs font-bold uppercase tracking-[0.16em] text-white border-b border-[#C9A45C]/30 pb-2.5">
              Navigation
            </div>
            <ul className="space-y-2.5 font-ui text-xs">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-[#F7F4EC]/75 hover:text-[#C9A45C] transition-colors flex items-center gap-1.5"
                  >
                    <ArrowRight size={11} className="text-[#C9A45C]" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className="lg:col-span-3 space-y-3">
            <div className="font-ui text-xs font-bold uppercase tracking-[0.16em] text-white border-b border-[#C9A45C]/30 pb-2.5">
              Products
            </div>
            <ul className="space-y-2.5 font-ui text-xs">
              {categories.map((cat) => (
                <li key={cat.name}>
                  <Link
                    to="/products"
                    className="text-[#F7F4EC]/85 hover:text-[#C9A45C] font-medium transition-colors block"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-3">
            <div className="font-ui text-xs font-bold uppercase tracking-[0.16em] text-white border-b border-[#C9A45C]/30 pb-2.5">
              Dubai Office
            </div>
            <div className="space-y-3 font-body text-xs text-[#F7F4EC]/80">
              <div className="flex items-start gap-2.5">
                <MapPin size={15} className="text-[#C9A45C] flex-shrink-0 mt-0.5" />
                <span>Dubai, United Arab Emirates</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={15} className="text-[#C9A45C] flex-shrink-0" />
                <a href="tel:+971506882868" className="hover:text-white transition-colors">
                  +971 50 6882868
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail size={15} className="text-[#C9A45C] flex-shrink-0 mt-0.5" />
                <a href="mailto:ardaljannatfoodstuff@gmail.com" className="hover:text-white transition-colors break-all">
                  ardaljannatfoodstuff@gmail.com
                </a>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/contact"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#C9A45C] text-black hover:bg-[#d8b85c] font-ui font-bold text-xs py-3 px-4 rounded-full transition-colors shadow-sm"
              >
                <span>Submit Inquiry</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Rights Bar */}
        <div className="mt-14 pt-7 border-t border-[#FFFFFF]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F7F4EC]/60 font-ui">
          <div>
            &copy; {new Date().getFullYear()} Ard Al Jannat Foodstuff Trading LLC. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <Link to="/terms" className="text-[#F7F4EC]/70 hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <span className="text-[#C9A45C]/50">·</span>
            <span className="text-[#F7F4EC]/70">Dubai, United Arab Emirates</span>
          </div>
        </div>
      </div>
    </footer>
  )
}