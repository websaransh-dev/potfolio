'use client'

import { motion } from 'framer-motion'
import { ArrowRight, TrendingUp } from 'lucide-react'
import Link from 'next/link'

export default function CTA() {
  return (
    <section className="relative py-28 overflow-hidden">
      {/* Layered background */}
      <div className="absolute inset-0 bg-[#111111]" />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, #2a1505 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: 'radial-gradient(circle at 20% 50%, rgba(255,106,61,0.2) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,179,138,0.15) 0%, transparent 50%)',
        }}
      />
      <div className="absolute inset-0 grid-pattern opacity-15" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.93 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FF6A3D]/15 border border-[#FF6A3D]/30 text-sm text-[#FFB38A] font-semibold mb-8">
            <TrendingUp className="w-4 h-4" />
            Your brand growth starts today
          </div>

          <h2 className="text-5xl sm:text-6xl lg:text-[4.5rem] font-black text-white mb-6 leading-[1.05]">
            Ready To{' '}
            <span className="gradient-text">Grow Your Brand</span>
            <br />
            On Social Media?
          </h2>

          <p className="text-xl text-[#B3B3B3] mb-10 max-w-2xl mx-auto leading-relaxed">
            Build a stronger social presence with Pixel perfection through strategy, content creation, campaign support, and consistent account management.
          </p>

          <Link
            href="#contact"
            className="group inline-flex items-center gap-3 rounded-2xl bg-linear-to-r from-[#FF6A3D] to-[#FFB38A] px-10 py-5 text-lg font-black text-white shadow-[0_0_60px_rgba(255,106,61,0.35)] hover:shadow-[0_0_100px_rgba(255,106,61,0.55)] transition-all duration-300 hover:scale-105"
          >
            Get Your Free Strategy Call
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
          </Link>

          <p className="text-sm text-[#555555] mt-6">
            Free 30-minute strategy call &nbsp;·&nbsp; No commitment required &nbsp;·&nbsp; Response within 24 hours
          </p>
        </motion.div>
      </div>
    </section>
  )
}
