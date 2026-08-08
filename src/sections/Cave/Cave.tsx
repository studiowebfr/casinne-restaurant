import { useEffect, useRef } from 'react'
import { restaurant } from '../../data/restaurant'
import { Reveal } from '../../components/Reveal'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { gsap, loadScrollTrigger } from '../../utils/gsap'
import './Cave.css'

// Doivent rester synchronisés avec --color-bg et --color-noir dans src/styles/tokens.css —
// GSAP a besoin de valeurs de couleur littérales, il ne résout pas les custom properties CSS.
const COLOR_BG_START = '#f3ecde'
const COLOR_BG_END = '#15110b'

/**
 * Bascule vers un fond sombre pilotée par le scroll (couleur interpolée en continu, pas de
 * saut brutal) — §6 du brief. Pas de CTA « Explorer la cave » : aucune carte des vins réelle
 * n'est disponible dans les sources (docs/SOURCES.md), le brief demande de supprimer le lien
 * plutôt que d'inventer une destination.
 */
export function Cave() {
  const sectionRef = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const section = sectionRef.current
    if (!section || reducedMotion) return

    gsap.set(section, { backgroundColor: COLOR_BG_START })
    let cancelled = false
    let tween: gsap.core.Tween | undefined

    loadScrollTrigger().then(() => {
      if (cancelled) return
      tween = gsap.to(section, {
        backgroundColor: COLOR_BG_END,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'top top',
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
    <section
      id="cave"
      ref={sectionRef}
      className="section cave"
      data-header-contrast="dark"
    >
      <div className="container cave__content">
        <Reveal>
          <h2 className="cave__title font-display">Une cave vivante.</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="eyebrow cave__eyebrow">Biologique · Biodynamique · Naturel</p>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="cave__text">{restaurant.textes.cave}</p>
        </Reveal>
      </div>
    </section>
  )
}
