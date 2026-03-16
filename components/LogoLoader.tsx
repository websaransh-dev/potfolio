'use client'

import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function LogoLoader() {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setIsVisible(false), 1700)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[#090909]"
        >
          <div className="relative flex flex-col items-center">
            <motion.div
              className="absolute h-24 w-24 rounded-full bg-[#FF6A3D]/25 blur-2xl"
              animate={{ scale: [0.9, 1.2, 0.9], opacity: [0.25, 0.45, 0.25] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />

            <motion.div
              className="absolute h-28 w-28 rounded-full border border-[#FF6A3D]/40 border-t-[#FFB38A]"
              animate={{ rotate: 360 }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
            />

            <motion.div
              animate={{ y: [0, -4, 0], scale: [1, 1.03, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              <Image
                src="/logo.webp"
                alt="Pixel perfection logo"
                width={180}
                height={62}
                className="h-auto w-36 object-contain drop-shadow-[0_0_24px_rgba(255,106,61,0.35)] sm:w-44"
                priority
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}