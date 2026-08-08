import { useEffect, useRef } from 'react'
import { Illustration, type IllustrationVariant } from '../../components/Illustration'
import { Reveal } from '../../components/Reveal'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { DESKTOP_BREAKPOINT } from '../../utils/breakpoints'
import { gsap, loadScrollTrigger } from '../../utils/gsap'
import { restaurant } from '../../data/restaurant'
import './Comptoir.css'

const LAYERS: { key: string; variant: IllustrationVariant }[] = [
  { key: 'verre', variant: 'verre' },
  { key: 'glace', variant: 'glace' },
  { key: 'agrume', variant: 'agrume' },
  { key: 'herbe', variant: 'herbe' },
  { key: 'texture', variant: 'texture' },
]

/** Composition d'un cocktail au fil du scroll : les couches apparaissent une à une (§6 du brief). */
export function Comptoir() {
  const isDesktop = useMediaQuery(`(min-width: ${DESKTOP_BREAKPOINT}px)`)
  const reducedMotion = useReducedMotion()
  const usePinnedSequence = isDesktop && !reducedMotion

  const wrapperRef = useRef<HTMLDivElement>(null)
  const layerRefs = useRef<(HTMLDivElement | null)[]>([])
  const textRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    if (!usePinnedSequence) return
    const wrapper = wrapperRef.current
    if (!wrapper) return

    gsap.set(layerRefs.current, { opacity: 0, y: 24 })
    gsap.set(textRef.current, { opacity: 0, y: 16 })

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

      LAYERS.forEach((_, i) => {
        tl!.to(layerRefs.current[i], { opacity: 1, y: 0, duration: 0.6 }, i * 0.15)
      })
      tl.to(textRef.current, { opacity: 1, y: 0, duration: 0.5 }, 0.85)
    })

    return () => {
      cancelled = true
      tl?.scrollTrigger?.kill()
      tl?.kill()
    }
  }, [usePinnedSequence])

  const composition = (
    <div className="comptoir__glass" aria-hidden={usePinnedSequence ? 'true' : undefined}>
      {LAYERS.map((layer, i) => (
        <div
          key={layer.key}
          ref={usePinnedSequence ? (el) => { layerRefs.current[i] = el } : undefined}
          className={`comptoir__layer comptoir__layer--${layer.key}`}
        >
          <Illustration variant={layer.variant} width={800} height={800} />
        </div>
      ))}
    </div>
  )

  if (usePinnedSequence) {
    return (
      <section id="comptoir" className="section comptoir comptoir--pinned">
        <div ref={wrapperRef} className="comptoir__scroll-wrapper">
          <div className="comptoir__pin">
            <div className="container comptoir__inner">
              <div className="comptoir__text-block">
                <p className="eyebrow">Le comptoir</p>
                <h2 className="font-display comptoir__title">Le comptoir.</h2>
                <p ref={textRef} className="comptoir__text">
                  {restaurant.textes.cocktails}
                </p>
              </div>
              {composition}
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="comptoir" className="section comptoir comptoir--stacked">
      <div className="container comptoir__inner">
        <div className="comptoir__text-block">
          <Reveal>
            <p className="eyebrow">Le comptoir</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display comptoir__title">Le comptoir.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="comptoir__text">{restaurant.textes.cocktails}</p>
          </Reveal>
        </div>
        <Reveal delay={0.15}>{composition}</Reveal>
      </div>
    </section>
  )
}
