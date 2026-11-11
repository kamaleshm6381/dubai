import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'

function Counter({ end, suffix = '', duration = 2 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const stepTime = Math.abs(Math.floor((duration * 1000) / end))
    const timer = setInterval(() => {
      start += 1
      setCount(start)
      if (start >= end) clearInterval(timer)
    }, Math.max(stepTime, 20))
    return () => clearInterval(timer)
  }, [inView, end, duration])

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  )
}

const statsData = [
  { value: 6, suffix: '', label: 'Commodity Categories', sub: 'Spices, Nuts, Coffee & More' },
  { value: 20, suffix: '+', label: 'Products Sourced', sub: 'From 8+ origin countries' },
  { value: 10, suffix: '+', label: 'Years Experience', sub: 'In agricultural bulk trade' },
  { value: 100, suffix: '%', label: 'Quality Verified', sub: 'Pre-shipment inspection' },
]

export default function Stats() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section ref={ref} className="py-20 bg-[#060a06] border-y border-white/5 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-around pointer-events-none opacity-20">
        <div className="w-64 h-64 bg-[#c9a84c]/20 rounded-full blur-[80px]" />
        <div className="w-64 h-64 bg-[#27ae60]/20 rounded-full blur-[80px]" />
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-10 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {statsData.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="text-center group"
            >
              <div
                className="text-5xl md:text-6xl font-light gold-text mb-2 tracking-tight group-hover:scale-105 transition-transform"
                style={{ fontFamily: 'Playfair Display' }}
              >
                <Counter end={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-white text-xs tracking-[0.25em] uppercase font-semibold mb-1">
                {stat.label}
              </div>
              <div className="text-white/40 text-[11px]">
                {stat.sub}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
