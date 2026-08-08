import { useEffect, useState } from 'react'

export interface ScrollProgress {
  scrollY: number
  /** 0 en haut de page, 1 en bas — utile pour un état de header ou une barre de lecture. */
  progress: number
}

/**
 * Position de scroll global, throttlée en rAF. Réservé aux besoins d'UI simples
 * (ex. état "scrolled" du Header) hors du champ de Lenis/GSAP : les animations liées
 * à la progression d'une section précise passent par ScrollTrigger (scrub), pas par ce hook.
 */
export function useScrollProgress(): ScrollProgress {
  const [state, setState] = useState<ScrollProgress>({ scrollY: 0, progress: 0 })

  useEffect(() => {
    let ticking = false

    function measure() {
      const scrollY = window.scrollY
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0
      setState({ scrollY, progress })
      ticking = false
    }

    function onScroll() {
      if (ticking) return
      ticking = true
      requestAnimationFrame(measure)
    }

    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return state
}
