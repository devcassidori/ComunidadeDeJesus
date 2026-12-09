import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { scrollToTop } from '@/lib/scroll'
import { img } from '@/data'

const R = 27

/** Botão flutuante com o logo: aparece depois da hero, mostra o progresso da página e volta ao início. */
export function BackToTop() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 })
  const [show, setShow] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('inicio')
    const onScroll = () => {
      const limite = hero ? hero.offsetHeight - window.innerHeight * 0.6 : window.innerHeight
      setShow(window.scrollY > limite)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Voltar ao início"
          title="Voltar ao início"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          className="group fixed bottom-5 right-5 z-[65] grid h-14 w-14 place-items-center md:h-16 md:w-16 rounded-full border border-white/10 bg-night/70 shadow-[0_10px_40px_-10px_rgba(255,113,12,0.55)] backdrop-blur-md md:bottom-8 md:right-8"
        >
          <svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
            <defs>
              <linearGradient id="btt-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f5b453" />
                <stop offset="100%" stopColor="#ff710c" />
              </linearGradient>
            </defs>
            <circle cx="32" cy="32" r={R} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="2.5" />
            <motion.circle
              cx="32"
              cy="32"
              r={R}
              fill="none"
              stroke="url(#btt-grad)"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ pathLength: progress }}
            />
          </svg>
          <img
            src={img.logo}
            alt=""
            width={256}
            height={256}
            className="relative h-[38px] w-[38px] transition md:h-11 md:w-11-transform duration-500 group-hover:-translate-y-0.5"
          />
          <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full border border-white/10 bg-night/80 px-3 py-1 text-xs text-cream/80 opacity-0 backdrop-blur transition group-hover:opacity-100 md:block">
            Voltar ao início
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  )
}
