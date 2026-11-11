const items = [
  'Premium Spices', '✦', 'Finest Nuts', '✦', 'Green Coffee', '✦',
  'Dry Fruits', '✦', 'Basmati Rice', '✦', 'Peas & Lentils', '✦',
  'Black Pepper', '✦', 'Cashew', '✦', 'Pistachio', '✦', 'Almond', '✦',
  'Walnut', '✦', 'Turmeric', '✦', 'Cumin Seeds', '✦', 'Fig Dry', '✦',
  'Golden Raisins', '✦', 'Dry Apricot', '✦', 'Green Coffee', '✦',
]

export default function Marquee() {
  return (
    <div className="bg-[#c9a84c] py-3.5 overflow-hidden relative z-10">
      <div className="marquee-track">
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className={`whitespace-nowrap px-4 text-xs font-semibold tracking-[0.3em] uppercase ${
              item === '✦' ? 'text-black/40 text-[8px]' : 'text-black hover:text-black/60 transition-colors cursor-default'
            }`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
