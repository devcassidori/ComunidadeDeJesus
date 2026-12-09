import { useEffect, useRef, type ReactNode } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'

/** Aparece ao entrar na tela (sobe + desfoca). */
export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  )
}

/** Cartão que inclina em 3D seguindo o mouse, com reflexo. */
export function Tilt({ children, className = '', max = 12 }: { children: ReactNode; className?: string; max?: number }) {
  const x = useMotionValue(0.5)
  const y = useMotionValue(0.5)
  const rx = useSpring(useTransform(y, [0, 1], [max, -max]), { stiffness: 180, damping: 18 })
  const ry = useSpring(useTransform(x, [0, 1], [-max, max]), { stiffness: 180, damping: 18 })
  const glareX = useTransform(x, [0, 1], ['0%', '100%'])
  const glareY = useTransform(y, [0, 1], ['0%', '100%'])
  const glareOp = useSpring(0, { stiffness: 200, damping: 25 })
  const glare = useTransform([glareX, glareY], ([gx, gy]) => `radial-gradient(circle at ${gx} ${gy}, rgba(255,230,190,0.25), transparent 55%)`)

  return (
    <div style={{ perspective: 1200 }} className={className}>
      <motion.div
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect()
          x.set((e.clientX - r.left) / r.width)
          y.set((e.clientY - r.top) / r.height)
          glareOp.set(1)
        }}
        onPointerLeave={() => {
          x.set(0.5)
          y.set(0.5)
          glareOp.set(0)
        }}
        style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        className="relative h-full w-full"
      >
        {children}
        <motion.div className="pointer-events-none absolute inset-0 rounded-[inherit]" style={{ background: glare, opacity: glareOp }} />
      </motion.div>
    </div>
  )
}

/** Botão/elemento magnético. */
export function Magnetic({ children, strength = 0.35 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useSpring(0, { stiffness: 200, damping: 15 })
  const y = useSpring(0, { stiffness: 200, damping: 15 })
  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      className="inline-block"
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect()
        x.set((e.clientX - r.left - r.width / 2) * strength)
        y.set((e.clientY - r.top - r.height / 2) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}

/** Luz que segue o cursor pela página. */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0
    const move = (e: PointerEvent) => {
      tx = e.clientX
      ty = e.clientY
    }
    const loop = () => {
      cx += (tx - cx) * 0.12
      cy += (ty - cy) * 0.12
      if (ref.current) ref.current.style.transform = `translate(${cx - 300}px, ${cy - 300}px)`
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('pointermove', move)
    loop()
    return () => {
      window.removeEventListener('pointermove', move)
      cancelAnimationFrame(raf)
    }
  }, [])
  return (
    <div
      ref={ref}
      className="pointer-events-none fixed left-0 top-0 z-[5] hidden h-[600px] w-[600px] rounded-full opacity-60 md:block"
      style={{ background: 'radial-gradient(circle, rgba(245,180,83,0.10), transparent 60%)' }}
    />
  )
}

/** Título de seção: cada palavra sobe de dentro de uma máscara. */
export function SectionTitle({
  kicker,
  title,
  accent,
  className = '',
}: {
  kicker: string
  /** Texto do título, ou um elemento (ex.: um logo) no lugar da primeira palavra. */
  title: string | ReactNode
  accent?: string
  className?: string
}) {
  const head: { w: ReactNode; accent: boolean }[] =
    typeof title === 'string' ? title.split(' ').map((w) => ({ w, accent: false })) : [{ w: title, accent: false }]
  const words = [...head, ...(accent ? accent.split(' ').map((w) => ({ w, accent: true })) : [])]
  return (
    <motion.div className={className} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}>
      <motion.p
        variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.2, 0.8, 0.2, 1] } } }}
        className="mb-4 font-script text-2xl text-champagne"
      >
        {kicker}
      </motion.p>
      <h2 className="font-display text-5xl font-medium leading-[1.02] tracking-tight md:text-7xl">
        {words.map(({ w, accent: isAccent }, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            <motion.span
              className={`inline-block ${isAccent ? 'text-gradient-gold italic pr-[0.06em]' : ''}`}
              variants={{
                hidden: { y: '110%', rotate: 6 },
                show: { y: '0%', rotate: 0, transition: { duration: 1, delay: 0.1 + i * 0.08, ease: [0.2, 0.9, 0.2, 1] } },
              }}
            >
              {w}
            </motion.span>
            {i < words.length - 1 && ' '}
          </span>
        ))}
      </h2>
    </motion.div>
  )
}

/** Parágrafo que "acende" palavra por palavra conforme a rolagem. */
export function ScrollText({ children, className = '' }: { children: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = children.split(' ')
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </p>
  )
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1])
  return (
    <motion.span style={{ opacity }} className="inline">
      {children}{' '}
    </motion.span>
  )
}
