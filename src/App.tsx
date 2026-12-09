import { useEffect } from 'react'
import Lenis from 'lenis'
import { HorizonHero } from '@/components/ui/horizon-hero'
import { CursorGlow } from '@/components/ui/effects'
import { BackToTop } from '@/components/ui/back-to-top'
import { scroller } from '@/lib/scroll'
import { Navbar } from '@/components/sections/Navbar'
import { AppSection, Contato, Cultos, Lideranca, Oferta, Podcast, Sobre } from '@/components/sections/Sections'

export default function App() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.2, anchors: true })
    scroller.lenis = lenis
    let raf = 0
    const loop = (t: number) => {
      lenis.raf(t)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      scroller.lenis = null
    }
  }, [])

  return (
    <div className="grain relative">
      <CursorGlow />
      <Navbar />
      <main>
        <HorizonHero />
        <Sobre />
        <Lideranca />
        <Cultos />
        <Oferta />
        <Podcast />
        <AppSection />
      </main>
      <Contato />
      <BackToTop />
    </div>
  )
}
