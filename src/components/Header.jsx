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
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-xs border-b border-gray-100 py-3 transition-all duration-200">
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
            className="h-12 sm:h-14 w-auto object-contain rounded drop-shadow-xs"
            onError={(e) => {
              // Try fallback to Logo.jpg if .png has an issue
              if (!e.currentTarget.src.endsWith('Logo.jpg')) {
                e.currentTarget.src = '/Icon/Logo.jpg'
              }
            }}
          />
          <div>
            <div className="font-extrabold text-[#0f2d1e] text-base sm:text-lg tracking-wider leading-tight">
              ARD AL JANNAT
            </div>
            <div className="text-[10px] tracking-[0.25em] text-[#c9a84c] font-bold uppercase">
              Foodstuff Trading LLC
            </div>
          </div>
        </Link>

        {/* Center: Navigation Links (Uniform styling across all pages) */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`text-xs font-bold tracking-wider uppercase transition-colors relative py-1 ${
                isActive(item.path)
                  ? 'text-[#1e70bf] font-extrabold'
                  : 'text-gray-900 hover:text-[#1e70bf]'
              }`}
            >
              {item.name}
              {isActive(item.path) && (
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#1e70bf] rounded-full" />
              )}
            </Link>
          ))}
        </nav>

        {/* Right: Phone Number with Rotating One-Color Border */}
        <div className="hidden sm:flex items-center">
          <div className="relative p-[1.5px] rounded-full overflow-hidden inline-flex items-center justify-center bg-gray-200 shadow-2xs group hover:shadow-md transition-shadow">
            {/* Rotating one-color border beam */}
            <span
              className="absolute inset-[-150%] animate-spin pointer-events-none"
              style={{
                background: 'conic-gradient(from 0deg, transparent 0deg, transparent 270deg, #1e70bf 360deg)',
                animationDuration: '3s',
                animationTimingFunction: 'linear',
                animationIterationCount: 'infinite'
              }}
            />
            <a
              href="tel:+971506882868"
              className="relative flex items-center gap-2 bg-white hover:bg-gray-50 px-3.5 py-1.5 rounded-full font-bold text-xs sm:text-sm text-gray-900 hover:text-[#1e70bf] tracking-wide transition-colors"
            >
              <Phone size={14} className="text-[#1e70bf]" />
              <span>+971 50 6882868</span>
            </a>
          </div>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded text-gray-900 hover:text-[#1e70bf] transition-colors"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-6 py-5 shadow-xl">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-2 text-xs font-bold tracking-wider uppercase border-b border-gray-100 flex items-center justify-between ${
                  isActive(item.path) ? 'text-[#1e70bf]' : 'text-gray-800'
                }`}
              >
                <span>{item.name}</span>
                {isActive(item.path) && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1e70bf]" />
                )}
              </Link>
            ))}

            <div className="pt-3">
              <div className="relative p-[1.5px] rounded-full overflow-hidden inline-flex items-center justify-center bg-gray-200">
                <span
                  className="absolute inset-[-150%] animate-spin pointer-events-none"
                  style={{
                    background: 'conic-gradient(from 0deg, transparent 0deg, transparent 270deg, #1e70bf 360deg)',
                    animationDuration: '3s',
                    animationTimingFunction: 'linear',
                    animationIterationCount: 'infinite'
                  }}
                />
                <a
                  href="tel:+971506882868"
                  className="relative flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-full text-xs font-bold text-gray-900 hover:text-[#1e70bf]"
                >
                  <Phone size={13} className="text-[#1e70bf]" />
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
