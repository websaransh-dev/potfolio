'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa'
import { X } from 'lucide-react'
import Image from 'next/image'

interface TeamMember {
  name: string
  role: string
  bio: string
  gradient: string
  avatar: string
  profileUrl?: string
}

const team: TeamMember[] = [
  {
    name: 'Saransh Sharma',
    role: 'Founder & CEO',
    bio: 'Hey I am Saransh Sharma a Founder & CEO of a Social Media Marketing Agency, a Professional Photographer, and a Social Media Strategist dedicated to helping businesses grow their online presence and build strong digital brands. With a passion for creativity and strategy, I specialize in creating impactful content, high-quality visuals, and result-driven social media strategies that help brands stand out in the digital world. From professional photography and content creation to social media management and marketing strategies, my goal is to help businesses connect with their audience and achieve real growth. I believe that every brand has a unique story, and through creative visuals, engaging content, and smart marketing, I help bring that story to life. My focus is not just on posting content, but on building brand identity, increasing engagement, and driving real business results. Whether you are a startup, local business, school, or established brand, I help transform your social media into a powerful marketing tool that attracts customers and builds trust.',
    gradient: 'from-[#FF6A3D] to-[#FFB38A]',
    avatar: '/founder.jpeg',
  },
  {
    name: 'Abhishek Singh',
    role: 'Creative Team Head',
    bio: 'Abhishek Singh is an important part of our creative team. He specializes in photo and video editing and also assists during professional shoots. With his creative editing skills, he transforms raw footage into high-quality and engaging visual content. Along with his technical skills, Abhishek also guides the team during projects and helps coordinate the workflow during shoots, ensuring that every project is completed smoothly and professionally. His dedication, creativity, and teamwork play a key role in delivering the best results for our clients.',
    gradient: 'from-[#e1306c] to-[#FF6A3D]',
    avatar: '/1.jpeg',
  },
  {
    name: 'Abhinav Rajput',
    role: 'Content Writer',
    bio: "Abhinav Rajput is a Content Writer and Social Media Manager who plays a key role in managing our clients' digital presence. He specializes in creating engaging content, writing creative captions, and managing social media accounts to ensure consistent growth and audience engagement. With his strong understanding of social media trends and communication, he helps brands connect effectively with their audience and maintain a professional online presence.",
    gradient: 'from-[#FF8A63] to-[#FFB38A]',
    avatar: '/2.jpeg',
  },
  {
    name: 'Sameer Sharma',
    role: 'Graphic Designer',
    bio: 'Sameer Sharma is the Graphic Designer of our company who plays a key role in creating creative and professional visuals for our clients. He designs social media posts, promotional creatives, banners, and branding materials that help businesses stand out in the digital world. Along with his design skills, Sameer also ensures 24/7 monitoring of our social media activities, making sure that everything runs smoothly and content stays consistent. His creativity, dedication, and attention to detail help maintain a strong and professional online presence for our clients.',
    gradient: 'from-[#f59e0b] to-[#ef4444]',
    avatar: '/3.jpeg',
  },
]

const developerSection: TeamMember[] = [
  {
    name: 'Harsh Mehta ',
    role: 'Developer',
    bio: 'Hi, I am Harsh.\nI build beautiful websites for growth.\nWant to know more? Click and you will be redirected.',
    gradient: 'from-[#FF6A3D] to-[#f59e0b]',
    avatar: '/dev.jpeg',
    profileUrl: 'https://harshbuilds.vercel.app/',
  },
]

const socials = [
  { Icon: FaInstagram, hoverColor: '#e1306c', label: 'Instagram' },
  { Icon: FaLinkedin,  hoverColor: '#0077b5', label: 'LinkedIn'  },
  { Icon: FaTwitter,   hoverColor: '#1da1f2', label: 'Twitter'   },
]

export default function Team() {
  const [selected, setSelected] = useState<TeamMember | null>(null)

  return (
    <>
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
                className="group p-6 rounded-2xl border border-[#222222] bg-[#1a1a1a] text-center card-hover cursor-pointer"
                onClick={() => setSelected(member)}
              >
                {/* Avatar */}
                <div className="relative mx-auto mb-5 w-20 h-20">
                  <div className={`w-20 h-20 rounded-2xl overflow-hidden bg-gradient-to-br ${member.gradient} shadow-lg`}>
                    <Image
                      src={member.avatar}
                      alt={member.name}
                      width={80}
                      height={80}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-green-500 border-2 border-[#1a1a1a]" />
                </div>

                <h3 className="text-base font-bold text-white">{member.name}</h3>
                <div className={`text-sm font-semibold bg-gradient-to-r ${member.gradient} bg-clip-text text-transparent mt-1 mb-3`}>
                  {member.role}
                </div>

                <p className="text-xs text-[#B3B3B3] leading-relaxed mb-3 line-clamp-3">{member.bio}</p>
                <span className="text-xs font-semibold text-[#FF6A3D] group-hover:text-[#FFB38A] transition-colors">
                  Read more &rarr;
                </span>

                {/* Social links */}
                <div className="flex items-center justify-center gap-2 mt-5">
                  {socials.map(({ Icon, hoverColor, label }, j) => (
                    <a
                      key={j}
                      href="#"
                      className="w-8 h-8 rounded-lg bg-[#111111] border border-[#222222] flex items-center justify-center text-[#B3B3B3] transition-all duration-300"
                      onClick={e => e.stopPropagation()}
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
                      aria-label={label}
                    >
                      <Icon size={13} />
                    </a>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 border-t border-[#222222] pt-12">
            <div className="text-center mb-10">
              <span className="text-xs font-bold text-[#FF6A3D] uppercase tracking-[0.2em]">Developer Section</span>
              <h3 className="text-3xl sm:text-4xl font-black mt-4 mb-3">
                Technical {' '}
                <span className="gradient-text">Leadership</span>
              </h3>
            </div>

            <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-6">
              {developerSection.map((member, i) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="group w-full max-w-sm cursor-pointer rounded-2xl border border-[#222222] bg-[#1a1a1a] p-6 text-center card-hover"
                  onClick={() => {
                    if (member.profileUrl) {
                      window.open(member.profileUrl, '_blank', 'noopener,noreferrer')
                    }
                  }}
                >
                  <div className="relative mx-auto mb-5 w-20 h-20">
                    <div className={`w-20 h-20 rounded-2xl overflow-hidden bg-gradient-to-br ${member.gradient} shadow-lg`}>
                      <Image
                        src={member.avatar}
                        alt={member.name}
                        width={80}
                        height={80}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-green-500 border-2 border-[#1a1a1a]" />
                  </div>

                  <h3 className="text-base font-bold text-white">{member.name}</h3>
                  <div className={`text-sm font-semibold bg-gradient-to-r ${member.gradient} bg-clip-text text-transparent mt-1 mb-3`}>
                    {member.role}
                  </div>

                  <p className="mb-3 whitespace-pre-line text-xs leading-relaxed text-[#B3B3B3]">{member.bio}</p>
                  <span className="text-xs font-semibold text-[#FF6A3D] group-hover:text-[#FFB38A] transition-colors">
                    Click to open profile &rarr;
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bio Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 24 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-lg w-full bg-[#1a1a1a] border border-[#222222] rounded-3xl p-8 shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-[#111111] border border-[#222222] flex items-center justify-center text-[#555555] hover:text-white transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-16 h-16 rounded-2xl overflow-hidden bg-gradient-to-br ${selected.gradient} flex-shrink-0 shadow-lg`}>
                  <Image
                    src={selected.avatar}
                    alt={selected.name}
                    width={64}
                    height={64}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{selected.name}</h3>
                  <div className={`text-sm font-semibold bg-gradient-to-r ${selected.gradient} bg-clip-text text-transparent`}>
                    {selected.role}
                  </div>
                </div>
              </div>

              {/* Full bio */}
              <p className="text-sm text-[#B3B3B3] leading-relaxed mb-6">{selected.bio}</p>

              {/* Social links */}
              <div className="flex gap-2">
                {socials.map(({ Icon, hoverColor, label }) => (
                  <a
                    key={label}
                    href="#"
                    className="w-9 h-9 rounded-lg bg-[#111111] border border-[#222222] flex items-center justify-center text-[#B3B3B3] transition-all duration-300"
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
                    aria-label={label}
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
