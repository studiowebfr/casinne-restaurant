import { useEffect, useRef } from 'react'
import { Reveal } from '../../components/Reveal'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { DESKTOP_BREAKPOINT } from '../../utils/breakpoints'
import { gsap, loadScrollTrigger } from '../../utils/gsap'
import { restaurant } from '../../data/restaurant'
import './Influences.css'

const WORDS = ['France', 'Italie', 'Britannique', 'Besançon']

/**
 * Les quatre influences apparaissent successivement puis se composent pour laisser
 * « Casinne » : influences multiples, signature unique (§6 du brief).
 */
export function Influences() {
  const isDesktop = useMediaQuery(`(min-width: ${DESKTOP_BREAKPOINT}px)`)
  const reducedMotion = useReducedMotion()
  const usePinnedSequence = isDesktop && !reducedMotion

  const wrapperRef = useRef<HTMLDivElement>(null)
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([])
  const signatureRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    if (!usePinnedSequence) return
    const wrapper = wrapperRef.current
    if (!wrapper) return

    gsap.set(wordRefs.current, { opacity: 0.1 })
    gsap.set(signatureRef.current, { opacity: 0, scale: 0.94 })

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

      WORDS.forEach((_, i) => {
        const pos = (i / WORDS.length) * 0.75
        tl!.to(wordRefs.current[i], { opacity: 1, duration: 0.5 }, pos)
      })

      tl.to(wordRefs.current, { opacity: 0.08, duration: 0.5 }, 0.78)
      tl.to(signatureRef.current, { opacity: 1, scale: 1, duration: 0.6 }, 0.85)
    })

    return () => {
      cancelled = true
      tl?.scrollTrigger?.kill()
      tl?.kill()
    }
  }, [usePinnedSequence])

  if (usePinnedSequence) {
    return (
      <section id="influences" className="section influences influences--pinned">
        <div ref={wrapperRef} className="influences__scroll-wrapper">
          <div className="influences__pin">
            <ul className="influences__words" aria-hidden="true">
              {WORDS.map((word, i) => (
                <li
                  key={word}
                  ref={(el) => {
                    wordRefs.current[i] = el
                  }}
                  className="influences__word font-display"
                >
                  {word}
                </li>
              ))}
            </ul>
            <p ref={signatureRef} className="influences__signature font-display">
              {restaurant.enseigne}
            </p>
            <span className="visually-hidden">
              Influences françaises, italiennes et britanniques, réunies dans la signature
              Casinne à Besançon.
            </span>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="influences" className="section influences influences--stacked">
      <div className="container">
        <ul className="influences__words influences__words--stacked">
          {WORDS.map((word, i) => (
            <li key={word}>
              <Reveal delay={i * 0.08} className="influences__word font-display">
                {word}
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal delay={0.4}>
          <p className="influences__signature influences__signature--stacked font-display">
            {restaurant.enseigne}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
