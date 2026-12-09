import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Phone, Menu, X } from 'lucide-react'

const INNER_LIGHT_ROUTES = ['/about', '/why-us', '/contact', '/terms']

const NAV_LINKS = [
  { name: 'HOME', path: '/' },
  { name: 'ABOUT', path: '/about' },
  { name: 'PRODUCTS', path: '/products' },
  { name: 'WHY CHOOSE US', path: '/why-us' },
  { name: 'CONTACT US', path: '/contact' },
]

function HeaderContent({ isTransparent, isActive, mobileMenuOpen, setMobileMenuOpen, showDrawer }) {
  return (
    <>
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
            className={`h-12 sm:h-14 w-auto object-contain rounded-lg transition-all duration-300 group-hover:scale-102 ${
              isTransparent ? 'bg-white/95 p-0.5 shadow-sm' : 'drop-shadow-xs'
            }`}
            onError={(e) => {
              e.currentTarget.onerror = null
              if (!e.currentTarget.src.endsWith('Logo.jpg')) {
                e.currentTarget.src = '/Icon/Logo.jpg'
              }
            }}
          />
          <div>
            <div
              className={`font-heading font-bold text-base sm:text-lg tracking-[0.06em] leading-tight transition-colors duration-300 ${
                isTransparent ? 'text-white drop-shadow-xs' : 'text-[#18372A]'
              }`}
            >
              ARD AL JANNAT
            </div>
            <div className="font-ui text-[10px] tracking-[0.28em] text-[#C9A45C] font-semibold uppercase">
              Foodstuff Trading LLC
            </div>
          </div>
        </Link>

        {/* Center: Navigation Links (Uniform styling across all pages) */}
        <nav className="hidden lg:flex items-center gap-8 font-ui">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.path)
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`text-xs font-semibold tracking-[0.14em] uppercase transition-all duration-200 relative py-1.5 ${
                  isTransparent
                    ? active
                      ? 'text-white font-bold drop-shadow-xs'
                      : 'text-white/85 hover:text-white'
                    : active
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
          <div
            className={`relative p-[1.5px] rounded-full overflow-hidden inline-flex items-center justify-center shadow-xs group hover:shadow-md transition-all ${
              isTransparent ? 'bg-white/25' : 'bg-[#E7E2D5]'
            }`}
          >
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
              className={`relative flex items-center gap-2 px-4 py-2 rounded-full font-ui font-semibold text-xs sm:text-sm tracking-wide transition-colors ${
                isTransparent
                  ? 'bg-[#18372A]/75 hover:bg-[#18372A]/95 text-white backdrop-blur-md'
                  : 'bg-[#FFFFFF] hover:bg-[#F7F4EC] text-[#18372A] hover:text-[#25110B]'
              }`}
            >
              <Phone size={14} className="text-[#C9A45C]" />
              <span>+971 50 6882868</span>
            </a>
          </div>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`lg:hidden p-2 rounded transition-colors ${
            isTransparent
              ? 'text-white hover:text-[#C9A45C]'
              : 'text-[#18372A] hover:text-[#C9A45C]'
          }`}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {showDrawer && mobileMenuOpen && (
        <div className="lg:hidden bg-[#FFFFFF] border-t border-[#E7E2D5] px-6 py-5 shadow-xl font-ui">
          <nav className="flex flex-col space-y-3">
            {NAV_LINKS.map((item) => (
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
    </>
  )
}

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()

  const isHomeHero = !INNER_LIGHT_ROUTES.some((route) =>
    location.pathname.startsWith(route)
  )
  const isTopTransparent = isHomeHero && !mobileMenuOpen

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [location.pathname])

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/'
    return location.pathname.startsWith(path)
  }

  return (
    <>
      {/* Initial Top Header at y = 0 (scrolls away naturally; returns cleanly when back at top) */}
      <header
        className={`absolute top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          isTopTransparent
            ? 'bg-transparent border-b border-transparent py-4 sm:py-5'
            : 'bg-[#FFFFFF]/95 backdrop-blur-md shadow-xs border-b border-[#E7E2D5] py-3.5'
        }`}
      >
        <HeaderContent
          isTransparent={isTopTransparent}
          isActive={isActive}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
          showDrawer={!isScrolled}
        />
      </header>

      {/* Sticky White Top Bar: slides down smoothly when scrolling down, slides back up when returning to top */}
      <header
        aria-hidden={!isScrolled}
        className={`fixed top-0 left-0 right-0 z-50 bg-[#FFFFFF]/95 backdrop-blur-md shadow-md border-b border-[#E7E2D5] py-3.5 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
          isScrolled
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : '-translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <HeaderContent
          isTransparent={false}
          isActive={isActive}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
          showDrawer={isScrolled}
        />
      </header>
    </>
  )
}
