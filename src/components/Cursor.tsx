import { useEffect, useRef } from 'react'
import { gsap } from '../utils/gsap'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { DESKTOP_BREAKPOINT } from '../utils/breakpoints'
import './Cursor.css'

/**
 * Curseur personnalisé — desktop + pointeur fin uniquement (§8, tableau de répartition).
 * Ne remplace jamais l'indicateur de focus clavier : il se masque dès qu'une navigation
 * clavier est détectée, via l'attribut data-input-mode lu par global.css.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const isFinePointerDesktop = useMediaQuery(
    `(min-width: ${DESKTOP_BREAKPOINT}px) and (pointer: fine)`,
  )
  const active = isFinePointerDesktop && !reducedMotion

  useEffect(() => {
    if (!active) return
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 })

    const moveDotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' })
    const moveDotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' })
    const moveRingX = gsap.quickTo(ring, 'x', { duration: 0.35, ease: 'power3.out' })
    const moveRingY = gsap.quickTo(ring, 'y', { duration: 0.35, ease: 'power3.out' })

    function onMouseMove(event: MouseEvent) {
      moveDotX(event.clientX)
      moveDotY(event.clientY)
      moveRingX(event.clientX)
      moveRingY(event.clientY)
      document.documentElement.setAttribute('data-input-mode', 'mouse')
    }

    function onKeyDown() {
      document.documentElement.setAttribute('data-input-mode', 'keyboard')
    }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [active])

  if (!active) return null

  return (
    <div className="cursor" aria-hidden="true">
      <div ref={ringRef} className="cursor__ring" />
      <div ref={dotRef} className="cursor__dot" />
    </div>
  )
}
