'use client'

import { motion } from 'framer-motion'
import { BarChart3, Camera, Check, FileText, Layers3, Sparkles, Zap } from 'lucide-react'
import Link from 'next/link'

const plans = [
  {
    name: 'Starter Package',
    label: 'Small Business Entry',
    price: '₹7,500',
    period: '/month',
    description: 'Perfect for small businesses and beginners building a consistent social presence.',
    borderColor: '#282828',
    popular: false,
    stats: [
      { label: 'Shoots', value: '1 basic' },
      { label: 'Posters', value: '4' },
      { label: 'Carousels', value: '2' },
      { label: 'Reels', value: '4' },
    ],
    highlights: [
      'SEO team support',
      'Caption and hashtag research',
      'Page handling and monitoring',
      'Basic monthly report',
    ],
  },
  {
    name: 'Silver Package',
    label: 'Growing Brand Support',
    price: '₹15,000',
    period: '/month',
    description: 'For growing brands that need more content output and steady platform management.',
    borderColor: '#FF6A3D',
    popular: false,
    stats: [
      { label: 'Shoots', value: '2' },
      { label: 'Posters', value: '6' },
      { label: 'Carousels', value: '3' },
      { label: 'Reels', value: '6' },
    ],
    highlights: [
      'SEO team work',
      'Advanced hashtag strategy',
      'Regular handling and monitoring',
      'Monthly performance report',
    ],
  },
  {
    name: 'Gold Package',
    label: 'Serious Growth Plan',
    price: '₹25,000',
    period: '/month',
    description: 'For serious brand growth with stronger execution, strategy, and day-to-day management.',
    borderColor: '#FFB38A',
    popular: true,
    stats: [
      { label: 'Shoots', value: '3' },
      { label: 'Posters', value: '8' },
      { label: 'Carousels', value: '4' },
      { label: 'Reels', value: '8' },
    ],
    highlights: [
      'Dedicated SEO team work',
      'Trend-based reel strategy',
      'Professional caption writing',
      'Daily handling and detailed analytics',
    ],
  },
  {
    name: 'Platinum Package',
    label: 'Strong Market Presence',
    price: '₹40,000',
    period: '/month',
    description: 'For brands pushing for strong market presence with higher-volume content and reporting.',
    borderColor: '#D98A5B',
    popular: false,
    stats: [
      { label: 'Shoots', value: '4 to 5' },
      { label: 'Posters', value: '12' },
      { label: 'Carousels', value: '6' },
      { label: 'Reels', value: '12' },
    ],
    highlights: [
      'Full SEO optimization team',
      'Viral content strategy',
      'Competitor analysis',
      'Weekly and monthly reports',
    ],
  },
  {
    name: 'Elite Package',
    label: 'Maximum Growth Coverage',
    price: '₹50,000',
    period: '/month',
    description: 'Maximum growth support with the most aggressive content production and account management.',
    borderColor: '#FFD2B5',
    popular: false,
    stats: [
      { label: 'Shoots', value: 'Weekly' },
      { label: 'Posters', value: '16+' },
      { label: 'Carousels', value: '8+' },
      { label: 'Reels', value: '16+' },
    ],
    highlights: [
      'Dedicated SEO team with full optimization',
      'Advanced trend research and viral strategy',
      'Competitor and market analysis',
      'Detailed weekly and monthly reports',
    ],
  },
]

const includedInEveryPackage = [
  'Professional shoots',
  'SEO team work',
  'Posters designing',
  'Carousel posts',
  'Reels editing and posting',
  'Caption writing and hashtag research',
  'Account handling and monitoring',
]

export default function Pricing() {
  return (
    <section id="pricing" className="section-padding bg-[#111111] relative overflow-hidden">
      <div
        className="absolute top-0 left-1/2 h-87.5 w-175 -translate-x-1/2 pointer-events-none opacity-[0.08]"
        style={{ background: 'radial-gradient(ellipse, #FF6A3D, transparent)', filter: 'blur(90px)' }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-bold text-[#FF6A3D] uppercase tracking-[0.2em]">Pricing</span>
          <h2 className="text-4xl sm:text-5xl font-black mt-4 mb-5">
            Social Media{' '}
            <span className="gradient-text">Management Packages</span>
          </h2>
          <p className="text-[#B3B3B3] text-lg max-w-2xl mx-auto leading-relaxed">
            Clear monthly plans built around actual deliverables, content volume, and account support. Compare what you get in each tier without digging through congested cards.
          </p>
        </motion.div>

        <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl border border-[#252525] bg-[#161616] p-5">
            <div className="mb-3 flex items-center gap-2 text-[#FFB38A]">
              <Camera className="h-4 w-4" />
              <span className="text-xs font-bold uppercase tracking-[0.18em]">Content Volume</span>
            </div>
            <p className="text-sm leading-relaxed text-[#CFCFCF]">
              Packages scale from light monthly support to weekly shoot coverage with high-volume content output.
            </p>
          </div>
          <div className="rounded-2xl border border-[#252525] bg-[#161616] p-5">
            <div className="mb-3 flex items-center gap-2 text-[#FFB38A]">
              <Layers3 className="h-4 w-4" />
              <span className="text-xs font-bold uppercase tracking-[0.18em]">Creative Mix</span>
            </div>
            <p className="text-sm leading-relaxed text-[#CFCFCF]">
              Every plan combines shoots, posters, carousel posts, short-form reels, captions, and account handling.
            </p>
          </div>
          <div className="rounded-2xl border border-[#252525] bg-[#161616] p-5">
            <div className="mb-3 flex items-center gap-2 text-[#FFB38A]">
              <Sparkles className="h-4 w-4" />
              <span className="text-xs font-bold uppercase tracking-[0.18em]">Strategy Depth</span>
            </div>
            <p className="text-sm leading-relaxed text-[#CFCFCF]">
              Higher tiers add stronger SEO support, trend research, competitor analysis, and more advanced reporting.
            </p>
          </div>
          <div className="rounded-2xl border border-[#252525] bg-[#161616] p-5">
            <div className="mb-3 flex items-center gap-2 text-[#FFB38A]">
              <BarChart3 className="h-4 w-4" />
              <span className="text-xs font-bold uppercase tracking-[0.18em]">Reporting</span>
            </div>
            <p className="text-sm leading-relaxed text-[#CFCFCF]">
              Reporting evolves from a basic monthly snapshot to detailed weekly and monthly insight tracking.
            </p>
          </div>
        </div>

        <div className="space-y-5">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden rounded-[28px] border bg-[#171717]"
              style={{
                borderColor: `${plan.borderColor}45`,
                boxShadow: plan.popular ? `0 0 80px ${plan.borderColor}18` : 'none',
              }}
            >
              <div
                className="absolute inset-y-0 left-0 w-1"
                style={{ background: `linear-gradient(180deg, ${plan.borderColor}, transparent)` }}
              />

              {plan.popular && (
                <div className="bg-linear-to-r from-[#FF6A3D] to-[#FFB38A] py-2.5 text-center text-xs font-black text-white uppercase tracking-[0.15em]">
                  Most Popular
                </div>
              )}

              <div className="grid grid-cols-1 gap-6 p-6 sm:p-7 xl:grid-cols-[1.2fr_1fr_1fr] xl:items-start">
                <div>
                  <div className="mb-4 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#2B2B2B] bg-[#101010] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#FFB38A]">
                      <Zap className="h-3.5 w-3.5" />
                      {plan.label}
                    </span>
                    <span className="rounded-full border border-[#2B2B2B] bg-[#101010] px-3 py-1.5 text-[11px] font-medium text-[#BDBDBD]">
                      {plan.name}
                    </span>
                  </div>

                  <div className="mb-3 flex items-end gap-2">
                    <span className="text-4xl font-black text-white sm:text-5xl">{plan.price}</span>
                    <span className="mb-1 text-sm text-[#666666]">{plan.period}</span>
                  </div>
                  <p className="max-w-md text-sm leading-relaxed text-[#C3C3C3] sm:text-base">{plan.description}</p>

                  <Link
                    href="#contact"
                    className={`mt-6 inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-bold transition-all duration-300 ${
                      plan.popular
                        ? 'bg-linear-to-r from-[#FF6A3D] to-[#FFB38A] text-white hover:shadow-[0_0_40px_rgba(255,106,61,0.35)]'
                        : 'border border-[#2C2C2C] text-white hover:border-[#FF6A3D]/40 hover:bg-[#FF6A3D]/6'
                    }`}
                  >
                    Enquire This Plan
                  </Link>
                </div>

                <div className="rounded-2xl border border-[#242424] bg-[#121212] p-5">
                  <div className="mb-4 flex items-center gap-2 text-[#FFB38A]">
                    <Layers3 className="h-4 w-4" />
                    <span className="text-xs font-bold uppercase tracking-[0.18em]">Monthly Deliverables</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {plan.stats.map((stat, statIndex) => (
                      <div key={statIndex} className="rounded-xl border border-[#202020] bg-[#171717] p-3">
                        <div className="text-xl font-black text-white">{stat.value}</div>
                        <div className="mt-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[#7B7B7B]">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-[#242424] bg-[#121212] p-5">
                  <div className="mb-4 flex items-center gap-2 text-[#FFB38A]">
                    <FileText className="h-4 w-4" />
                    <span className="text-xs font-bold uppercase tracking-[0.18em]">What Stands Out</span>
                  </div>

                  <ul className="space-y-3">
                    {plan.highlights.map((feature, j) => (
                      <li key={j} className="flex items-start gap-3 text-sm leading-relaxed text-[#E5E5E5]">
                        <div
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                            plan.popular
                              ? 'bg-linear-to-br from-[#FF6A3D] to-[#FFB38A]'
                              : 'border border-[#333333] bg-[#1D1D1D]'
                          }`}
                        >
                          <Check className="h-2.5 w-2.5 text-white" />
                        </div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 rounded-2xl border border-[#2A2A2A] bg-[#171717] p-6 sm:p-8"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-bold text-[#FF6A3D] uppercase tracking-[0.18em]">
                Included In Every Package
              </span>
              <p className="text-[#B3B3B3] text-sm sm:text-base mt-2 max-w-2xl">
                Every plan includes the core social media management essentials your brand needs to stay active, polished, and consistent.
              </p>
            </div>
            <Link
              href="#contact"
              className="inline-flex items-center justify-center rounded-xl border border-[#FF6A3D]/30 px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-[#FF6A3D]/10"
            >
              Request Proposal
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
            {includedInEveryPackage.map((item, index) => (
              <div
                key={index}
                className="rounded-xl border border-[#242424] bg-[#121212] px-4 py-3 text-sm text-[#EAEAEA]"
              >
                <span className="text-[#FF6A3D] mr-2">•</span>
                {item}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
