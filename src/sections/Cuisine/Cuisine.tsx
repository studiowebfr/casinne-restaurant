import { useEffect, useRef } from 'react'
import { Illustration } from '../../components/Illustration'
import { Reveal } from '../../components/Reveal'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { DESKTOP_BREAKPOINT } from '../../utils/breakpoints'
import { gsap, loadScrollTrigger } from '../../utils/gsap'
import './Cuisine.css'

const VERBS = ['Éplucher.', 'Rissoler.', 'Mijoter.', 'Blanchir.', 'Rôtir.']


/**
 * Desktop : séquence pinnée (sticky + ScrollTrigger scrub) — les verbes et le fond photo
 * défilent au rythme exact du scroll, jamais en autonomie (§8 du brief).
 * Mobile : empilement vertical simple, sans pin (tableau de répartition §8).
 */
export function Cuisine() {
  const isDesktop = useMediaQuery(`(min-width: ${DESKTOP_BREAKPOINT}px)`)
  const reducedMotion = useReducedMotion()
  const wrapperRef = useRef<HTMLDivElement>(null)
  const verbRefs = useRef<(HTMLSpanElement | null)[]>([])
  const bgRefs = useRef<(HTMLDivElement | null)[]>([])
  const pivotRef = useRef<HTMLParagraphElement>(null)

  const usePinnedSequence = isDesktop && !reducedMotion

  useEffect(() => {
    if (!usePinnedSequence) return
    const wrapper = wrapperRef.current
    if (!wrapper) return

    gsap.set(verbRefs.current, { opacity: 0.12 })
    gsap.set(bgRefs.current, { opacity: 0 })
    gsap.set(bgRefs.current[0], { opacity: 0.4 })
    gsap.set(pivotRef.current, { opacity: 0, y: 16 })

    let cancelled = false
    let tl: gsap.core.Timeline | undefined

    loadScrollTrigger().then(() => {
      if (cancelled) return
      tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      })

      VERBS.forEach((_, i) => {
        const pos = i / VERBS.length
        tl!.to(verbRefs.current[i], { opacity: 1, duration: 0.6 }, pos)
        tl!.to(bgRefs.current[i], { opacity: 0.4, duration: 0.6 }, pos)
        if (i > 0) tl!.to(bgRefs.current[i - 1], { opacity: 0, duration: 0.6 }, pos)
        if (i < VERBS.length - 1) {
          tl!.to(verbRefs.current[i], { opacity: 0.12, duration: 0.6 }, pos + 0.7 / VERBS.length)
        }
      })

      tl.to(pivotRef.current, { opacity: 1, y: 0, duration: 0.6 }, 0.92)
    })

    return () => {
      cancelled = true
      tl?.scrollTrigger?.kill()
      tl?.kill()
    }
  }, [usePinnedSequence])

  if (usePinnedSequence) {
    return (
      <section id="cuisine" className="cuisine cuisine--pinned" data-header-contrast="dark">
        <div ref={wrapperRef} className="cuisine__scroll-wrapper">
          <div className="cuisine__pin">
            <div className="cuisine__backgrounds" aria-hidden="true">
              {VERBS.map((verb, i) => (
                <div
                  key={verb}
                  ref={(el) => {
                    bgRefs.current[i] = el
                  }}
                  className="cuisine__bg-layer"
                >
                  <Illustration variant="geste" seed={i} width={1200} height={1200} fill />
                </div>
              ))}
            </div>
            <div className="cuisine__scrim" aria-hidden="true" />

            <div className="container cuisine__content">
              <h2 className="eyebrow cuisine__eyebrow">Ici, on cuisine.</h2>
              <p className="cuisine__verbs font-display">
                {VERBS.map((verb, i) => (
                  <span
                    key={verb}
                    ref={(el) => {
                      verbRefs.current[i] = el
                    }}
                    className="cuisine__verb"
                  >
                    {verb}
                  </span>
                ))}
              </p>
              <p ref={pivotRef} className="cuisine__pivot">
                Ici, tout commence avec le produit.
              </p>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section
      id="cuisine"
      className="cuisine cuisine--stacked section"
      data-header-contrast="dark"
    >
      <div className="container">
        <h2 className="eyebrow">Ici, on cuisine.</h2>
        <div className="cuisine__verbs cuisine__verbs--stacked font-display">
          {VERBS.map((verb) => (
            <Reveal key={verb} className="cuisine__verb-reveal">
              <span className="cuisine__verb">{verb}</span>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1}>
          <p className="cuisine__pivot">Ici, tout commence avec le produit.</p>
        </Reveal>
      </div>
    </section>
  )
}
