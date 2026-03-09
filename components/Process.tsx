'use client'

import { motion } from 'framer-motion'
import { Search, Clapperboard, Rocket, BarChart3 } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface Step { number: string; Icon: LucideIcon; title: string; description: string; color: string }

const steps: Step[] = [
  {
    number: '01',
    Icon: Search,
    title: 'Strategy & Planning',
    description: 'We deep-dive into your brand, audience, and competitors to craft a content strategy designed for viral growth and measurable results.',
    color: '#FF6A3D',
  },
  {
    number: '02',
    Icon: Clapperboard,
    title: 'Content Creation',
    description: 'Our creative team produces cinematic reels, stunning photos, and compelling copy that stops the scroll and sparks emotion.',
    color: '#FFB38A',
  },
  {
    number: '03',
    Icon: Rocket,
    title: 'Posting & Optimization',
    description: 'We post at peak engagement windows, craft algorithm-optimized captions, and actively engage your community for maximum reach.',
    color: '#FF8A63',
  },
  {
    number: '04',
    Icon: BarChart3,
    title: 'Growth & Analytics',
    description: 'Monthly deep-dive reports track every metric that matters. We continuously refine strategy to keep your growth momentum accelerating.',
    color: '#FFD4BA',
  },
]

export default function Process() {
  return (
    <section id="process" className="section-padding bg-[#0d0d0d] relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] opacity-[0.07] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, #FFB38A, transparent)', filter: 'blur(80px)' }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-bold text-[#FF6A3D] uppercase tracking-[0.2em]">How It Works</span>
          <h2 className="text-4xl sm:text-5xl font-black mt-4 mb-5">
            Our <span className="gradient-text">4-Step Process</span>
          </h2>
          <p className="text-[#B3B3B3] text-lg max-w-xl mx-auto">
            A proven workflow that transforms brands into social media powerhouses.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connector line — large screens */}
          <div className="absolute top-[52px] left-[14%] right-[14%] h-px hidden lg:block"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(255,106,61,0.3) 20%, rgba(255,106,61,0.3) 80%, transparent)' }}
          />

          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center text-center"
            >
              {/* Icon bubble */}
              <div className="relative mb-6">
                <div
                  className="w-[104px] h-[104px] rounded-3xl flex items-center justify-center"
                  style={{
                    background: `${step.color}12`,
                    border: `2px solid ${step.color}35`,
                    boxShadow: `0 0 40px ${step.color}18`,
                  }}
                >
                  <step.Icon className="w-8 h-8" style={{ color: step.color }} />
                </div>
                {/* Step number badge */}
                <div
                  className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[#1a1a1a] border flex items-center justify-center"
                  style={{ borderColor: `${step.color}40` }}
                >
                  <span className="text-xs font-black" style={{ color: step.color }}>{step.number}</span>
                </div>
              </div>

              <h3 className="text-base font-bold text-white mb-3">{step.title}</h3>
              <p className="text-sm text-[#B3B3B3] leading-relaxed max-w-[220px]">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
