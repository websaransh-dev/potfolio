'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Jessica Park',
    position: 'CEO, Luna Beauty',
    rating: 5,
    text: "Pixel perfection completely transformed our social presence. In 6 months we went from 20K to 200K followers. The quality of their content strategy and execution is absolutely unmatched.",
    gradient: 'from-[#e1306c] to-[#FF6A3D]',
    initials: 'JP',
  },
  {
    name: 'David Okafor',
    position: 'Owner, Metro Grill',
    rating: 5,
    text: "We saw a 300% increase in restaurant bookings directly from Instagram. Customers come in specifically because of the content they saw online. The ROI is incredible.",
    gradient: 'from-[#f59e0b] to-[#ef4444]',
    initials: 'DO',
  },
  {
    name: 'Priya Malhotra',
    position: 'Founder, Rise Apparel',
    rating: 5,
    text: "Best investment we've made for our brand. Their strategy is data-driven but the content feels authentic. Our engagement rate is now 8x higher than the industry average.",
    gradient: 'from-[#FF6A3D] to-[#FFB38A]',
    initials: 'PM',
  },
  {
    name: 'Tom Huang',
    position: 'Marketing Director, Brew House',
    rating: 5,
    text: "Every campaign Pixel perfection produces tells our brand story perfectly. We've achieved a 400% ROI on every campaign. I recommend them to every business owner I know.",
    gradient: 'from-[#FF8A63] to-[#FFB38A]',
    initials: 'TH',
  },
  {
    name: 'Aisha Kamara',
    position: 'Lifestyle Influencer & Coach',
    rating: 5,
    text: "I scaled from 15K to 180K followers in under a year. Their understanding of social media algorithms and trending content formats is next level.",
    gradient: 'from-[#10b981] to-[#FF6A3D]',
    initials: 'AK',
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent((c) => (c + 1) % testimonials.length)

  return (
    <section id="testimonials" className="section-padding bg-[#0d0d0d] relative overflow-hidden">
      <div
        className="absolute bottom-0 left-1/2 h-75 w-150 -translate-x-1/2 opacity-[0.08] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, #FF6A3D, transparent)', filter: 'blur(80px)' }}
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="text-xs font-bold text-[#FF6A3D] uppercase tracking-[0.2em]">Testimonials</span>
          <h2 className="text-4xl sm:text-5xl font-black mt-4 mb-5">
            What Our Clients{' '}
            <span className="gradient-text">Say</span>
          </h2>
          <p className="text-[#B3B3B3] text-lg max-w-lg mx-auto">
            500+ happy clients. Here&apos;s what they have to say about working with us.
          </p>
        </motion.div>

        {/* Carousel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative p-8 sm:p-10 rounded-3xl border border-[#222222] bg-[#1a1a1a] mb-8"
          >
            {/* Quote decoration */}
            <Quote className="absolute top-8 right-8 w-9 h-9 opacity-10" fill="#FF6A3D" />

            {/* Stars */}
            <div className="flex items-center gap-1 mb-6">
              {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
              ))}
            </div>

            <p className="text-lg sm:text-xl text-white/90 font-light leading-relaxed mb-8 italic">
              &ldquo;{testimonials[current].text}&rdquo;
            </p>

            <div className="flex items-center gap-4">
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br ${testimonials[current].gradient} text-base font-black text-white`}
              >
                {testimonials[current].initials}
              </div>
              <div>
                <div className="text-white font-bold text-sm">{testimonials[current].name}</div>
                <div className="text-[#B3B3B3] text-xs mt-0.5">{testimonials[current].position}</div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Nav */}
        <div className="flex items-center justify-between">
          <button
            onClick={prev}
            className="w-12 h-12 rounded-full border border-[#222222] bg-[#1a1a1a] flex items-center justify-center text-[#B3B3B3] hover:text-white hover:border-[#FF6A3D]/50 hover:bg-[#FF6A3D]/10 transition-all duration-300"
            aria-label="Previous"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Dots */}
          <div className="flex items-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === current
                    ? 'w-7 h-2 bg-[#FF6A3D]'
                    : 'w-2 h-2 bg-[#282828] hover:bg-[#555555]'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-12 h-12 rounded-full border border-[#222222] bg-[#1a1a1a] flex items-center justify-center text-[#B3B3B3] hover:text-white hover:border-[#FF6A3D]/50 hover:bg-[#FF6A3D]/10 transition-all duration-300"
            aria-label="Next"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
