'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, Instagram } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'

const contactInfo = [
  { Icon: Mail,      label: 'Email',     value: 'hello@ascendmedia.co' },
  { Icon: Phone,     label: 'Phone',     value: '+1 (555) 123-4567' },
  { Icon: MapPin,    label: 'Location',  value: 'Los Angeles, CA' },
  { Icon: Instagram, label: 'Instagram', value: '@ascendmedia' },
]

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSent(true)
      setTimeout(() => setSent(false), 4000)
    }, 1000)
  }

  return (
    <section id="contact" className="section-padding bg-[#0d0d0d] relative overflow-hidden">
      <div
        className="absolute top-0 left-0 w-[450px] h-[450px] opacity-[0.07] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #FF6A3D, transparent)', filter: 'blur(100px)' }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-bold text-[#FF6A3D] uppercase tracking-[0.2em]">Contact Us</span>
          <h2 className="text-4xl sm:text-5xl font-black mt-4 mb-5">
            Let&apos;s Build Something{' '}
            <span className="gradient-text">Amazing</span>
          </h2>
          <p className="text-[#B3B3B3] text-lg max-w-xl mx-auto">
            Ready to grow? Fill out the form and we&apos;ll get back within 24 hours with a custom strategy.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 space-y-6"
          >
            <h3 className="text-xl font-bold text-white mb-6">Get in Touch</h3>

            <div className="space-y-0">
              {contactInfo.map(({ Icon, label, value }, i) => (
                <div key={i} className="flex items-center gap-4 py-4 border-b border-[#222222] last:border-none">
                  <div className="w-10 h-10 rounded-xl bg-[#FF6A3D]/10 border border-[#FF6A3D]/20 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-[#FF6A3D]" />
                  </div>
                  <div>
                    <div className="text-[10px] text-[#555555] font-bold uppercase tracking-wider">{label}</div>
                    <div className="text-sm font-semibold text-white mt-0.5">{value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/15551234567"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 rounded-2xl bg-[#25D366]/10 border border-[#25D366]/25 hover:bg-[#25D366]/15 transition-all duration-300 group mt-4"
            >
              <div className="w-11 h-11 rounded-xl bg-[#25D366]/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <FaWhatsapp size={22} color="#25D366" />
              </div>
              <div>
                <div className="text-sm font-bold text-[#25D366]">Chat on WhatsApp</div>
                <div className="text-xs text-[#25D366]/60 mt-0.5">Typically replies within 1 hour</div>
              </div>
            </a>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-2xl border border-[#222222] bg-[#1a1a1a] space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[
                  { name: 'name',     label: 'Your Name',     placeholder: 'John Smith',           type: 'text'  },
                  { name: 'business', label: 'Business Name', placeholder: 'Your Brand Co.',        type: 'text'  },
                  { name: 'email',    label: 'Email Address', placeholder: 'john@brand.com',        type: 'email' },
                  { name: 'phone',    label: 'Phone Number',  placeholder: '+1 (555) 000-0000',     type: 'tel'   },
                ].map((field) => (
                  <div key={field.name}>
                    <label
                      htmlFor={field.name}
                      className="block text-[10px] font-bold text-[#555555] uppercase tracking-[0.15em] mb-2"
                    >
                      {field.label}
                    </label>
                    <input
                      id={field.name}
                      type={field.type}
                      name={field.name}
                      placeholder={field.placeholder}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-[#222222] text-white text-sm placeholder-[#555555] focus:outline-none focus:border-[#FF6A3D] focus:ring-2 focus:ring-[#FF6A3D]/20 transition-all duration-200"
                    />
                  </div>
                ))}
              </div>

              <div>
                <label
                  htmlFor="social"
                  className="block text-[10px] font-bold text-[#555555] uppercase tracking-[0.15em] mb-2"
                >
                  Social Media Handle
                </label>
                <input
                  id="social"
                  type="text"
                  name="social"
                  placeholder="@yourbrand"
                  className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-[#222222] text-white text-sm placeholder-[#555555] focus:outline-none focus:border-[#FF6A3D] focus:ring-2 focus:ring-[#FF6A3D]/20 transition-all duration-200"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-[10px] font-bold text-[#555555] uppercase tracking-[0.15em] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Tell us about your brand and goals..."
                  className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-[#222222] text-white text-sm placeholder-[#555555] focus:outline-none focus:border-[#FF6A3D] focus:ring-2 focus:ring-[#FF6A3D]/20 transition-all duration-200 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading || sent}
                className="w-full flex items-center justify-center gap-2.5 py-4 rounded-xl bg-gradient-to-r from-[#FF6A3D] to-[#FFB38A] text-sm font-bold text-white hover:shadow-[0_0_50px_rgba(255,106,61,0.45)] transition-all duration-300 hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {sent ? (
                  '✓ Message Sent Successfully!'
                ) : loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
