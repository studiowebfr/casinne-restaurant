import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { useReducedMotion } from './useReducedMotion'
import { DESKTOP_BREAKPOINT } from '../utils/breakpoints'

/**
 * Lenis tourne uniquement au-dessus de DESKTOP_BREAKPOINT et jamais sous prefers-reduced-motion
 * (voir tableau §8 du brief : scroll natif sur mobile, aucun smooth scroll en reduced motion).
 * Synchronisé sur le ticker GSAP pour que ScrollTrigger et Lenis partagent la même horloge.
 */
export function useLenis(): React.RefObject<Lenis | null> {
  const lenisRef = useRef<Lenis | null>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return

    const mediaQueryList = window.matchMedia(`(min-width: ${DESKTOP_BREAKPOINT}px)`)
    let lenis: Lenis | null = null

    function onTick(time: number) {
      lenis?.raf(time * 1000)
    }

    function start() {
      lenis = new Lenis({
        duration: 1.2,
        smoothWheel: true,
      })
      lenisRef.current = lenis
      gsap.ticker.add(onTick)
      gsap.ticker.lagSmoothing(0)
    }

    function stop() {
      if (!lenis) return
      gsap.ticker.remove(onTick)
      lenis.destroy()
      lenis = null
      lenisRef.current = null
    }

    function handleChange(event: MediaQueryListEvent) {
      if (event.matches) start()
      else stop()
    }

    if (mediaQueryList.matches) start()
    mediaQueryList.addEventListener('change', handleChange)

    return () => {
      mediaQueryList.removeEventListener('change', handleChange)
      stop()
    }
  }, [reducedMotion])

  return lenisRef
}
