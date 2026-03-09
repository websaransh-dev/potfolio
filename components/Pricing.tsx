'use client'

import { motion } from 'framer-motion'
import { Check, Zap } from 'lucide-react'
import Link from 'next/link'

const plans = [
  {
    name: 'Starter',
    price: '$997',
    period: '/month',
    description: 'Perfect for new brands ready to establish their social presence.',
    borderColor: '#282828',
    popular: false,
    features: [
      '4 Instagram Reels / month',
      '8 Static Feed Posts / month',
      '1 Platform fully managed',
      'Monthly Content Calendar',
      '1 Strategy Call / month',
      'Caption & Hashtag Research',
      'Basic Monthly Analytics Report',
    ],
  },
  {
    name: 'Growth',
    price: '$2,497',
    period: '/month',
    description: 'For brands serious about accelerating growth and expanding reach.',
    borderColor: '#FF6A3D',
    popular: true,
    features: [
      '8 Instagram Reels / month',
      '1 Professional Photo Shoot',
      '2 Platforms fully managed',
      'Full Content Calendar',
      '2 Strategy Calls / month',
      'Influencer Outreach (5/month)',
      'Advanced Analytics & Reporting',
      'Stories & Highlights Creation',
      '2 Ad Creatives / month',
    ],
  },
  {
    name: 'Premium',
    price: '$4,997',
    period: '/month',
    description: 'Full-service domination for brands ready to become category leaders.',
    borderColor: '#FFB38A',
    popular: false,
    features: [
      '16 Instagram Reels / month',
      '2 Professional Photo Shoots',
      '4 Platforms fully managed',
      'Full Content Calendar + Planning',
      'Weekly Strategy Calls',
      'Influencer Campaigns (15+/month)',
      'Full Analytics Dashboard Access',
      'UGC & Creator Coordination',
      '6 Ad Creatives / month',
      'Priority Slack Support',
    ],
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="section-padding bg-[#111111] relative overflow-hidden">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] opacity-[0.08] pointer-events-none"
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
            Transparent{' '}
            <span className="gradient-text">Pricing Plans</span>
          </h2>
          <p className="text-[#B3B3B3] text-lg max-w-xl mx-auto">
            No hidden fees. Every plan includes a dedicated creative team committed to your growth.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className={`relative rounded-2xl overflow-hidden ${plan.popular ? 'lg:-mt-4' : ''}`}
              style={{
                boxShadow: plan.popular ? `0 0 80px ${plan.borderColor}20` : 'none',
              }}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="py-2.5 text-center text-xs font-black text-white uppercase tracking-[0.15em] bg-gradient-to-r from-[#FF6A3D] to-[#FFB38A]">
                  ⚡ Most Popular
                </div>
              )}

              <div
                className={`p-7 ${plan.popular ? '' : ''} border bg-[#1a1a1a] flex flex-col`}
                style={{ borderColor: `${plan.borderColor}50` }}
              >
                {/* Plan header */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Zap className="w-4 h-4 text-[#FF6A3D]" />
                    <span className="text-xs font-bold text-[#B3B3B3] uppercase tracking-[0.15em]">
                      {plan.name}
                    </span>
                  </div>
                  <div className="flex items-end gap-1.5">
                    <span className="text-4xl font-black text-white">{plan.price}</span>
                    <span className="text-[#555555] text-sm mb-1">{plan.period}</span>
                  </div>
                  <p className="text-sm text-[#B3B3B3] mt-2 leading-relaxed">{plan.description}</p>
                </div>

                <div className="h-px bg-[#222222] mb-6" />

                {/* Features */}
                <ul className="space-y-3 flex-1 mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-[#e5e5e5]">
                      <div
                        className={`flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center mt-0.5 ${
                          plan.popular
                            ? 'bg-gradient-to-br from-[#FF6A3D] to-[#FFB38A]'
                            : 'bg-[#222222] border border-[#333333]'
                        }`}
                      >
                        <Check className="w-2.5 h-2.5 text-white" />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href="#contact"
                  className={`block py-3.5 text-center rounded-xl font-bold text-sm transition-all duration-300 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-[#FF6A3D] to-[#FFB38A] text-white hover:shadow-[0_0_40px_rgba(255,106,61,0.45)] hover:scale-[1.03]'
                      : 'border border-[#282828] text-[#B3B3B3] hover:border-[#FF6A3D]/40 hover:text-white hover:bg-[#FF6A3D]/5'
                  }`}
                >
                  Get Started
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm text-[#555555] mt-10"
        >
          All plans include a 30-day satisfaction guarantee. Not satisfied? We&apos;ll make it right.
        </motion.p>
      </div>
    </section>
  )
}
