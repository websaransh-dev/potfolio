'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Eye, Heart } from 'lucide-react'

const tabs = ['All', 'Reels', 'Photos', 'Campaigns'] as const

interface PortfolioItem {
  type: 'Reels' | 'Photos' | 'Campaigns'
  title: string
  client: string
  gradient: string
  accent: string
  views: string
  likes: string
  isVideo: boolean
}

const portfolioItems: PortfolioItem[] = [
  {
    type: 'Reels',
    title: 'Product Launch Reel',
    client: 'Luna Beauty',
    gradient: 'from-[#FF6A3D] via-[#FFB38A] to-[#e1306c]',
    accent: '#FF6A3D',
    views: '2.4M', likes: '180K', isVideo: true,
  },
  {
    type: 'Photos',
    title: 'Brand Editorial',
    client: 'Zara Fashion',
    gradient: 'from-[#1a0a05] via-[#2a1510] to-[#111111]',
    accent: '#FFB38A',
    views: '980K', likes: '75K', isVideo: false,
  },
  {
    type: 'Reels',
    title: 'Restaurant Story',
    client: 'Metro Grill',
    gradient: 'from-[#f59e0b] via-[#ef4444] to-[#FF6A3D]',
    accent: '#f59e0b',
    views: '1.8M', likes: '142K', isVideo: true,
  },
  {
    type: 'Campaigns',
    title: '10K → 120K Growth',
    client: 'Rise Apparel',
    gradient: 'from-[#10b981] via-[#3b82f6] to-[#FF6A3D]',
    accent: '#10b981',
    views: '5.2M', likes: '310K', isVideo: false,
  },
  {
    type: 'Photos',
    title: 'Lifestyle Collection',
    client: 'Pure Organics',
    gradient: 'from-[#FF6A3D] via-[#FFB38A] to-[#FFD4BA]',
    accent: '#FFB38A',
    views: '750K', likes: '58K', isVideo: false,
  },
  {
    type: 'Reels',
    title: 'Brand Transformation',
    client: 'Brew House',
    gradient: 'from-[#FFB38A] via-[#FF6A3D] to-[#e1306c]',
    accent: '#FF6A3D',
    views: '3.1M', likes: '220K', isVideo: true,
  },
  {
    type: 'Campaigns',
    title: 'Influencer Collab',
    client: 'NOVARA Hotel',
    gradient: 'from-[#f59e0b] via-[#10b981] to-[#FF6A3D]',
    accent: '#10b981',
    views: '4.5M', likes: '280K', isVideo: false,
  },
  {
    type: 'Photos',
    title: 'Product Showcase',
    client: 'Stella Spas',
    gradient: 'from-[#e1306c] via-[#FF6A3D] to-[#FFB38A]',
    accent: '#FF6A3D',
    views: '620K', likes: '44K', isVideo: false,
  },
  {
    type: 'Reels',
    title: 'Viral Fitness Reel',
    client: 'Peak Fitness',
    gradient: 'from-[#ef4444] via-[#f59e0b] to-[#10b981]',
    accent: '#ef4444',
    views: '6.8M', likes: '490K', isVideo: true,
  },
]

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState<typeof tabs[number]>('All')

  const filtered =
    activeTab === 'All'
      ? portfolioItems
      : portfolioItems.filter((item) => item.type === activeTab)

  return (
    <section id="portfolio" className="section-padding bg-[#0d0d0d] relative overflow-hidden">
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] opacity-[0.08] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #FF6A3D, transparent)', filter: 'blur(100px)' }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="text-xs font-bold text-[#FF6A3D] uppercase tracking-[0.2em]">Portfolio</span>
          <h2 className="text-4xl sm:text-5xl font-black mt-4 mb-5">
            Our <span className="gradient-text">Creative Work</span>
          </h2>
          <p className="text-[#B3B3B3] text-lg max-w-xl mx-auto">
            Millions of views. Real brands. Real growth.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <div className="flex items-center justify-center gap-2 mb-10 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-[#FF6A3D] to-[#FFB38A] text-white shadow-[0_0_20px_rgba(255,106,61,0.35)]'
                  : 'bg-[#1a1a1a] border border-[#222222] text-[#B3B3B3] hover:border-[#FF6A3D]/30 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence>
            {filtered.map((item) => (
              <motion.div
                key={item.title}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35 }}
                className="group relative rounded-2xl overflow-hidden aspect-[4/3] cursor-pointer"
              >
                {/* Visual background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient}`} />
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: 'radial-gradient(circle at 80% 20%, rgba(255,255,255,0.15) 0%, transparent 50%)',
                  }}
                />
                {/* Noise texture */}
                <div className="absolute inset-0 opacity-10"
                  style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")" }}
                />

                {/* Video badge */}
                {item.isVideo && (
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-sm text-[10px] font-bold text-white flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                    REEL
                  </div>
                )}

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center hover:scale-110 transition-transform duration-200">
                    {item.isVideo
                      ? <Play className="w-6 h-6 text-white ml-1" fill="white" />
                      : <Eye className="w-6 h-6 text-white" />
                    }
                  </div>
                </div>

                {/* Bottom info */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                  <div className="text-white font-bold text-sm">{item.title}</div>
                  <div className="text-white/60 text-xs mt-0.5 mb-2">{item.client}</div>
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] text-white/60 flex items-center gap-1">
                      <Eye className="w-3 h-3" /> {item.views}
                    </span>
                    <span className="text-[10px] text-white/60 flex items-center gap-1">
                      <Heart className="w-3 h-3" /> {item.likes}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
