import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { 
  ChevronLeft, 
  ChevronRight, 
  ArrowRight, 
  ShieldCheck, 
  Truck, 
  Globe, 
  Award, 
  Phone, 
  Headphones, 
  Ship, 
  Anchor, 
  Store, 
  Factory, 
  Box, 
  UtensilsCrossed, 
  CheckCircle2, 
  FileCheck,
  PackageCheck,
  Sparkles
} from 'lucide-react'
import WhatsAppIcon from '../components/WhatsAppIcon'
import ProductBenefitsModal from '../components/ProductBenefitsModal'
import { productCategories } from '../data/productsData'

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [selectedBenefitProduct, setSelectedBenefitProduct] = useState(null)
  const timerRef = useRef(null)

  // 3 Category Spreads with Dispersed Ingredients
  const premiumSlides = [
    {
      id: 'spices',
      category: 'Spices & Seasonings',
      tag: 'PURE HARVEST',
      title1: 'More Than Spices.',
      title2: 'More Than Ingredients.',
      description: 'Finest whole black pepper, golden turmeric, and sun-ripened cumin. Direct farm sourcing with rigorous pre-shipment laboratory certification.',
      image: '/images/hero_spices_spread.jpg',
      primaryBtn: 'Explore Products',
      primaryLink: '/products#spices'
    },
    {
      id: 'nuts-dryfruits',
      category: 'Nuts & Dry Fruits',
      tag: 'NATURE’S GOLD',
      title1: 'Crafted by Nature.',
      title2: 'Graded to Perfection.',
      description: 'Jumbo whole cashews, California almonds, premium pistachios, and sun-cured dry fruits. Carefully calibrated for wholesale packaging and gourmet distribution.',
      image: '/images/hero_nuts_dryfruits_spread.jpg',
      primaryBtn: 'Explore Products',
      primaryLink: '/products#nuts'
    },
    {
      id: 'coffee-rice',
      category: 'Coffee & Basmati Rice',
      tag: 'COMMODITY TRADING',
      title1: 'Origin Integrity.',
      title2: 'Unrivaled Aroma.',
      description: 'High-altitude unroasted green coffee beans and aged authentic Indian & Pakistani basmati rice. Containerized bulk supply backed by Dubai logistics.',
      image: '/images/hero_coffee_rice_spread.jpg',
      primaryBtn: 'Explore Products',
      primaryLink: '/products#coffee'
    }
  ]

  // The 6 Main Category Cards (Using user category images with extra generated bg image)
  const portfolioColumns = [
    {
      id: 'spices',
      title: 'SPICES',
      categoryImage: '/images/spices.jpg',
      fallbackImage: '/images/pepper.jpg',
      link: '/products#spices'
    },
    {
      id: 'nuts',
      title: 'NUTS',
      categoryImage: '/images/nuts.jpg',
      fallbackImage: '/images/cashew.jpg',
      link: '/products#nuts'
    },
    {
      id: 'coffee',
      title: 'COFFEE',
      categoryImage: '/images/green_coffee.jpg',
      fallbackImage: '/images/greencofee.jpg',
      link: '/products#coffee'
    },
    {
      id: 'dry-fruits',
      title: 'DRY FRUITS',
      categoryImage: '/images/dryfruits.jpg',
      fallbackImage: '/images/dry_apricot.jpg',
      link: '/products#dry-fruits'
    },
    {
      id: 'rice',
      title: 'RICE',
      categoryImage: '/images/rice.jpg',
      fallbackImage: '/images/indian_rice.jpg',
      link: '/products#rice'
    },
    {
      id: 'peas-lentils',
      title: 'PEAS & LENTILS',
      categoryImage: '/images/peas_lentils.jpg',
      fallbackImage: '/images/peas&lentals.jpg',
      link: '/products#peas-lentils'
    }
  ]

  // Balanced Featured Commodities for Home Page (No city names, Rice: Indian & Pakistani)
  const featuredCommodities = [
    { name: 'Black Pepper', origin: 'Vietnam & India', homeImage: '/images/pepper.jpg', categoryId: 'spices' },
    { name: 'Cashew', origin: 'Vietnam & India', homeImage: '/images/cashew.jpg', categoryId: 'nuts' },
    { name: 'Almond', origin: 'USA', homeImage: '/images/almond.jpg', categoryId: 'nuts' },
    { name: 'Pistachio', origin: 'USA & Iran', homeImage: '/images/pistachio1.jpg', categoryId: 'nuts' },
    { name: 'Green Coffee', origin: 'Ethiopia & India', homeImage: '/images/green_coffee.jpg', categoryId: 'coffee' },
    { name: 'Dry Apricot', origin: 'Turkey & Afghanistan', homeImage: '/images/dry_apricot.jpg', categoryId: 'dry-fruits' },
    { name: 'Indian', origin: 'India', homeImage: '/images/indian_rice.jpg', categoryId: 'rice' },
    { name: 'Pakistani', origin: 'Pakistan', homeImage: '/images/pakistan_rice.jpg', categoryId: 'rice' },
  ]

  const getFullProductDetails = (item) => {
    for (const cat of productCategories) {
      const found = cat.items.find((i) => i.name.toLowerCase() === item.name.toLowerCase())
      if (found) {
        return {
          ...found,
          categoryName: cat.name,
          homeImage: item.homeImage || found.homeImage || found.image
        }
      }
    }
    return item
  }

  // Export Packaging & Bulk Solutions Data
  const packagingSolutions = [
    {
      title: 'Multi-Ply Bulk Sacks (25kg & 50kg)',
      category: 'Bulk Commodities',
      desc: 'Heavy-duty woven polypropylene (PP) and natural jute bags with high-density polyethylene (PE) moisture-barrier inner liners. Ideal for whole spices, pulses, and basmati rice.',
      icon: Box,
      badge: 'Heavy-Duty Bulk',
      badgeColor: 'bg-emerald-100 text-emerald-800',
      specs: ['Tear-resistant woven weave', 'Moisture-proof inner barrier', 'Palletized & stretch-wrapped']
    },
    {
      title: 'Hermetic Vacuum Cartons (10kg – 25kg)',
      category: 'Edible Nuts & Dry Fruits',
      desc: 'Oxygen-evacuated, nitrogen-flushed multi-layer barrier foil cartons preventing oxidation, preserving kernel crunch, and extending shelf life for cashews, almonds, and dried apricots.',
      icon: PackageCheck,
      badge: 'Vacuum Sealed',
      badgeColor: 'bg-blue-100 text-blue-800',
      specs: ['Nitrogen flushed foil packs', '5-ply corrugated outer cartons', 'Zero oxidation guarantee']
    },
    {
      title: 'Private Label & Retail Packaging',
      category: 'Supermarkets & Brands',
      desc: 'Custom-designed stand-up pouches, BOPP retail bags (500g, 1kg, 2kg, 5kg), and branded master cartons complete with international barcodes, nutrition panels, and batch printing.',
      icon: Store,
      badge: 'Custom Branding',
      badgeColor: 'bg-purple-100 text-purple-800',
      specs: ['Custom brand artwork', 'EAN/UPC barcode integration', 'Zipper & heat-sealed closures']
    },
    {
      title: 'Ocean Cargo Container Protection',
      category: 'Maritime Freight',
      desc: 'Full container load (FCL) preparation featuring industrial desiccant moisture poles, kraft paper lining, floor cushioning, and certified tamper-evident container security bolt seals.',
      icon: ShieldCheck,
      badge: 'Transit Protection',
      badgeColor: 'bg-amber-100 text-amber-800',
      specs: ['Industrial desiccant poles', 'Kraft paper thermal barrier', 'Tamper-evident bolt seals']
    }
  ]

  // B2B Industry Sectors Served
  const industrySectors = [
    {
      title: 'Supermarket & Hypermarket Chains',
      icon: Store,
      badge: 'Retail Distribution',
      description: 'Shelf-stable bulk supplies, retail-ready cartons (500g to 5kg), barcode compliance, and regular palletized replenishment across GCC retail chains.',
      points: ['Private labeling support', 'Custom carton packaging', 'Barcoding & batch traceability']
    },
    {
      title: 'Food Processors & Spice Blenders',
      icon: Factory,
      badge: 'Industrial Processing',
      description: 'Standardized volatile oil parameters, certified mesh sizing, low moisture levels, and microbiological testing for seasoning and sauce formulation.',
      points: ['Guaranteed moisture thresholds', 'Uniform mesh specifications', 'Aflatoxin & purity lab tests']
    },
    {
      title: 'Wholesale Re-Packers & Bulk Traders',
      icon: Box,
      badge: 'Commercial Re-Packaging',
      description: '25kg and 50kg export-grade PP woven sacks with polyethylene (PE) moisture-barrier inner liners, optimized for 20ft & 40ft container stuffing.',
      points: ['20ft & 40ft FCL container loads', 'Heavy-duty multi-ply bags', 'Direct port-to-port CIF delivery']
    },
    {
      title: 'Hospitality & HORECA Foodservice',
      icon: UtensilsCrossed,
      badge: 'Premium Foodservice',
      description: 'Hand-selected whole spices, aged aromatic basmati rice, and graded premium nuts delivering dependable kitchen consistency for hotels and catering.',
      points: ['Consistent visual grade appeal', 'Aged grains with high elongation', 'Year-round contract pricing']
    }
  ]

  // Continuous automatic slide progression (5.5s per slide)
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % premiumSlides.length)
    }, 5500)

    return () => clearInterval(timerRef.current)
  }, [premiumSlides.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % premiumSlides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + premiumSlides.length) % premiumSlides.length)
  }

  const active = premiumSlides[currentSlide]

  return (
    <div className="bg-[#fbfbfb] text-gray-900 font-sans">
      
      {/* ─── ULTRA-PREMIUM SPREAD HERO (LOCKED HEIGHT FOR ZERO SHIFT) ─── */}
      <section className="relative h-[640px] sm:h-[680px] lg:h-[720px] w-full flex items-center justify-center overflow-hidden bg-[#140804] select-none">
        
        {/* Dynamic Background Image Layers with Smooth 1s Cross-fade */}
        {premiumSlides.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.category}
              className="w-full h-full object-cover object-center"
            />
          </div>
        ))}

        {/* Studio Radial Vignette & Warm Ambient Depth */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(30,12,7,0.42) 0%, rgba(18,7,4,0.72) 58%, rgba(10,4,2,0.92) 100%)'
          }}
        />

        {/* Subtle Floating Specks / Particles */}
        <div className="absolute inset-0 pointer-events-none opacity-30">
          <div className="absolute top-1/4 left-1/4 w-1.5 h-1.5 rounded-full bg-amber-400 blur-xs animate-float-slow" />
          <div className="absolute top-1/3 right-1/3 w-2 h-2 rounded-full bg-amber-200 blur-xs animate-float-reverse" />
          <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 rounded-full bg-amber-500 blur-xs animate-float-slow" />
        </div>

        {/* Centerpiece Luxury Content (Fixed Layout, Attached Tabs Button Removed) */}
        <div className="relative z-30 max-w-4xl mx-auto px-6 text-center flex flex-col items-center justify-center pt-4">

          {/* Headline Container (Locked Min-Height for Smooth Height Preservation) */}
          <div className="min-h-[110px] sm:min-h-[140px] lg:min-h-[160px] flex items-center justify-center">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif text-white tracking-tight leading-[1.08] drop-shadow-md">
              <span>{active.title1}</span>
              <br />
              <span className="italic font-light text-amber-200">
                {active.title2}
              </span>
            </h1>
          </div>

          {/* Description Container (Locked Min-Height for Smooth Height Preservation) */}
          <div className="min-h-[48px] sm:min-h-[56px] flex items-center justify-center mt-3 mb-8">
            <p className="text-amber-100/85 text-xs sm:text-base max-w-xl mx-auto font-light leading-relaxed drop-shadow-xs">
              {active.description}
            </p>
          </div>

          {/* Single Action Button */}
          <div className="flex items-center justify-center">
            <Link
              to={active.primaryLink}
              className="bg-[#e86343] hover:bg-[#d85535] text-white font-bold text-xs uppercase tracking-wider px-9 py-3.5 rounded-full shadow-xl transition-all duration-300 hover:scale-105 flex items-center gap-2 cursor-pointer"
            >
              <span>{active.primaryBtn}</span>
              <ArrowRight size={14} />
            </Link>
          </div>

        </div>

        {/* Circular Left & Right Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full border border-white/20 bg-black/35 hover:bg-black/60 text-white flex items-center justify-center transition-all shadow-md hover:scale-110 cursor-pointer backdrop-blur-xs"
          aria-label="Previous Slide"
        >
          <ChevronLeft size={22} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full border border-white/20 bg-black/35 hover:bg-black/60 text-white flex items-center justify-center transition-all shadow-md hover:scale-110 cursor-pointer backdrop-blur-xs"
          aria-label="Next Slide"
        >
          <ChevronRight size={22} />
        </button>

        {/* Bottom Slide Indicators */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
          {premiumSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentSlide ? 'w-8 bg-[#e86343]' : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* ─── Highlights Strip with COLORFUL ICONS ─── */}
      <section className="bg-white border-b border-gray-200 py-7 px-6 sm:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 shadow-xs">
              <Globe size={24} />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-gray-900">Direct Sourcing</div>
              <div className="text-xs text-gray-500">Origin plantations across 8+ countries</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 shadow-xs">
              <ShieldCheck size={24} />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-gray-900">Lab Inspected</div>
              <div className="text-xs text-gray-500">Strict moisture &amp; purity certification</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0 shadow-xs">
              <Truck size={24} />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-gray-900">Containerized Bulk</div>
              <div className="text-xs text-gray-500">FCL &amp; palletized commercial shipping</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center flex-shrink-0 shadow-xs">
              <Award size={24} />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-gray-900">Dubai Trading Hub</div>
              <div className="text-xs text-gray-500">Fast GCC &amp; global customs clearance</div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Company Heritage & Overview (EXPORT IMAGE SET) ─── */}
      <section className="py-20 px-6 sm:px-12 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-[#c9a84c] mb-2">
              About Ard Al Jannat
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#0f2d1e] mb-6 leading-tight">
              A Trusted Partner for International Food Commodity Trade
            </h2>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-4">
              Headquartered in Dubai, United Arab Emirates, <strong className="text-gray-900">Ard Al Jannat Foodstuff Trading LLC</strong> is an established international export merchant connecting major agricultural growers with supermarket groups, wholesale repackers, and food processing manufacturers throughout the Middle East and worldwide.
            </p>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6">
              Directed by <strong className="text-gray-900">Muhammad Usman</strong>, Managing Director, we uphold stringent export standards, honest commercial ethics, and disciplined maritime shipping schedules across every container traded.
            </p>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-gray-50 p-4 rounded border-l-4 border-[#0f2d1e]">
                <div className="text-2xl font-bold text-[#0f2d1e]">10+</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Years Industry Trust</div>
              </div>
              <div className="bg-gray-50 p-4 rounded border-l-4 border-[#c9a84c]">
                <div className="text-2xl font-bold text-[#0f2d1e]">100%</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Export Certified</div>
              </div>
            </div>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 bg-[#0f2d1e] text-white hover:bg-[#18462f] text-xs font-semibold px-6 py-3 rounded transition-colors"
            >
              <span>View Company Details</span>
              <ArrowRight size={14} className="text-[#c9a84c]" />
            </Link>
          </div>

          {/* Export Shipping Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-200 bg-gray-100 group">
              <img
                src="/images/export_shipping.jpg"
                alt="International container export cargo shipping operations"
                className="w-full h-[380px] sm:h-[440px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-4 left-4 bg-black/75 backdrop-blur-xs text-white text-xs px-3 py-1.5 rounded">
                International Container Export Operations · Dubai Port Gateway
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── EXPORT PORTFOLIO SECTION (WHITE BG, EXTRA GENERATED BG IMAGE, LOGO ON CARD, IMAGE + NAME) ─── */}
      <section className="py-16 bg-white border-t border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 mb-10 text-center">
          <span className="text-xs uppercase tracking-widest text-[#0f2d1e] font-bold">
            Export Portfolio
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#0f2d1e] mt-1">
            Our Core Commodity Categories
          </h2>
          <p className="text-gray-500 text-xs sm:text-sm mt-1 max-w-xl mx-auto">
            Directly sourced, laboratory inspected, and containerized for international commercial supply.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 max-w-7xl mx-auto px-4 sm:px-8 gap-4 sm:gap-6">
          {portfolioColumns.map((col) => (
            <Link
              key={col.id}
              to={col.link}
              className="relative bg-white rounded-2xl border border-gray-200 hover:border-[#1e70bf] shadow-xs hover:shadow-xl transition-all duration-300 p-4 sm:p-5 flex flex-col items-center justify-between text-center group overflow-hidden"
            >
              {/* Extra Generated Background Image for Main Card */}
              <div className="absolute inset-0 z-0 pointer-events-none">
                <img
                  src="/images/main_card_bg.jpg"
                  alt=""
                  className="w-full h-full object-cover opacity-10 group-hover:opacity-20 transition-opacity duration-500"
                />
                <div className="absolute inset-0 bg-white/70" />
              </div>

              {/* Top: Brand Logo for Card (NO yellow line, NO yellow badge) */}
              <div className="relative z-10 flex flex-col items-center mb-3">
                <img
                  src="/Icon/Logo.png"
                  alt="Ard Al Jannat"
                  className="h-9 w-auto object-contain"
                  onError={(e) => {
                    if (!e.currentTarget.src.endsWith('Logo.jpg')) {
                      e.currentTarget.src = '/Icon/Logo.jpg'
                    }
                  }}
                />
                <span className="text-[10px] font-black text-[#0f2d1e] tracking-wider uppercase mt-1">
                  ARD AL JANNAT
                </span>
              </div>

              {/* Center: Main Category Image (Crystal Clear Visibility, No Cropping, Fallback Ready) */}
              <div className="relative z-10 w-full h-44 sm:h-48 rounded-xl overflow-hidden bg-white border border-gray-100 p-2 flex items-center justify-center mb-3 shadow-xs group-hover:shadow-md transition-shadow">
                <img
                  src={col.categoryImage}
                  alt={col.title}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 drop-shadow-xs"
                  onError={(e) => {
                    if (col.fallbackImage && e.currentTarget.src !== col.fallbackImage) {
                      e.currentTarget.src = col.fallbackImage
                    }
                  }}
                />
              </div>

              {/* Bottom: JUST Category Name is enough (no grade, no packaging, clean) */}
              <div className="relative z-10 w-full text-center pt-1">
                <h3 className="text-base sm:text-lg font-black text-gray-900 group-hover:text-[#1e70bf] uppercase tracking-wider transition-colors">
                  {col.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ─── DIRECT HARVEST SECTION (CRYSTAL CLEAR VIEWS OF COMMODITY IMAGES) ─── */}
      <section className="py-16 px-4 sm:px-8 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#0f2d1e] font-bold">
                Direct Harvest Commodities
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#0f2d1e] mt-1">
                Featured Crop Selections
              </h2>
              <p className="text-gray-500 text-xs sm:text-sm mt-1">
                Premium grade agricultural commodities photographed in our commercial trading warehouse.
              </p>
            </div>

            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-[#0f2d1e] text-white hover:bg-[#18462f] text-xs font-bold px-5 py-2.5 rounded-lg transition-colors shadow-xs"
            >
              <span>Explore All Products</span>
              <ArrowRight size={13} className="text-[#c9a84c]" />
            </Link>
          </div>

          {/* Grid with Crystal Clear Product Image Views (No Cropping, Inside Card ONLY Product Name, Click for Benefits) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {featuredCommodities.map((item) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setSelectedBenefitProduct(getFullProductDetails(item))}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-xs hover:shadow-lg hover:border-[#1e70bf] hover:-translate-y-0.5 transition-all duration-300 group flex flex-col text-left cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-[#1e70bf]/20"
                title={`Click to view health & commercial benefits of ${item.name}`}
              >
                {/* Clear Bright Image Frame with object-contain to prevent any cropping */}
                <div className="h-48 sm:h-52 bg-white flex items-center justify-center p-3 relative overflow-hidden border-b border-gray-100 w-full">
                  <img
                    src={item.homeImage}
                    alt={item.name}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 drop-shadow-xs"
                  />
                  {/* Floating hover badge */}
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/75 backdrop-blur-xs text-white text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                    <Sparkles size={11} className="text-amber-400" />
                    <span>View Benefits</span>
                  </div>
                </div>

                {/* Inside Card ONLY Name (No Subtopic, No Specs, Clean & Minimal) */}
                <div className="py-4 px-3 text-center bg-white flex-1 flex items-center justify-center w-full group-hover:bg-blue-50/20 transition-colors">
                  <h3 className="font-bold text-gray-900 text-sm sm:text-base group-hover:text-[#1e70bf] transition-colors">
                    {item.name}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ─── EXPORT PACKAGING & PROCESSING SOLUTIONS ─── */}
      <section className="py-20 px-6 sm:px-12 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#1e70bf] block mb-2">
                Packaging &amp; Processing
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#0f2d1e] tracking-tight">
                Export Packaging &amp; Warehousing Solutions
              </h2>
              <p className="text-gray-600 text-sm mt-2 max-w-2xl leading-relaxed">
                Engineered export packaging solutions designed to withstand extended maritime voyages, lock in harvest freshness, and prevent humidity damage.
              </p>
            </div>

            <div className="flex items-center gap-3 bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-xl text-xs font-semibold text-gray-700">
              <PackageCheck size={18} className="text-[#1e70bf]" />
              <span>Certified Food-Grade Export Packaging</span>
            </div>
          </div>

          {/* Packaging Solutions Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {packagingSolutions.map((sol, idx) => {
              const IconComp = sol.icon
              return (
                <div
                  key={idx}
                  className="bg-gray-50/60 rounded-2xl border border-gray-200 p-6 flex flex-col justify-between hover:shadow-lg hover:border-gray-300 hover:bg-white transition-all duration-300 group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-[#1e70bf] shadow-2xs group-hover:scale-105 transition-transform">
                        <IconComp size={20} />
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${sol.badgeColor}`}>
                        {sol.badge}
                      </span>
                    </div>

                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
                      {sol.category}
                    </span>
                    <h3 className="text-base font-bold text-gray-900 mb-2 group-hover:text-[#1e70bf] transition-colors">
                      {sol.title}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed mb-5">
                      {sol.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-200/80 space-y-1.5">
                    {sol.specs.map((item, sIdx) => (
                      <div key={sIdx} className="flex items-center gap-2 text-xs text-gray-700">
                        <CheckCircle2 size={12} className="text-[#0f2d1e] flex-shrink-0" />
                        <span className="text-[11px] font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Global Logistics Capabilities Bar */}
          <div className="mt-10 bg-gradient-to-r from-[#0f2d1e] to-[#18462f] text-white p-6 sm:p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
            <div className="space-y-1 text-center md:text-left">
              <h4 className="text-base sm:text-lg font-bold">Standardized International Shipping Terms</h4>
              <p className="text-white/80 text-xs sm:text-sm">
                We support flexible contracting: FOB (Origin Ports), CIF (Worldwide Delivery), CFR, and Ex-Warehouse Dubai.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-xs px-3.5 py-1.5 rounded-lg text-xs font-medium">
                <CheckCircle2 size={14} className="text-emerald-400" />
                <span>20ft &amp; 40ft FCL Bulk</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-xs px-3.5 py-1.5 rounded-lg text-xs font-medium">
                <FileCheck size={14} className="text-emerald-400" />
                <span>Dubai Chamber COO</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-xs px-3.5 py-1.5 rounded-lg text-xs font-medium">
                <ShieldCheck size={14} className="text-emerald-400" />
                <span>Phytosanitary Clearance</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── PRE-SHIPMENT QUALITY ASSURANCE (MOVED ABOVE CARD, WHITE BG) ─── */}
      <section className="bg-white py-20 px-6 sm:px-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#c9a84c] mb-2 block">
              Quality Assurance
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#0f2d1e]">
              Pre-Shipment Inspection Protocol
            </h2>
            <p className="text-gray-600 text-sm mt-3">
              We eliminate quality risks before consignments leave port through mandatory batch testing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-xl border border-gray-200 bg-gray-50/50 flex flex-col md:flex-row items-center md:items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0">
                <ShieldCheck size={26} />
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-900 mb-1">Laboratory Certified</h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Every batch is inspected for moisture, purity, aflatoxin, and physical grading by certified inspectors.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-xl border border-gray-200 bg-gray-50/50 flex flex-col md:flex-row items-center md:items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center flex-shrink-0">
                <Truck size={26} />
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-900 mb-1">Containerized Export</h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Year-round availability with Full Container Load (FCL) and palletized consolidation for distributors and supermarket chains.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-xl border border-gray-200 bg-gray-50/50 flex flex-col md:flex-row items-center md:items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center flex-shrink-0">
                <Headphones size={26} />
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-900 mb-1">Instant Commercial Support</h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Direct commercial responses via phone and WhatsApp from Managing Director Muhammad Usman within 24 hours.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── NEW SECTION 2: COMMERCIAL EXPORT & B2B INDUSTRY SECTORS ─── */}
      <section className="py-20 px-6 sm:px-12 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1e70bf] mb-2 block">
              B2B Commercial Solutions
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#0f2d1e]">
              Serving Key International Food Sectors
            </h2>
            <p className="text-gray-600 text-sm mt-3 leading-relaxed">
              From industrial manufacturing ingredients to supermarket retail programs, our flexible bulk packaging and calibrated grading meet exact commercial specifications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industrySectors.map((sector, idx) => {
              const IconComp = sector.icon
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-gray-200 p-6 flex flex-col justify-between shadow-xs hover:shadow-xl hover:border-[#1e70bf] transition-all duration-300 group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#1e70bf] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                      <IconComp size={24} />
                    </div>

                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
                      {sector.badge}
                    </span>
                    <h3 className="text-base font-bold text-gray-900 mb-3 group-hover:text-[#1e70bf] transition-colors">
                      {sector.title}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed mb-6">
                      {sector.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-100 space-y-2">
                    {sector.points.map((pt, pIdx) => (
                      <div key={pIdx} className="flex items-center gap-2 text-xs text-gray-700">
                        <CheckCircle2 size={13} className="text-[#0f2d1e] flex-shrink-0" />
                        <span className="font-medium text-[11px] sm:text-xs">{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── COMMERCIAL DESK SECTION (WHITE BG AS REQUESTED) ─── */}
      <section className="bg-white text-gray-900 py-16 px-6 sm:px-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left bg-gray-50 p-8 sm:p-12 rounded-2xl border border-gray-200">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#1e70bf] font-bold">
              Commercial Desk
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#0f2d1e] mt-1 mb-2">
              Have a Specific Requirement or Looking for Wholesale Samples?
            </h2>
            <p className="text-gray-600 text-sm max-w-xl">
              Connect directly with Managing Director Muhammad Usman and our procurement specialists for CIF / FOB quotations.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="tel:+971506882868"
              className="inline-flex items-center gap-2 bg-white text-gray-900 font-bold text-xs px-5 py-3 rounded-lg border border-gray-300 hover:bg-gray-100 transition-colors shadow-xs cursor-pointer"
            >
              <Phone size={14} className="text-[#0f2d1e]" />
              <span>Call +971 50 6882868</span>
            </a>

            <a
              href="https://wa.me/971506882868"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-black font-bold text-xs px-5 py-3 rounded-lg hover:bg-[#20ba59] transition-colors shadow-xs cursor-pointer"
            >
              <WhatsAppIcon size={16} className="text-black" />
              <span>WhatsApp Message</span>
            </a>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#0f2d1e] text-white font-bold text-xs px-5 py-3 rounded-lg hover:bg-[#18462f] transition-colors shadow-xs cursor-pointer"
            >
              <span>Contact Trade Desk</span>
              <ArrowRight size={14} />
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
