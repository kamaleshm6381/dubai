import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Phone, Menu, X } from 'lucide-react'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'ABOUT', path: '/about' },
    { name: 'PRODUCTS', path: '/products' },
    { name: 'WHY CHOOSE US', path: '/why-us' },
    { name: 'CONTACT US', path: '/contact' },
  ]

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/'
    return location.pathname.startsWith(path)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#FFFFFF]/95 backdrop-blur-md shadow-xs border-b border-[#E7E2D5] py-3.5 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
        
        {/* Left: Official Brand Logo (/Icon/Logo.png) & Name */}
        <Link 
          to="/" 
          className="flex items-center gap-3.5 group flex-shrink-0"
          onClick={() => setMobileMenuOpen(false)}
        >
          <img
            src="/Icon/Logo.png"
            alt="Ard Al Jannat Logo"
            className="h-12 sm:h-14 w-auto object-contain rounded drop-shadow-xs transition-transform duration-300 group-hover:scale-102"
            onError={(e) => {
              e.currentTarget.onerror = null
              if (!e.currentTarget.src.endsWith('Logo.jpg')) {
                e.currentTarget.src = '/Icon/Logo.jpg'
              }
            }}
          />
          <div>
            <div className="font-heading font-bold text-[#18372A] text-base sm:text-lg tracking-[0.06em] leading-tight">
              ARD AL JANNAT
            </div>
            <div className="font-ui text-[10px] tracking-[0.28em] text-[#C9A45C] font-semibold uppercase">
              Foodstuff Trading LLC
            </div>
          </div>
        </Link>

        {/* Center: Navigation Links (Uniform styling across all pages) */}
        <nav className="hidden lg:flex items-center gap-8 font-ui">
          {navLinks.map((item) => {
            const active = isActive(item.path)
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`text-xs font-semibold tracking-[0.14em] uppercase transition-all duration-200 relative py-1.5 ${
                  active
                    ? 'text-[#18372A] font-bold'
                    : 'text-[#252820]/75 hover:text-[#18372A]'
                }`}
              >
                {item.name}
                {active && (
                  <span className="absolute -bottom-0.5 left-0 right-0 h-[2px] bg-gradient-to-r from-[#C9A45C] to-[#E96345] rounded-full" />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Right: Phone Number with Rotating Gold/Green Border */}
        <div className="hidden sm:flex items-center">
          <div className="relative p-[1.5px] rounded-full overflow-hidden inline-flex items-center justify-center bg-[#E7E2D5] shadow-xs group hover:shadow-md transition-shadow">
            {/* Rotating border beam */}
            <span
              className="absolute inset-[-150%] animate-spin pointer-events-none"
              style={{
                background: 'conic-gradient(from 0deg, transparent 0deg, transparent 270deg, #C9A45C 360deg)',
                animationDuration: '3.5s',
                animationTimingFunction: 'linear',
                animationIterationCount: 'infinite'
              }}
            />
            <a
              href="tel:+971506882868"
              className="relative flex items-center gap-2 bg-[#FFFFFF] hover:bg-[#F7F4EC] px-4 py-2 rounded-full font-ui font-semibold text-xs sm:text-sm text-[#18372A] hover:text-[#25110B] tracking-wide transition-colors"
            >
              <Phone size={14} className="text-[#C9A45C]" />
              <span>+971 50 6882868</span>
            </a>
          </div>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded text-[#18372A] hover:text-[#C9A45C] transition-colors"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FFFFFF] border-t border-[#E7E2D5] px-6 py-5 shadow-xl font-ui">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-2 text-xs font-semibold tracking-wider uppercase border-b border-[#F7F4EC] flex items-center justify-between ${
                  isActive(item.path) ? 'text-[#18372A] font-bold' : 'text-[#252820]/80'
                }`}
              >
                <span>{item.name}</span>
                {isActive(item.path) && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C9A45C]" />
                )}
              </Link>
            ))}

            <div className="pt-3">
              <div className="relative p-[1.5px] rounded-full overflow-hidden inline-flex items-center justify-center bg-[#E7E2D5]">
                <span
                  className="absolute inset-[-150%] animate-spin pointer-events-none"
                  style={{
                    background: 'conic-gradient(from 0deg, transparent 0deg, transparent 270deg, #C9A45C 360deg)',
                    animationDuration: '3.5s',
                    animationTimingFunction: 'linear',
                    animationIterationCount: 'infinite'
                  }}
                />
                <a
                  href="tel:+971506882868"
                  className="relative flex items-center gap-2 bg-[#FFFFFF] px-4 py-2 rounded-full text-xs font-semibold text-[#18372A]"
                >
                  <Phone size={13} className="text-[#C9A45C]" />
                  <span>+971 50 6882868</span>
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
