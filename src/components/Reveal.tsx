import { useEffect, useRef, type ReactNode } from 'react'
import { gsap, loadScrollTrigger, EASE_REVEAL } from '../utils/gsap'
import { useReducedMotion } from '../hooks/useReducedMotion'

export interface RevealProps {
  children: ReactNode
  className?: string
  /** Délai en secondes, pour orchestrer plusieurs Reveal en cascade. */
  delay?: number
  /** Décalage vertical de départ en px. */
  y?: number
}

/**
 * Fade + translation déclenchés une fois quand l'élément entre dans le viewport.
 * Sous prefers-reduced-motion, le contenu est immédiatement visible (§8 du brief).
 */
export function Reveal({ children, className, delay = 0, y = 28 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (reducedMotion) {
      gsap.set(el, { opacity: 1, y: 0 })
      return
    }

    let cancelled = false
    let tween: gsap.core.Tween | undefined
    gsap.set(el, { opacity: 0, y })

    loadScrollTrigger().then(() => {
      if (cancelled) return
      tween = gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        delay,
        ease: EASE_REVEAL,
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true,
        },
      })
    })

    return () => {
      cancelled = true
      tween?.scrollTrigger?.kill()
      tween?.kill()
    }
  }, [reducedMotion, delay, y])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
