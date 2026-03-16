'use client'

import { motion } from 'framer-motion'
import { Instagram, MessageCircle, Tag } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import Link from 'next/link'

const actions = [
  {
    Icon: Instagram,
    label: 'Instagram',
    description: '@pixelperfection_157',
    href: 'https://www.instagram.com/pixelperfection_157?igsh=MWNxOWI2cXgwN244aw==',
    color: '#e1306c',
    bg: 'rgba(225,48,108,0.08)',
    border: 'rgba(225,48,108,0.2)',
    external: true,
  },
  {
    Icon: FaWhatsapp,
    label: 'WhatsApp',
    description: '+91 91197 84415',
    href: 'https://wa.me/919119784415',
    color: '#25D366',
    bg: 'rgba(37,211,102,0.08)',
    border: 'rgba(37,211,102,0.2)',
    external: true,
  },
  {
    Icon: MessageCircle,
    label: 'Quick Message',
    description: 'DM on Instagram or message us on WhatsApp',
    href: 'https://www.instagram.com/pixelperfection_157?igsh=MWNxOWI2cXgwN244aw==',
    color: '#FFB38A',
    bg: 'rgba(255,179,138,0.08)',
    border: 'rgba(255,179,138,0.2)',
    external: true,
  },
  {
    Icon: Tag,
    label: 'Pricing',
    description: 'View our transparent plans & packages',
    href: '#pricing',
    color: '#FF8A63',
    bg: 'rgba(255,138,99,0.08)',
    border: 'rgba(255,138,99,0.2)',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-[#0d0d0d] relative overflow-hidden">
      <div
        className="absolute top-0 left-0 h-112.5 w-112.5 opacity-[0.07] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #FF6A3D, transparent)', filter: 'blur(100px)' }}
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="text-xs font-bold text-[#FF6A3D] uppercase tracking-[0.2em]">Contact Us</span>
          <h2 className="text-4xl sm:text-5xl font-black mt-4 mb-5">
            {"Let's Build Something "}
            <span className="gradient-text">Amazing</span>
          </h2>
          <p className="text-[#B3B3B3] text-lg max-w-xl mx-auto">
            Ready to grow? Reach out through any of the channels below and we&apos;ll respond within 24 hours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {actions.map((action, i) => {
            const Wrapper = action.external ? 'a' : Link
            const extraProps = action.external
              ? { target: '_blank', rel: 'noopener noreferrer' }
              : {}

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <Wrapper
                  href={action.href}
                  {...extraProps}
                  className="group flex items-center gap-5 p-6 rounded-2xl bg-[#1a1a1a] border border-[#222222] transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
                  style={{
                    ['--hover-border' as string]: action.border,
                  }}
                >
                  <div
                    className="h-14 w-14 shrink-0 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                    style={{ background: action.bg, border: `1.5px solid ${action.border}` }}
                  >
                    <action.Icon size={24} color={action.color} />
                  </div>
                  <div>
                    <div className="text-base font-bold text-white group-hover:text-[#FFB38A] transition-colors duration-200">
                      {action.label}
                    </div>
                    <div className="text-sm text-[#B3B3B3] mt-0.5">{action.description}</div>
                  </div>
                  <div
                    className="ml-auto text-xl font-light opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    style={{ color: action.color }}
                  >
                    →
                  </div>
                </Wrapper>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
