import { MotionConfig } from 'motion/react'
import { useEffect } from 'react'
import { BackToTop, ScrollProgress } from './components/Chrome'
import { Contact } from './components/Contact'
import { Deliver } from './components/Deliver'
import { Family } from './components/Family'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Service } from './components/Service'
import { ServiceArea } from './components/ServiceArea'
import { ScrollTrigger } from './lib/gsap'

export default function App() {
  // Pinned sections measure the page; re-measure once fonts and the hero photo settle.
  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)
    return () => window.removeEventListener('load', onLoad)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only z-[70] rounded bg-ink px-4 py-3 text-sign focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <ScrollProgress />
      <Nav />
      <main id="main">
        {/* Family right after the hero, then service, who we serve, the service area, and contact to close.
            The header phone number is the CTA throughout. */}
        <Hero />
        <Family />
        <Service />
        <Deliver />
        <ServiceArea />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </MotionConfig>
  )
}
