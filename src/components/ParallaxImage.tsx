import { useEffect, useRef, type ReactNode } from 'react'
import { gsap, loadScrollTrigger } from '../utils/gsap'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { DESKTOP_BREAKPOINT } from '../utils/breakpoints'
import './ParallaxImage.css'

export interface ParallaxImageProps {
  /** Amplitude du parallax, 0.05 (discret) à 0.3 (marqué). Divisée par 3 sur mobile. */
  speed?: number
  className?: string
  /** Le visuel à faire défiler — <PlaceholderImage> ou <Illustration>. */
  children: ReactNode
}

/**
 * Couche de parallax scrubbée à la progression du scroll (pas d'autoplay).
 * Desktop : jusqu'à 3 couches à vitesses différentes (§6 section Produit).
 * Mobile : amplitude divisée par 3 (§8, tableau de répartition desktop/mobile).
 */
export function ParallaxImage({ speed = 0.15, className, children }: ParallaxImageProps) {
  const outerRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const isDesktop = useMediaQuery(`(min-width: ${DESKTOP_BREAKPOINT}px)`)

  useEffect(() => {
    const outer = outerRef.current
    const inner = innerRef.current
    if (!outer || !inner) return

    if (reducedMotion) {
      gsap.set(inner, { scale: 1, yPercent: 0 })
      return
    }

    gsap.set(inner, { scale: 1.15 })
    const amplitude = isDesktop ? speed * 100 : (speed * 100) / 3
    let cancelled = false
    let tween: gsap.core.Tween | undefined

    loadScrollTrigger().then(({ ScrollTrigger }) => {
      if (cancelled) return
      tween = gsap.fromTo(
        inner,
        { yPercent: -amplitude },
        {
          yPercent: amplitude,
          ease: 'none',
          scrollTrigger: {
            trigger: outer,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
            // will-change posé/retiré au moment de l'animation seulement (§9 du brief).
            onToggle: (self) => {
              gsap.set(inner, { willChange: self.isActive ? 'transform' : 'auto' })
            },
          },
        },
      )
      ScrollTrigger.refresh()
    })

    return () => {
      cancelled = true
      tween?.scrollTrigger?.kill()
      tween?.kill()
    }
  }, [reducedMotion, isDesktop, speed])

  return (
    <div ref={outerRef} className={['parallax-image', className].filter(Boolean).join(' ')}>
      <div ref={innerRef} className="parallax-image__inner">
        {children}
      </div>
    </div>
  )
}
