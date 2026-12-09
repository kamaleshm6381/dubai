import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Search, X, ChevronRight } from 'lucide-react'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { productCategories } from '../data/productsData'

export default function ProductsPage() {
  const [selectedFilter, setSelectedFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const location = useLocation()

  const filterOptions = [
    { id: 'all', label: 'All Commodities' },
    { id: 'coffee', label: 'Coffee' },
    { id: 'rice', label: 'Basmati Rice' },
    { id: 'spices', label: 'Spices & Seasonings' },
    { id: 'nuts', label: 'Nuts' },
    { id: 'dry-fruits', label: 'Dry Fruits' },
    { id: 'peas-lentils', label: 'Peas & Lentils' },
  ]

  // Detect URL Hash on mount or route change (e.g. /products#spices)
  useEffect(() => {
    if (location.hash) {
      const hashId = location.hash.replace('#', '')
      if (hashId === 'coffee') {
        setSelectedFilter('coffee')
      } else if (hashId === 'rice') {
        setSelectedFilter('rice')
      } else if (hashId === 'spices') {
        setSelectedFilter('spices')
      } else if (hashId === 'nuts') {
        setSelectedFilter('nuts')
      } else if (hashId === 'dry-fruits') {
        setSelectedFilter('dry-fruits')
      } else if (hashId === 'peas-lentils') {
        setSelectedFilter('peas-lentils')
      } else if (hashId === 'coffee-rice') {
        setSelectedFilter('coffee')
      } else if (hashId === 'nuts-dry-fruits') {
        setSelectedFilter('nuts')
      } else if (filterOptions.some(opt => opt.id === hashId)) {
        setSelectedFilter(hashId)
      }
      // Scroll smoothly to top of filter bar
      window.scrollTo({ top: 120, behavior: 'smooth' })
    }
  }, [location.hash])

  // Filter by category AND search query
  const filteredCategories = productCategories
    .filter(cat => {
      if (selectedFilter === 'all') return true
      if (selectedFilter === 'coffee') return cat.id === 'coffee'
      if (selectedFilter === 'rice') return cat.id === 'rice'
      if (selectedFilter === 'spices') return cat.id === 'spices'
      if (selectedFilter === 'nuts') return cat.id === 'nuts'
      if (selectedFilter === 'dry-fruits') return cat.id === 'dry-fruits'
      if (selectedFilter === 'peas-lentils') return cat.id === 'peas-lentils'
      if (selectedFilter === 'coffee-rice') return cat.id === 'coffee' || cat.id === 'rice'
      if (selectedFilter === 'nuts-dry-fruits') return cat.id === 'nuts' || cat.id === 'dry-fruits'
      return cat.id === selectedFilter
    })
    .filter(cat => {
      if (!searchQuery.trim()) return true
      const q = searchQuery.toLowerCase()
      const matchesCategory = cat.name.toLowerCase().includes(q) || cat.shortDesc.toLowerCase().includes(q)
      const matchesItems = cat.items.some(it => it.name.toLowerCase().includes(q) || it.spec.toLowerCase().includes(q))
      return matchesCategory || matchesItems
    })

  return (
    <div className="bg-[#F7F4EC] text-[#252820] font-body">

      {/* ─── Page Banner (Editorial Header with Header Clearance) ─── */}
      <div className="bg-[#FFFFFF] border-b border-[#E7E2D5] pt-28 sm:pt-36 pb-14 sm:pb-16 px-4 sm:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <span className="font-ui text-xs uppercase tracking-[0.25em] text-[#C9A45C] font-bold block mb-2">
            Export Commodities
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#18372A] mb-3">
            Product Portfolio &amp; Technical Specifications
          </h1>
          <p className="font-body text-[#252820]/75 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            High-grade agricultural commodities ready for bulk containerized shipment and direct export distribution.
          </p>
        </div>
      </div>

      {/* ─── Search & Category Filter Bar (Refined Sticky Bar with Header Clearance) ─── */}
      <div className="bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E7E2D5] sticky top-[72px] sm:top-[82px] z-30 shadow-xs py-4 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-4 text-center">

          {/* Centered Category Buttons - Pill style */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {filterOptions.map((opt) => {
              const isSelected = selectedFilter === opt.id
              return (
                <button
                  key={opt.id}
                  onClick={() => setSelectedFilter(opt.id)}
                  className={`font-ui text-[11px] sm:text-xs px-5 sm:px-6 py-2.5 rounded-full font-bold uppercase tracking-[0.1em] transition-all duration-200 cursor-pointer ${isSelected
                    ? 'bg-[#E96345] text-white shadow-md shadow-[#E96345]/25 scale-[1.02]'
                    : 'bg-[#F7F4EC] text-[#18372A] border border-[#E7E2D5] hover:border-[#C9A45C] hover:bg-[#FFFFFF]'
                    }`}
                >
                  {opt.label}
                </button>
              )
            })}
          </div>

          {/* Centered Keyword Search Input */}
          <div className="relative w-full max-w-md">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#252820]/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by commodity name (e.g. pepper, cashew, rice)..."
              className="w-full bg-[#F7F4EC] border border-[#E7E2D5] rounded-full pl-10 pr-9 py-2.5 font-ui text-xs text-[#252820] placeholder-[#252820]/50 focus:outline-none focus:border-[#18372A] focus:bg-[#FFFFFF] transition-all shadow-2xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#252820]/50 hover:text-[#252820] cursor-pointer"
              >
                <X size={14} />
              </button>
            )}
          </div>

        </div>
      </div>

      {/* ─── Product Catalog Grid ─── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14 space-y-12">
        {filteredCategories.length === 0 ? (
          <div className="text-center py-20 bg-[#FFFFFF] rounded-3xl border border-[#E7E2D5]">
            <p className="font-body text-[#252820]/60 text-sm">No products found matching "{searchQuery}".</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedFilter('all') }}
              className="mt-3 font-ui text-xs text-[#18372A] font-bold underline cursor-pointer"
            >
              Clear search &amp; filters
            </button>
          </div>
        ) : (
          filteredCategories.map((cat) => (
            <div
              key={cat.id}
              id={cat.id}
              className="bg-[#FFFFFF] rounded-3xl border border-[#E7E2D5] overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">

                {/* Category Main Image & Heading ONLY */}
                <div className="lg:col-span-4 flex flex-col bg-[#F7F4EC]/60 border-b lg:border-b-0 lg:border-r border-[#E7E2D5]">
                  <div className="relative h-80 sm:h-96 lg:h-full w-full min-h-[340px] sm:min-h-[380px] overflow-hidden group flex flex-col">
                    <div className="flex-1 w-full overflow-hidden relative flex items-center justify-center p-4 sm:p-6">
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="w-full h-full object-contain group-hover:scale-106 transition-transform duration-500 drop-shadow-sm"
                      />
                    </div>
                    <div className="p-5 bg-[#FFFFFF] border-t border-[#E7E2D5] text-center">
                      <h2 className="text-xl sm:text-2xl font-bold font-heading text-[#18372A] tracking-wide uppercase">
                        {cat.name}
                      </h2>
                    </div>
                  </div>
                </div>

                {/* Sub-Products List */}
                <div className="lg:col-span-8 p-6 lg:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-col sm:flex-row items-center justify-between mb-6 border-b border-[#E7E2D5] pb-3 gap-2 text-center sm:text-left">
                      <h3 className="font-ui text-sm font-bold uppercase tracking-wider text-[#18372A]">
                        {cat.name} Products Available for Export
                      </h3>
                      <span className="font-ui text-xs text-[#18372A] font-semibold bg-[#18372A]/10 px-3 py-1 rounded-full border border-[#18372A]/20">
                        {cat.items.length} Products
                      </span>
                    </div>

                    {/* Sub Category Cards */}
                    <div className={`grid gap-5 ${cat.items.length === 1 ? 'grid-cols-1 max-w-xs' : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3'}`}>
                      {cat.items.map((it) => (
                        <div
                          key={it.name}
                          className="bg-[#FFFFFF] rounded-2xl border border-[#E7E2D5] overflow-hidden shadow-2xs hover:shadow-md hover:border-[#C9A45C]/50 transition-all duration-300 group flex flex-col text-left"
                        >
                          {/* Card Image */}
                          <div className="h-56 sm:h-60 md:h-52 w-full overflow-hidden bg-[#F7F4EC]/40 relative flex items-center justify-center border-b border-[#E7E2D5] p-3">
                            <img
                              src={it.image}
                              alt={it.name}
                              className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-500"
                              onError={(e) => {
                                if (it.fallbackImage && e.currentTarget.src !== it.fallbackImage) {
                                  e.currentTarget.onerror = null
                                  e.currentTarget.src = it.fallbackImage
                                }
                              }}
                            />
                          </div>

                          {/* Heading & Origin */}
                          <div className="p-3.5 text-center bg-[#FFFFFF] flex flex-col items-center justify-center min-h-[52px] w-full">
                            <h4 className="font-heading font-bold text-[#18372A] text-sm tracking-wide">
                              {it.name}
                            </h4>
                            {it.origin && (
                              <span className="font-ui text-[11px] text-[#252820]/60 mt-0.5">
                                Origin: {it.origin}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Category Bottom Action Bar */}
                  <div className="pt-6 border-t border-[#E7E2D5] flex flex-wrap items-center justify-between gap-3 text-xs mt-8">
                    <span className="font-body text-[#252820]/75">
                      Standard Supply: <strong className="text-[#18372A]">20ft / 40ft FCL Bulk or Pallets</strong>
                    </span>

                    <div className="flex items-center gap-2">
                      <a
                        href={`https://wa.me/971506882868?text=${encodeURIComponent(`Hello Muhammad Usman, I would like to inquire about bulk specifications for ${cat.name}.`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-[#25D366] text-black font-ui font-semibold px-4 py-2 rounded-full hover:bg-[#20ba59] transition-colors cursor-pointer shadow-xs"
                      >
                        <WhatsAppIcon size={14} className="text-black" />
                        <span>Inquire on WhatsApp</span>
                      </a>

                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-1.5 bg-[#18372A] text-white hover:bg-[#25110B] font-ui font-semibold px-4 py-2 rounded-full transition-colors shadow-xs"
                      >
                        <span>Inquire Desk</span>
                        <ChevronRight size={13} className="text-[#C9A45C]" />
                      </Link>
                    </div>
                  </div>

                </div>

              </div>
            </div>
          ))
        )}
      </div>

      {/* ─── Bottom Custom Requirement Box ─── */}
      <section className="bg-[#FFFFFF] py-18 px-6 sm:px-12 border-t border-[#E7E2D5]">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h3 className="text-2xl sm:text-3xl font-bold font-heading text-[#18372A]">
            Looking for a Specific Crop Year, Calibration, or Private Brand Packing?
          </h3>
          <p className="font-body text-[#252820]/75 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Our trade desk in Dubai arranges customized bulk container loads, specific moisture calibrations, and personalized brand packaging.
          </p>
          <div className="pt-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#E96345] hover:bg-[#d85535] text-white font-ui font-bold text-xs uppercase tracking-wider px-7 py-3.5 rounded-full transition-all shadow-md shadow-[#E96345]/20"
            >
              <span>Contact Trade Desk</span>
              <ChevronRight size={14} className="text-white" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}