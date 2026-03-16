'use client'

import Image from 'next/image'
import Link from 'next/link'

const instagramUrl = 'https://www.instagram.com/pixelperfection_157?igsh=MWNxOWI2cXgwN244aw=='
const whatsappUrl = 'https://wa.me/919119784415'
const email = 'pixelperfectionmarketingagency@gmail.com'

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-[#222222]">
      <div className="mx-auto flex max-w-5xl flex-col items-center px-4 py-14 text-center sm:px-6">
        <Link href="/" className="mb-6">
          <Image
            src="/logo.webp"
            alt="Pixel perfection logo"
            width={220}
            height={72}
            className="h-12 w-auto max-w-[180px] object-contain sm:h-14 sm:max-w-[220px]"
            priority
          />
        </Link>

        <a
          href={`mailto:${email}`}
          className="break-all px-2 text-lg font-semibold text-white transition-colors duration-200 hover:text-[#FFB38A] sm:break-normal sm:text-2xl"
        >
          {email}
        </a>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-5 text-sm text-[#8B8B8B]">
          <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="transition-colors duration-200 hover:text-white">Instagram</a>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="transition-colors duration-200 hover:text-white">WhatsApp</a>
          <Link href="#services" className="transition-colors duration-200 hover:text-white">Services</Link>
          <Link href="#portfolio" className="transition-colors duration-200 hover:text-white">Portfolio</Link>
          <Link href="#pricing" className="transition-colors duration-200 hover:text-white">Pricing</Link>
          <Link href="#contact" className="transition-colors duration-200 hover:text-white">Contact</Link>
        </div>

        <p className="mt-8 text-center text-xs text-[#5E5E5E]">
          © 2026 Pixel perfection. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
