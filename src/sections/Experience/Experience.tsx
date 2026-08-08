import { useEffect, useRef } from 'react'
import { restaurant } from '../../data/restaurant'
import { Illustration } from '../../components/Illustration'
import { Reveal } from '../../components/Reveal'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { gsap, loadScrollTrigger } from '../../utils/gsap'
import './Experience.css'

/** Photo plein écran, léger zoom au scroll (scale 1 → 1.08 max, §6 du brief). */
export function Experience() {
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const section = sectionRef.current
    const image = imageRef.current
    if (!section || !image || reducedMotion) return

    gsap.set(image, { scale: 1 })
    let cancelled = false
    let tween: gsap.core.Tween | undefined

    loadScrollTrigger().then(() => {
      if (cancelled) return
      // will-change posé/retiré au moment de l'animation seulement (§9 du brief), pas en continu.
      tween = gsap.to(image, {
        scale: 1.08,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
          onToggle: (self) => {
            gsap.set(image, { willChange: self.isActive ? 'transform' : 'auto' })
          },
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
    <section id="experience" ref={sectionRef} className="experience" data-header-contrast="dark">
      <div ref={imageRef} className="experience__image">
        <Illustration variant="salle" width={2400} height={1350} fill />
      </div>
      <div className="experience__scrim" aria-hidden="true" />

      <div className="container experience__content">
        <Reveal>
          <h2 className="experience__title font-display">Intime. Détendu. Aux petits soins.</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="experience__text">{restaurant.textes.ambiance}</p>
        </Reveal>
      </div>
    </section>
  )
}
