import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X, Play } from 'lucide-react'
import { img, nav, social } from '@/data'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let lastY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 40)
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 400)
        lastY = y
      }
    }
    // na hero nenhuma seção fica marcada no menu
    const hero = document.getElementById('inicio')
    const onHero = () => {
      if (hero && window.scrollY < hero.offsetHeight - window.innerHeight * 0.5) setActive('')
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('scroll', onHero, { passive: true })
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive('#' + e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    nav.forEach((n) => {
      const el = document.querySelector(n.href)
      if (el) io.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', onHero)
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: hidden && !open ? -110 : 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
      >
        <nav
          className={`flex w-full max-w-6xl items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-500 md:px-6 ${
            scrolled ? 'border-white/10 bg-night/60 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] backdrop-blur-xl' : 'border-transparent bg-transparent'
          }`}
        >
          <a href="#inicio" className="flex items-center gap-3">
            <img src={img.logo} alt="" width={256} height={256} className="h-9 w-9 object-contain" />
            <span className="font-display text-xl font-semibold tracking-tight">Comunidade de Jesus</span>
          </a>

          <ul className="hidden items-center gap-0.5 xl:flex">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="relative rounded-full px-3.5 py-2 text-sm text-cream/70 transition hover:text-cream">
                  {active === n.href && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-white/10" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />
                  )}
                  <span className="relative">{n.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={social.youtube}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 rounded-full bg-cream px-4 py-2 text-sm font-semibold text-night transition hover:bg-gold sm:inline-flex"
            >
              <Play className="h-3.5 w-3.5 fill-current" /> Nosso canal
            </a>
            <button onClick={() => setOpen(true)} className="rounded-full border border-white/15 p-2.5 xl:hidden" aria-label="Abrir menu">
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.7, ease: [0.7, 0, 0.2, 1] }}
            className="fixed inset-0 z-[70] flex flex-col bg-night/95 px-8 py-6 backdrop-blur-2xl"
          >
            <button onClick={() => setOpen(false)} className="ml-auto rounded-full border border-white/15 p-2.5" aria-label="Fechar menu">
              <X className="h-5 w-5" />
            </button>
            <ul className="mt-12 space-y-2">
              {nav.map((n, i) => (
                <motion.li key={n.href} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.07 }}>
                  <a onClick={() => setOpen(false)} href={n.href} className="font-display text-5xl">
                    {n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <img src={img.logo} alt="" width={256} height={256} loading="lazy" className="mt-auto h-14 w-14 self-start opacity-80" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
