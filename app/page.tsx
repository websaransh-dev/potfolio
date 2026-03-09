import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import TrustLogos from '@/components/TrustLogos'
import Services from '@/components/Services'
import Portfolio from '@/components/Portfolio'
import CaseStudies from '@/components/CaseStudies'
import Process from '@/components/Process'
import Team from '@/components/Team'
import Testimonials from '@/components/Testimonials'
import Pricing from '@/components/Pricing'
import CTA from '@/components/CTA'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <TrustLogos />
      <Services />
      <Portfolio />
      <CaseStudies />
      <Process />
      <Team />
      <Testimonials />
      <Pricing />
      <CTA />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
