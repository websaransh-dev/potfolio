'use client'

import { motion } from 'framer-motion'

const clients = [
  'ZARA FASHION', 'BREW HOUSE', 'LUNA BEAUTY', 'PEAK FITNESS',
  'NOVARA HOTEL', 'SKYE EATS', 'BOLD BRANDS', 'PURE ORGANICS',
  'METRO GRILL', 'RISE APPAREL', 'STELLA SPAS', 'NOVA TECH',
]

export default function TrustLogos() {
  const doubled = [...clients, ...clients]

  return (
    <section className="py-14 bg-[#111111] border-y border-[#222222] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-8 text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs font-bold text-[#555555] uppercase tracking-[0.2em]"
        >
          Trusted by 500+ brands worldwide
        </motion.p>
      </div>

      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-28 bg-gradient-to-r from-[#111111] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-28 bg-gradient-to-l from-[#111111] to-transparent z-10 pointer-events-none" />

        <div className="flex overflow-hidden">
          <div className="animate-marquee flex gap-8 items-center whitespace-nowrap shrink-0">
            {doubled.map((client, i) => (
              <div
                key={i}
                className="flex-shrink-0 px-5 py-2.5 rounded-xl border border-[#222222] bg-[#1a1a1a] text-[#555555] font-black tracking-[0.15em] text-xs hover:text-[#FF6A3D] hover:border-[#FF6A3D]/20 transition-colors duration-300 cursor-default"
              >
                {client}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
