'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { X } from 'lucide-react'

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false)

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.92 }}
            transition={{ duration: 0.2 }}
            className="bg-[#1a1a1a] border border-[#222222] rounded-2xl p-4 shadow-2xl flex items-center gap-3 max-w-[220px]"
          >
            <div className="w-8 h-8 rounded-lg bg-[#25D366]/15 flex items-center justify-center flex-shrink-0">
              <FaWhatsapp size={18} color="#25D366" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-bold text-white">Chat with us!</div>
              <div className="text-[10px] text-[#B3B3B3] mt-0.5">Typically replies instantly</div>
            </div>
            <button
              onClick={(e) => { e.preventDefault(); setShowTooltip(false) }}
              className="text-[#555555] hover:text-white transition-colors flex-shrink-0"
              aria-label="Close"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WhatsApp button */}
      <a
        href="https://wa.me/919119784415"
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        aria-label="Chat on WhatsApp"
        className="relative w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-[0_8px_40px_rgba(37,211,102,0.45)] hover:scale-110 transition-transform duration-300"
      >
        {/* Ping rings */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping-slow opacity-0" />
        <span
          className="absolute inset-[-4px] rounded-full border-2 border-[#25D366]/30 animate-ping"
          style={{ animationDuration: '2s' }}
        />
        <FaWhatsapp size={28} className="text-white relative z-10" />
      </a>
    </div>
  )
}
