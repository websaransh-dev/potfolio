'use client'

import { motion } from 'framer-motion'
import { TrendingUp, Users, Eye, Heart } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface Metric { icon: LucideIcon; value: string; label: string }
interface CaseStudy {
  industry: string; client: string; headline: string; period: string
  gradient: string; metrics: Metric[]; description: string
}

const caseStudies: CaseStudy[] = [
  {
    industry: 'Restaurant Brand',
    client: 'Metro Grill',
    headline: '10K → 120K Followers',
    period: '6 months',
    gradient: 'from-[#f59e0b] to-[#ef4444]',
    description: 'Transformed this local restaurant into a regional food icon through strategic reels, mouth-watering food photography, and targeted influencer collaborations.',
    metrics: [
      { icon: Users,      value: '1,100%', label: 'Follower Growth' },
      { icon: Eye,        value: '8.2M',   label: 'Monthly Reach' },
      { icon: TrendingUp, value: '340%',   label: 'Engagement Rate' },
      { icon: Heart,      value: '520K',   label: 'Total Likes' },
    ],
  },
  {
    industry: 'Fashion Brand',
    client: 'Rise Apparel',
    headline: '5K → 85K Followers',
    period: '4 months',
    gradient: 'from-[#FF6A3D] to-[#FFB38A]',
    description: 'Elevated this fashion startup with cinematic product reels, editorial photoshoots, and a laser-focused content strategy that resonated with Gen Z.',
    metrics: [
      { icon: Users,      value: '1,600%', label: 'Follower Growth' },
      { icon: Eye,        value: '12M',    label: 'Monthly Reach' },
      { icon: TrendingUp, value: '420%',   label: 'Engagement Rate' },
      { icon: Heart,      value: '890K',   label: 'Total Likes' },
    ],
  },
  {
    industry: 'Beauty Brand',
    client: 'Luna Beauty',
    headline: '20K → 200K Followers',
    period: '8 months',
    gradient: 'from-[#e1306c] to-[#FF6A3D]',
    description: 'Turned a local beauty brand into a national sensation with viral tutorial reels, influencer ambassador campaigns, and stunning product photography.',
    metrics: [
      { icon: Users,      value: '900%',  label: 'Follower Growth' },
      { icon: Eye,        value: '18M',   label: 'Monthly Reach' },
      { icon: TrendingUp, value: '280%',  label: 'Engagement Rate' },
      { icon: Heart,      value: '1.4M',  label: 'Total Likes' },
    ],
  },
]

export default function CaseStudies() {
  return (
    <section id="case-studies" className="section-padding bg-[#111111] relative overflow-hidden">
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] opacity-[0.07] pointer-events-none"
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
          <span className="text-xs font-bold text-[#FF6A3D] uppercase tracking-[0.2em]">Case Studies</span>
          <h2 className="text-4xl sm:text-5xl font-black mt-4 mb-5">
            Real Brands, <span className="gradient-text">Real Results</span>
          </h2>
          <p className="text-[#B3B3B3] text-lg max-w-xl mx-auto">
            Numbers don&apos;t lie. Here&apos;s what we&apos;ve achieved for brands just like yours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {caseStudies.map((study, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-2xl border border-[#222222] bg-[#1a1a1a] overflow-hidden card-hover"
            >
              {/* Top accent bar */}
              <div className={`h-1.5 w-full bg-gradient-to-r ${study.gradient}`} />

              <div className="p-7">
                <span className="text-xs font-bold text-[#555555] uppercase tracking-[0.15em]">
                  {study.industry}
                </span>

                <div className="mt-3 text-xl font-black text-white">{study.client}</div>
                <div
                  className={`text-3xl font-black bg-gradient-to-r ${study.gradient} bg-clip-text text-transparent mt-1 mb-1`}
                >
                  {study.headline}
                </div>
                <div className="text-xs text-[#555555] mb-5 font-medium">in {study.period}</div>

                <p className="text-sm text-[#B3B3B3] leading-relaxed mb-6">{study.description}</p>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-3">
                  {study.metrics.map(({ icon: Icon, value, label }, j) => (
                    <div key={j} className="p-3 rounded-xl bg-[#111111] border border-[#222222]">
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <Icon className="w-3 h-3 text-[#FF6A3D] flex-shrink-0" />
                        <span className="text-[10px] text-[#555555] font-medium uppercase tracking-wide">{label}</span>
                      </div>
                      <div className={`text-xl font-black bg-gradient-to-r ${study.gradient} bg-clip-text text-transparent`}>
                        {value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
