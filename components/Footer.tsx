'use client'

import Link from 'next/link'
import { Zap } from 'lucide-react'
import { FaInstagram, FaTiktok, FaYoutube, FaLinkedin, FaTwitter } from 'react-icons/fa'

const footerLinks = {
  Services: [
    'Social Media Management', 'Reel Production', 'Photo Shoots',
    'Influencer Marketing', 'Content Strategy', 'Ad Creative',
  ],
  Company: ['About Us', 'Our Team', 'Case Studies', 'Blog', 'Careers'],
  Portfolio: ['Reels', 'Photography', 'Campaigns', 'Brand Growth'],
  Contact: ['Book a Call', 'WhatsApp', 'Email Us', 'Pricing'],
}

const socials = [
  { Icon: FaInstagram, href: '#', label: 'Instagram', color: '#e1306c' },
  { Icon: FaTiktok,   href: '#', label: 'TikTok',    color: '#69c9d0' },
  { Icon: FaYoutube,  href: '#', label: 'YouTube',   color: '#ff0000' },
  { Icon: FaTwitter,  href: '#', label: 'Twitter',   color: '#1da1f2' },
  { Icon: FaLinkedin, href: '#', label: 'LinkedIn',  color: '#0077b5' },
]

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-[#222222]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#FF6A3D] to-[#FFB38A] flex items-center justify-center shadow-[0_0_20px_rgba(255,106,61,0.3)]">
                <Zap className="w-4 h-4 text-white" fill="white" />
              </div>
              <span className="text-xl font-black tracking-tight">
                ASCEND<span className="text-[#FF6A3D]">.</span>
              </span>
            </Link>

            <p className="text-sm text-[#B3B3B3] leading-relaxed mb-6 max-w-[220px]">
              Turning brands into social media icons through viral content and creative strategy.
            </p>

            {/* Social icons */}
            <div className="flex gap-2 flex-wrap">
              {socials.map(({ Icon, href, label, color }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-[#1a1a1a] border border-[#222222] flex items-center justify-center text-[#B3B3B3] transition-all duration-300 hover:scale-110"
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLAnchorElement
                    el.style.color = color
                    el.style.borderColor = `${color}35`
                    el.style.background = `${color}10`
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLAnchorElement
                    el.style.color = '#B3B3B3'
                    el.style.borderColor = '#222222'
                    el.style.background = '#1a1a1a'
                  }}
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs font-black text-white uppercase tracking-[0.15em] mb-5">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-sm text-[#B3B3B3] hover:text-[#FFB38A] transition-colors duration-200"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-[#222222] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#555555]">
            © 2025 Pixel perfection. All rights reserved. Built with ❤️ in Los Angeles.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <Link key={item} href="#" className="text-xs text-[#555555] hover:text-[#B3B3B3] transition-colors duration-200">
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
