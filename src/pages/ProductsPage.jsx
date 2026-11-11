import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Package, Globe, Search, X, ChevronRight, Sparkles } from 'lucide-react'
import WhatsAppIcon from '../components/WhatsAppIcon'
import ProductBenefitsModal from '../components/ProductBenefitsModal'
import { productCategories } from '../data/productsData'

export default function ProductsPage() {
  const [selectedFilter, setSelectedFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedBenefitProduct, setSelectedBenefitProduct] = useState(null)
  const location = useLocation()

  const filterOptions = [
    { id: 'all', label: 'All Commodities' },
    { id: 'spices', label: 'Spices & Seasonings' },
    { id: 'nuts-dry-fruits', label: 'Nuts & Dry Fruits' },
    { id: 'coffee-rice', label: 'Coffee & Basmati Rice' },
    { id: 'peas-lentils', label: 'Pulses & Lentils' },
  ]

  // Detect URL Hash on mount or route change (e.g. /products#spices)
  useEffect(() => {
    if (location.hash) {
      const hashId = location.hash.replace('#', '')
      if (hashId === 'nuts' || hashId === 'dry-fruits') {
        setSelectedFilter('nuts-dry-fruits')
      } else if (hashId === 'coffee' || hashId === 'rice') {
        setSelectedFilter('coffee-rice')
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
      if (selectedFilter === 'spices') return cat.id === 'spices'
      if (selectedFilter === 'nuts-dry-fruits') return cat.id === 'nuts' || cat.id === 'dry-fruits'
      if (selectedFilter === 'coffee-rice') return cat.id === 'coffee' || cat.id === 'rice'
      if (selectedFilter === 'peas-lentils') return cat.id === 'peas-lentils'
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
    <div className="bg-[#fcfcfc] text-gray-800">
      
      {/* ─── Page Banner (Centered, Clean White) ─── */}
      <div className="bg-white border-b border-gray-200 py-12 sm:py-16 px-4 sm:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <span className="text-xs uppercase tracking-widest text-[#1e70bf] font-bold block mb-2">
            Export Commodities
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0f2d1e] mb-3">
            Product Portfolio &amp; Technical Specifications
          </h1>
          <p className="text-gray-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Real camera-inspected quality agricultural commodities ready for bulk containerized shipment and regional distribution.
          </p>
        </div>
      </div>

      {/* ─── Search & Category Filter Bar (Centered, Neat, Pill Badges Matching Design) ─── */}
      <div className="bg-white border-b border-gray-200 sticky top-[73px] z-30 shadow-xs py-4 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-4 text-center">
          
          {/* Centered Category Buttons - Pill style with coral active and dark inactive buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {filterOptions.map((opt) => {
              const isSelected = selectedFilter === opt.id
              return (
                <button
                  key={opt.id}
                  onClick={() => setSelectedFilter(opt.id)}
                  className={`text-[11px] sm:text-xs px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-[#eb5a36] text-white shadow-md shadow-[#eb5a36]/25 ring-2 ring-[#eb5a36]/30 scale-[1.02]'
                      : 'bg-[#18181b] text-zinc-100 border border-zinc-700/60 hover:bg-[#27272a] hover:text-white shadow-xs'
                  }`}
                >
                  {opt.label}
                </button>
              )
            })}
          </div>

          {/* Centered Keyword Search Input */}
          <div className="relative w-full max-w-md">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by commodity name (e.g. pepper, cashew, rice)..."
              className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-9 py-2.5 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#1e70bf] focus:ring-2 focus:ring-[#1e70bf]/20 focus:bg-white transition-all shadow-2xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <X size={14} />
              </button>
            )}
          </div>

        </div>
      </div>

      {/* ─── Product Catalog Grid ─── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 space-y-12">
        {filteredCategories.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-200">
            <p className="text-gray-500 text-sm">No products found matching "{searchQuery}".</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedFilter('all') }}
              className="mt-3 text-xs text-[#1e70bf] font-bold underline cursor-pointer"
            >
              Clear search &amp; filters
            </button>
          </div>
        ) : (
          filteredCategories.map((cat) => (
            <div
              key={cat.id}
              id={cat.id}
              className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                
                {/* Category Main Image & Heading ONLY (All extra text/origins/packing removed) */}
                <div className="lg:col-span-4 flex flex-col bg-white border-b lg:border-b-0 lg:border-r border-gray-200">
                  <div className="relative h-64 sm:h-72 lg:h-full w-full min-h-[260px] overflow-hidden bg-gray-50 group flex flex-col">
                    <div className="flex-1 w-full overflow-hidden relative flex items-center justify-center p-3">
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4 bg-white border-t border-gray-100 text-center">
                      <h2 className="text-xl sm:text-2xl font-bold font-serif text-[#0f2d1e] tracking-wide uppercase">
                        {cat.name}
                      </h2>
                    </div>
                  </div>
                </div>

                {/* Sub-Products List (Image and Heading Only, Clean & Neat) */}
                <div className="lg:col-span-8 p-6 lg:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-col sm:flex-row items-center justify-between mb-6 border-b border-gray-100 pb-3 gap-2 text-center sm:text-left">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-gray-800">
                        {cat.name} Products Available for Export
                      </h3>
                      <span className="text-xs text-[#0f2d1e] font-semibold bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                        {cat.items.length} Products
                      </span>
                    </div>

                    {/* Sub Category Cards - Image & Heading ONLY, Click to View Benefits */}
                    <div className={`grid gap-5 ${cat.items.length === 1 ? 'grid-cols-1 max-w-xs' : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3'}`}>
                      {cat.items.map((it) => (
                        <button
                          key={it.name}
                          type="button"
                          onClick={() => setSelectedBenefitProduct({ ...it, categoryName: cat.name })}
                          className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-xs hover:shadow-lg hover:border-[#1e70bf] hover:-translate-y-0.5 transition-all duration-300 group flex flex-col text-left cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-[#1e70bf]/20"
                          title={`Click to view health & commercial benefits of ${it.name}`}
                        >
                          {/* Card Image - Clear, Prominent & Neat */}
                          <div className="h-44 sm:h-48 md:h-52 w-full overflow-hidden bg-gray-50 relative flex items-center justify-center border-b border-gray-100">
                            <img
                              src={it.image}
                              alt={it.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            {/* Floating hover badge */}
                            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/75 backdrop-blur-xs text-white text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                              <Sparkles size={11} className="text-amber-400" />
                              <span>View Benefits</span>
                            </div>
                          </div>

                          {/* Heading ONLY - Clean, Centered, Bold */}
                          <div className="p-3.5 text-center bg-white flex items-center justify-center min-h-[52px] w-full group-hover:bg-blue-50/20 transition-colors">
                            <h4 className="font-bold text-gray-900 text-sm tracking-wide group-hover:text-[#1e70bf] transition-colors">
                              {it.name}
                            </h4>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Category Bottom Action Bar */}
                  <div className="pt-6 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3 text-xs mt-8">
                    <span className="text-gray-500">
                      Standard Supply: <strong>20ft / 40ft FCL Bulk or Pallets</strong>
                    </span>

                    <div className="flex items-center gap-2">
                      <a
                        href={`https://wa.me/971506882868?text=${encodeURIComponent(`Hello Muhammad Usman, I would like to inquire about bulk specifications for ${cat.name}.`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-[#25D366] text-black font-semibold px-3.5 py-2 rounded-lg hover:bg-[#20ba59] transition-colors cursor-pointer"
                      >
                        <WhatsAppIcon size={14} className="text-black" />
                        <span>Inquire on WhatsApp</span>
                      </a>

                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-1 bg-[#0f2d1e] text-white hover:bg-[#18462f] font-semibold px-3.5 py-2 rounded-lg transition-colors"
                      >
                        <span>Inquire Desk</span>
                        <ChevronRight size={13} className="text-[#c9a84c]" />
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
      <section className="bg-white py-14 px-4 border-t border-gray-200">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h3 className="text-2xl font-bold font-serif text-[#0f2d1e]">
            Looking for a Specific Crop Year, Calibration, or Private Brand Packing?
          </h3>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto">
            Our trade desk in Dubai arranges customized bulk container loads, specific moisture calibrations, and personalized brand packaging.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#0f2d1e] text-white hover:bg-[#18462f] font-semibold text-xs px-6 py-3 rounded transition-colors"
            >
              <span>Contact Trade Desk</span>
              <ChevronRight size={14} className="text-[#c9a84c]" />
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Product Benefits Modal */}
      <ProductBenefitsModal
        product={selectedBenefitProduct}
        onClose={() => setSelectedBenefitProduct(null)}
      />

    </div>
  )
}
