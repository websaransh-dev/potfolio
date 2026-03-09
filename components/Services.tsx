'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Camera, Film, Instagram, Users, Calendar, Megaphone } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface Service {
  Icon: LucideIcon
  title: string
  description: string
  gradient: string
  delay: number
}

const services: Service[] = [
  {
    Icon: Instagram,
    title: 'Social Media Management',
    description: 'Full-service account management across all platforms. Daily posting, community engagement, hashtag strategy, and algorithm-optimized scheduling.',
    gradient: 'from-[#FF6A3D] to-[#FFB38A]',
    delay: 0,
  },
  {
    Icon: Film,
    title: 'Reel & Short Video Production',
    description: 'Cinematic-quality Reels, TikToks, and Shorts designed to stop the scroll. From scripting to final edit — we handle everything.',
    gradient: 'from-[#FF6A3D] to-[#e1306c]',
    delay: 0.08,
  },
  {
    Icon: Camera,
    title: 'Professional Photo Shoots',
    description: 'Studio and on-location shoots that capture your brand identity. Product photography, lifestyle imagery, and editorial campaigns.',
    gradient: 'from-[#FFB38A] to-[#FF6A3D]',
    delay: 0.16,
  },
  {
    Icon: Users,
    title: 'Influencer Marketing',
    description: 'Connect with the right creators for your brand. We manage discovery, outreach, contracts, and full campaign analysis.',
    gradient: 'from-[#f59e0b] to-[#ef4444]',
    delay: 0.24,
  },
  {
    Icon: Calendar,
    title: 'Content Strategy',
    description: 'Data-driven content calendars and growth roadmaps tailored to your brand goals, target audience, and competitive landscape.',
    gradient: 'from-[#10b981] to-[#FF6A3D]',
    delay: 0.32,
  },
  {
    Icon: Megaphone,
    title: 'Ad Creative Production',
    description: 'High-converting ad creatives for Meta, TikTok, and YouTube Ads. Concept to delivery, optimized for CTR and ROAS.',
    gradient: 'from-[#FFB38A] to-[#FF6A3D]',
    delay: 0.4,
  },
]

export default function Services() {
  return (
    <section id="services" className="section-padding bg-[#111111] relative overflow-hidden">
      {/* Radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] opacity-[0.06] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, #FF6A3D, transparent)', filter: 'blur(80px)' }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-bold text-[#FF6A3D] uppercase tracking-[0.2em]">What We Do</span>
          <h2 className="text-4xl sm:text-5xl font-black mt-4 mb-5 leading-tight">
            Services That Drive{' '}
            <span className="gradient-text">Real Results</span>
          </h2>
          <p className="text-[#B3B3B3] text-lg max-w-2xl mx-auto">
            Everything your brand needs to dominate social media — from strategy to viral execution.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map(({ Icon, title, description, gradient, delay }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="group relative p-7 rounded-2xl border border-[#222222] bg-[#1a1a1a] card-hover overflow-hidden"
            >
              {/* Hover bg tint */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: 'linear-gradient(135deg, rgba(255,106,61,0.07) 0%, rgba(255,179,138,0.04) 100%)' }}
              />
              {/* Hover border */}
              <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-[#FF6A3D]/25 transition-colors duration-500 pointer-events-none" />

              {/* Icon */}
              <div className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${gradient} p-[1.5px] mb-5`}>
                <div className="w-full h-full rounded-2xl bg-[#1a1a1a] flex items-center justify-center">
                  <Icon className="w-6 h-6 text-[#FFB38A]" />
                </div>
              </div>

              <h3 className="text-base font-bold text-white mb-3 group-hover:text-[#FFB38A] transition-colors duration-300">
                {title}
              </h3>
              <p className="text-sm text-[#B3B3B3] leading-relaxed">
                {description}
              </p>

              {/* Arrow link */}
              <div className="mt-5 flex items-center gap-1.5 text-xs text-[#FF6A3D] font-semibold opacity-0 group-hover:opacity-100 translate-x-0 group-hover:translate-x-0 transition-all duration-300">
                Learn more <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
