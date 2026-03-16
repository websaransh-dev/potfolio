'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Eye, Tag, X } from 'lucide-react'
import Image, { StaticImageData } from 'next/image'
import gallery01 from './images-gallery/pixelperfection_157_14041222_105001452.jpg'
import gallery02 from './images-gallery/pixelperfection_157_14041222_105004444.jpg'
import gallery03 from './images-gallery/pixelperfection_157_14041222_105024208.jpg'
import gallery04 from './images-gallery/pixelperfection_157_14041222_105058507.jpg'
import gallery05 from './images-gallery/pixelperfection_157_14041222_105130070.jpg'
import gallery06 from './images-gallery/pixelperfection_157_14041222_105138784.jpg'
import gallery07 from './images-gallery/pixelperfection_157_14041222_105147025.jpg'
import gallery08 from './images-gallery/pixelperfection_157_14041222_105154934.jpg'
import gallery09 from './images-gallery/pixelperfection_157_14041222_105458008.jpg'
import gallery10 from './images-gallery/pixelperfection_157_14041222_114441424.jpg'
import gallery11 from './images-gallery/pixelperfection_157_14041222_114448201.jpg'
import gallery12 from './images-gallery/pixelperfection_157_14041222_114527346.jpg'
import gallery13 from './images-gallery/pixelperfection_157_14041222_114543132.jpg'
import gallery14 from './images-gallery/pixelperfection_157_14041222_114608565.jpg'

const tabs = ['All', 'Photos', 'Campaigns'] as const

interface PortfolioItem {
  type: 'Photos' | 'Campaigns'
  title: string
  client: string
  image: StaticImageData
  accent: string
  format: string
  tags: string[]
}

const portfolioItems: PortfolioItem[] = [
  {
    type: 'Photos',
    title: 'Launch Product Frames',
    client: 'Beauty Label',
    image: gallery01,
    accent: '#FF6A3D',
    format: 'Product Shoot',
    tags: ['Launch', 'Studio', 'Retail'],
  },
  {
    type: 'Photos',
    title: 'Brand Editorial Mood',
    client: 'Fashion Campaign',
    image: gallery02,
    accent: '#FFB38A',
    format: 'Editorial',
    tags: ['Branding', 'Direction', 'Visual Identity'],
  },
  {
    type: 'Photos',
    title: 'Storytelling Lifestyle Set',
    client: 'Hospitality Brand',
    image: gallery03,
    accent: '#f59e0b',
    format: 'Lifestyle Shoot',
    tags: ['Atmosphere', 'People', 'Narrative'],
  },
  {
    type: 'Campaigns',
    title: 'Campaign Hero Visuals',
    client: 'Growth Campaign',
    image: gallery04,
    accent: '#10b981',
    format: 'Campaign Creative',
    tags: ['Ads', 'Launch', 'Conversion'],
  },
  {
    type: 'Photos',
    title: 'Lifestyle Collection',
    client: 'Wellness Brand',
    image: gallery05,
    accent: '#FFB38A',
    format: 'Lookbook',
    tags: ['Lifestyle', 'Soft Light', 'Premium'],
  },
  {
    type: 'Photos',
    title: 'Brand Refresh Gallery',
    client: 'Cafe Brand',
    image: gallery06,
    accent: '#FF6A3D',
    format: 'Brand Shoot',
    tags: ['Refresh', 'Identity', 'Content Bank'],
  },
  {
    type: 'Campaigns',
    title: 'Seasonal Promo Creatives',
    client: 'Hotel Campaign',
    image: gallery07,
    accent: '#10b981',
    format: 'Campaign Set',
    tags: ['Seasonal', 'Offer', 'Digital Ads'],
  },
  {
    type: 'Photos',
    title: 'Product Showcase',
    client: 'Skincare Line',
    image: gallery08,
    accent: '#FF6A3D',
    format: 'Product Photography',
    tags: ['Packaging', 'Close-up', 'Commerce'],
  },
  {
    type: 'Photos',
    title: 'High-Energy Brand Frames',
    client: 'Activewear Label',
    image: gallery09,
    accent: '#ef4444',
    format: 'Campaign Shoot',
    tags: ['Bold', 'Dynamic', 'Brand Presence'],
  },
  {
    type: 'Photos',
    title: 'Detail-Oriented Product Set',
    client: 'Luxury Product',
    image: gallery10,
    accent: '#FFD2B5',
    format: 'Studio Detail',
    tags: ['Texture', 'Highlights', 'E-commerce'],
  },
  {
    type: 'Photos',
    title: 'Natural Light Lifestyle',
    client: 'Daily Use Brand',
    image: gallery11,
    accent: '#D98A5B',
    format: 'Lifestyle Content',
    tags: ['Natural', 'Warm', 'Audience Fit'],
  },
  {
    type: 'Campaigns',
    title: 'Campaign Storyboard Stills',
    client: 'Promo Rollout',
    image: gallery12,
    accent: '#f59e0b',
    format: 'Campaign Assets',
    tags: ['Storyboard', 'Social', 'Ads'],
  },
  {
    type: 'Photos',
    title: 'Identity-Focused Shoot',
    client: 'Signature Brand',
    image: gallery13,
    accent: '#10b981',
    format: 'Brand Visuals',
    tags: ['Signature', 'Positioning', 'Premium'],
  },
  {
    type: 'Photos',
    title: 'Hero Product Composition',
    client: 'Consumer Brand',
    image: gallery14,
    accent: '#FF6A3D',
    format: 'Hero Shot',
    tags: ['Hero', 'Product', 'Conversion'],
  },
]

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState<typeof tabs[number]>('All')
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null)

  const filtered =
    activeTab === 'All'
      ? portfolioItems
      : portfolioItems.filter((item) => item.type === activeTab)

  return (
    <section id="portfolio" className="section-padding bg-[#0d0d0d] relative overflow-hidden">
      <div
        className="absolute top-0 right-0 h-125 w-125 pointer-events-none opacity-[0.08]"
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
            Photo <span className="gradient-text">Content Gallery</span>
          </h2>
          <p className="text-[#B3B3B3] text-lg max-w-xl mx-auto">
            A curated showcase of brand shoots, product photography, lifestyle frames, and campaign-ready visuals.
          </p>
        </motion.div>

        <div className="flex items-center justify-center gap-2 mb-10 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeTab === tab
                  ? 'bg-linear-to-r from-[#FF6A3D] to-[#FFB38A] text-white shadow-[0_0_20px_rgba(255,106,61,0.35)]'
                  : 'bg-[#1a1a1a] border border-[#222222] text-[#B3B3B3] hover:border-[#FF6A3D]/30 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence>
            {filtered.map((item, index) => (
              <motion.div
                key={`${item.title}-${index}`}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35 }}
                onClick={() => setSelectedItem(item)}
                className="group relative aspect-4/3 cursor-pointer overflow-hidden rounded-[28px] border border-white/8 bg-[#131313]"
              >
                <Image
                  src={item.image}
                  alt={`${item.title} for ${item.client}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 opacity-75"
                  style={{
                    background: `linear-gradient(180deg, ${item.accent}22 0%, rgba(0,0,0,0.06) 35%, rgba(0,0,0,0.88) 100%)`,
                  }}
                />
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: 'radial-gradient(circle at 80% 20%, rgba(255,255,255,0.15) 0%, transparent 50%)',
                  }}
                />
                <div className="absolute inset-0 opacity-10"
                  style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")" }}
                />

                <div className="absolute left-4 top-4 flex items-center gap-2">
                  <span className="rounded-full border border-white/15 bg-black/35 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                    {item.type}
                  </span>
                  <span className="rounded-full border border-white/12 bg-white/8 px-3 py-1 text-[10px] font-medium text-white/90 backdrop-blur-md">
                    {item.format}
                  </span>
                </div>

                <div className="absolute inset-0 flex items-center justify-center bg-black/55 opacity-0 transition-all duration-300 group-hover:opacity-100">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-white/20 backdrop-blur-sm transition-transform duration-200 hover:scale-110">
                    <ArrowUpRight className="h-6 w-6 text-white" />
                  </div>
                </div>

                <div className="bg-linear-to-t absolute bottom-0 left-0 right-0 from-black/85 via-black/45 to-transparent p-5">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-bold text-white sm:text-base">{item.title}</div>
                      <div className="mt-1 text-xs text-white/60">{item.client}</div>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/8 text-white/80 backdrop-blur-sm">
                      <Eye className="h-4 w-4" />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-black/30 px-2.5 py-1 text-[10px] font-medium text-white/85 backdrop-blur-sm"
                      >
                        <Tag className="h-3 w-3" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <AnimatePresence>
          {selectedItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 overflow-y-auto bg-black/88 p-4 backdrop-blur-md"
              onClick={() => setSelectedItem(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 16 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="relative my-4 mx-auto flex w-full max-w-5xl flex-col overflow-hidden rounded-[28px] border border-white/10 bg-[#111111]"
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white transition-colors duration-200 hover:bg-black/60"
                  aria-label="Close image preview"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="relative h-[52vh] min-h-65 w-full bg-black sm:h-[60vh] sm:min-h-80">
                  <Image
                    src={selectedItem.image}
                    alt={`${selectedItem.title} for ${selectedItem.client}`}
                    fill
                    sizes="100vw"
                    className="object-contain"
                    priority
                  />
                </div>

                <div className="border-t border-white/8 p-5 sm:p-6">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-lg font-black text-white sm:text-xl">{selectedItem.title}</h3>
                      <p className="mt-1 text-sm text-white/60">{selectedItem.client}</p>
                    </div>
                    <div className="rounded-full border border-white/12 bg-white/6 px-3 py-1.5 text-xs font-medium text-white/85">
                      {selectedItem.type}
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {selectedItem.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-black/30 px-2.5 py-1 text-[10px] font-medium text-white/85"
                      >
                        <Tag className="h-3 w-3" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
