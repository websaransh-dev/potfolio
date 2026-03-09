'use client'

import { motion } from 'framer-motion'
import { FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa'

const team = [
  {
    name: 'Alex Rivera',
    role: 'Creative Director',
    bio: '10+ years in brand storytelling. Previously led creative at top NYC agencies, now scaling brands to social stardom.',
    gradient: 'from-[#FF6A3D] to-[#FFB38A]',
    initials: 'AR',
  },
  {
    name: 'Sarah Chen',
    role: 'Head of Video Production',
    bio: 'Cinematic reel director with 50M+ combined views. Her reels don\'t just go viral — they build empires.',
    gradient: 'from-[#e1306c] to-[#FF6A3D]',
    initials: 'SC',
  },
  {
    name: 'Marcus Johnson',
    role: 'Social Media Strategist',
    bio: 'Growth hacker who has scaled 100+ brands from zero to hero. Master of algorithms and audience psychology.',
    gradient: 'from-[#FF8A63] to-[#FFB38A]',
    initials: 'MJ',
  },
  {
    name: 'Priya Sharma',
    role: 'Influencer Relations',
    bio: 'Manages a network of 5,000+ creators. Expert in authentic partnership campaigns that drive real conversions.',
    gradient: 'from-[#f59e0b] to-[#ef4444]',
    initials: 'PS',
  },
]

export default function Team() {
  return (
    <section id="team" className="section-padding bg-[#111111] relative overflow-hidden">
      <div
        className="absolute top-0 right-0 w-[400px] h-[400px] opacity-[0.06] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #FF6A3D, transparent)', filter: 'blur(80px)' }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-bold text-[#FF6A3D] uppercase tracking-[0.2em]">The Team</span>
          <h2 className="text-4xl sm:text-5xl font-black mt-4 mb-5">
            Creative Minds Behind{' '}
            <span className="gradient-text">Your Growth</span>
          </h2>
          <p className="text-[#B3B3B3] text-lg max-w-xl mx-auto">
            Passionate creators, strategists, and storytellers obsessed with brand growth.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="group p-6 rounded-2xl border border-[#222222] bg-[#1a1a1a] text-center card-hover"
            >
              {/* Avatar */}
              <div className="relative mx-auto mb-5 w-20 h-20">
                <div
                  className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${member.gradient} flex items-center justify-center text-2xl font-black text-white shadow-lg`}
                >
                  {member.initials}
                </div>
                {/* Online dot */}
                <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-green-500 border-2 border-[#1a1a1a]" />
              </div>

              <h3 className="text-base font-bold text-white">{member.name}</h3>
              <div
                className={`text-sm font-semibold bg-gradient-to-r ${member.gradient} bg-clip-text text-transparent mt-1 mb-3`}
              >
                {member.role}
              </div>
              <p className="text-xs text-[#B3B3B3] leading-relaxed mb-5">{member.bio}</p>

              {/* Social links */}
              <div className="flex items-center justify-center gap-2">
                {[
                  { Icon: FaInstagram, hoverColor: '#e1306c' },
                  { Icon: FaLinkedin,  hoverColor: '#0077b5' },
                  { Icon: FaTwitter,   hoverColor: '#1da1f2' },
                ].map(({ Icon, hoverColor }, j) => (
                  <a
                    key={j}
                    href="#"
                    className="w-8 h-8 rounded-lg bg-[#111111] border border-[#222222] flex items-center justify-center text-[#B3B3B3] transition-all duration-300"
                    onMouseEnter={e => {
                      const el = e.currentTarget as HTMLAnchorElement
                      el.style.color = hoverColor
                      el.style.borderColor = `${hoverColor}40`
                    }}
                    onMouseLeave={e => {
                      const el = e.currentTarget as HTMLAnchorElement
                      el.style.color = '#B3B3B3'
                      el.style.borderColor = '#222222'
                    }}
                    aria-label="social link"
                  >
                    <Icon size={13} />
                  </a>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
