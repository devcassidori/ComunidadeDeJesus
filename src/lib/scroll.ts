import type Lenis from 'lenis'

/** Instância do Lenis (rolagem suave), registrada pelo App. */
export const scroller: { lenis: Lenis | null } = { lenis: null }

export function scrollToTop() {
  if (scroller.lenis) scroller.lenis.scrollTo(0, { duration: 1.6 })
  else window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
}
