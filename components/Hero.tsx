'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Play } from 'lucide-react'
import {
  FaInstagram, FaTiktok, FaYoutube, FaTwitter, FaFacebook,
} from 'react-icons/fa'

const floatingIcons = [
  { Icon: FaInstagram, color: '#e1306c', delayClass: 'animate-float',    x: '8%',  y: '22%', size: 26 },
  { Icon: FaTiktok,   color: '#69c9d0', delayClass: 'animate-float-d1', x: '87%', y: '18%', size: 28 },
  { Icon: FaYoutube,  color: '#ff0000', delayClass: 'animate-float-d2', x: '82%', y: '68%', size: 28 },
  { Icon: FaTwitter,  color: '#1da1f2', delayClass: 'animate-float-d3', x: '12%', y: '72%', size: 24 },
  { Icon: FaFacebook, color: '#1877f2', delayClass: 'animate-float-d4', x: '4%',  y: '48%', size: 22 },
  { Icon: FaInstagram,color: '#FFB38A', delayClass: 'animate-float-d5', x: '93%', y: '44%', size: 20 },
]

const stats = [
  { value: '6', label: 'Active Clients' },
  { value: '20+', label: 'Clients Worked With' },
  { value: '100+', label: 'Campaigns Delivered' },
  { value: '24/7', label: 'Support & Monitoring' },
]

const containerVariants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const itemVariants = {
  hidden:  { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: 'easeOut' as const } },
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#111111]">
      {/* Animated background blobs */}
      <div
        className="absolute top-[-240px] left-[-240px] w-[700px] h-[700px] rounded-full animate-blob opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #FF6A3D 0%, #FFB38A 40%, transparent 70%)', filter: 'blur(90px)' }}
      />
      <div
        className="absolute bottom-[-200px] right-[-200px] w-[600px] h-[600px] rounded-full animate-blob-delay opacity-15 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #FFB38A 0%, #FF6A3D 40%, transparent 70%)', filter: 'blur(90px)' }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #FF6A3D,transparent 60%)', filter: 'blur(120px)' }}
      />

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none" />

      {/* Floating social icons — desktop only */}
      {floatingIcons.map(({ Icon, color, delayClass, x, y, size }, i) => (
        <motion.div
          key={i}
          className={`absolute hidden lg:flex items-center justify-center w-14 h-14 rounded-2xl ${delayClass}`}
          style={{
            left: x, top: y,
            background: `${color}12`,
            border: `1px solid ${color}30`,
            backdropFilter: 'blur(10px)',
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 + i * 0.12 }}
        >
          <Icon size={size} color={color} />
        </motion.div>
      ))}

      {/* Main content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-24 pb-16"
      >
        {/* Live badge */}
        <motion.div variants={itemVariants} className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#FF6A3D]/10 border border-[#FF6A3D]/30 text-sm font-medium text-[#FFB38A] mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6A3D] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF6A3D]" />
          </span>
          🔥 6 Active Clients • Worked With 20+ Brands
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-black leading-[1.04] tracking-tight mb-6"
        >
          Turning Brands Into{' '}
          <br className="hidden sm:block" />
          <span className="gradient-text">Social Media</span>
          <br />
          <span className="text-white">Icons</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={itemVariants}
          className="text-lg sm:text-xl text-[#8b8ba0] max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          We create viral reels, stunning photoshoots, and social strategies that grow your brand
          and turn followers into loyal, paying customers.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          <Link
            href="#contact"
            className="group flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#FF6A3D] to-[#FFB38A] text-base font-bold text-white shadow-[0_0_40px_rgba(255,106,61,0.3)] hover:shadow-[0_0_60px_rgba(255,106,61,0.5)] transition-all duration-300 hover:scale-105"
          >
            Book a Free Strategy Call
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="#portfolio"
            className="group flex items-center justify-center gap-2 px-8 py-4 rounded-2xl border border-[#282828] bg-white/[0.04] text-base font-semibold text-white hover:border-[#FF6A3D]/50 hover:bg-[#FF6A3D]/5 transition-all duration-300"
          >
            <Play className="w-4 h-4 text-[#FF6A3D]" />
            View Our Work
          </Link>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto"
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="py-4 px-5 rounded-2xl bg-white/[0.04] border border-[#222222] backdrop-blur-sm"
            >
              <div className="text-2xl sm:text-3xl font-black gradient-text">{stat.value}</div>
              <div className="text-xs text-[#B3B3B3] mt-1 font-medium">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#111111] to-transparent pointer-events-none" />

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-[#282828] flex items-start justify-center pt-2">
          <div className="w-1 h-2.5 bg-[#FF6A3D] rounded-full" />
        </div>
      </motion.div>
    </section>
  )
}
