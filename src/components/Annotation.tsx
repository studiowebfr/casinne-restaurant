import { useEffect, useRef, type CSSProperties } from 'react'
import { gsap, loadScrollTrigger } from '../utils/gsap'
import { useReducedMotion } from '../hooks/useReducedMotion'
import './Annotation.css'

export interface AnnotationProps {
  /** Texte court : nom d'un geste, d'un produit, d'une saison. */
  text: string
  className?: string
  /** Légère rotation en degrés, pour casser l'alignement mécanique. */
  tilt?: number
}

/**
 * Élément signature du site (docs/DESIGN.md §5) : une note de marge en Fraunces italique,
 * soulignée d'un trait tracé en SVG dont le tracé (stroke-dashoffset) est scrubbé sur la
 * progression du scroll — pas une animation autonome jouée une fois déclenchée.
 */
export function Annotation({ text, className, tilt = -2 }: AnnotationProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const root = rootRef.current
    const path = pathRef.current
    if (!root || !path) return

    const length = path.getTotalLength()

    if (reducedMotion) {
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: 0 })
      return
    }

    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length })
    let cancelled = false
    let tween: gsap.core.Tween | undefined

    loadScrollTrigger().then(() => {
      if (cancelled) return
      tween = gsap.to(path, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top 95%',
          end: 'top 60%',
          scrub: true,
        },
      })
    })

    return () => {
      cancelled = true
      tween?.scrollTrigger?.kill()
      tween?.kill()
    }
  }, [reducedMotion])

  return (
    <div
      ref={rootRef}
      className={['annotation', className].filter(Boolean).join(' ')}
      style={{ '--annotation-tilt': `${tilt}deg` } as CSSProperties}
    >
      <span className="annotation-text annotation__text">{text}</span>
      <svg
        className="annotation__stroke"
        viewBox="0 0 120 14"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path ref={pathRef} d="M2 9 Q20 3 40 7 T80 6 T118 8" />
      </svg>
    </div>
  )
}
