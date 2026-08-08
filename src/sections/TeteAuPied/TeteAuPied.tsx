import { useEffect, useRef, useState } from 'react'
import { Illustration, type IllustrationVariant } from '../../components/Illustration'
import { Reveal } from '../../components/Reveal'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { DESKTOP_BREAKPOINT } from '../../utils/breakpoints'
import { gsap, loadScrollTrigger } from '../../utils/gsap'
import './TeteAuPied.css'

const STAGES: { label: string; variant: IllustrationVariant }[] = [
  { label: 'Produit brut', variant: 'etape-1' },
  { label: 'Préparation', variant: 'etape-2' },
  { label: 'Assiette', variant: 'etape-3' },
]

/**
 * Section la plus forte du site (§6 du brief). Desktop : séquence pinnée, trois images qui
 * se succèdent par masque (clip-path) au fil du scroll, compteur d'étape discret.
 * Mobile : pas de pin, trois blocs verticaux avec reveal simple.
 */
export function TeteAuPied() {
  const isDesktop = useMediaQuery(`(min-width: ${DESKTOP_BREAKPOINT}px)`)
  const reducedMotion = useReducedMotion()
  const usePinnedSequence = isDesktop && !reducedMotion

  const wrapperRef = useRef<HTMLDivElement>(null)
  const maskRefs = useRef<(HTMLDivElement | null)[]>([])
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (!usePinnedSequence) return
    const wrapper = wrapperRef.current
    if (!wrapper) return

    gsap.set(maskRefs.current[1], { clipPath: 'inset(0 100% 0 0)' })
    gsap.set(maskRefs.current[2], { clipPath: 'inset(0 100% 0 0)' })

    let cancelled = false
    let lastStep = 0
    let tl: gsap.core.Timeline | undefined

    loadScrollTrigger().then(() => {
      if (cancelled) return

      tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          onUpdate: (self) => {
            const nextStep = Math.min(2, Math.floor(self.progress * 3))
            if (nextStep !== lastStep) {
              lastStep = nextStep
              setStep(nextStep)
            }
          },
        },
      })

      tl.to(maskRefs.current[1], { clipPath: 'inset(0 0% 0 0)', duration: 1, ease: 'none' }, 1 / 3)
      tl.to(maskRefs.current[2], { clipPath: 'inset(0 0% 0 0)', duration: 1, ease: 'none' }, 2 / 3)
    })

    return () => {
      cancelled = true
      tl?.scrollTrigger?.kill()
      tl?.kill()
    }
  }, [usePinnedSequence])

  if (usePinnedSequence) {
    return (
      <section
        id="tete-au-pied"
        className="section tete-au-pied tete-au-pied--pinned"
        data-header-contrast="dark"
      >
        <div ref={wrapperRef} className="tete-au-pied__scroll-wrapper">
          <div className="tete-au-pied__pin">
            <div className="tete-au-pied__stack" aria-hidden="true">
              {STAGES.map((stage, i) => (
                <div
                  key={stage.variant}
                  ref={(el) => {
                    maskRefs.current[i] = el
                  }}
                  className="tete-au-pied__mask"
                >
                  <Illustration variant={stage.variant} width={1600} height={2000} fill />
                </div>
              ))}
            </div>
            <div className="tete-au-pied__scrim" aria-hidden="true" />

            <h2 className="tete-au-pied__title font-display">De la tête au pied.</h2>

            <div className="tete-au-pied__counter" aria-live="polite">
              <span className="tete-au-pied__counter-index">0{step + 1}</span>
              <span className="tete-au-pied__counter-sep">/03</span>
              <span className="tete-au-pied__counter-label">{STAGES[step].label}</span>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section
      id="tete-au-pied"
      className="section tete-au-pied tete-au-pied--stacked"
      data-header-contrast="dark"
    >
      <div className="container">
        <Reveal>
          <h2 className="tete-au-pied__title tete-au-pied__title--stacked font-display">
            De la tête au pied.
          </h2>
        </Reveal>

        <div className="tete-au-pied__blocks">
          {STAGES.map((stage, i) => (
            <Reveal key={stage.variant} delay={i * 0.05} className="tete-au-pied__block">
              <Illustration variant={stage.variant} width={1600} height={2000} />
              <p className="eyebrow tete-au-pied__block-label">
                0{i + 1} — {stage.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
