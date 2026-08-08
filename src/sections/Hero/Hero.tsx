import { restaurant } from '../../data/restaurant'
import { Button } from '../../components/Button'
import { ParallaxImage } from '../../components/ParallaxImage'
import { Illustration } from '../../components/Illustration'
import { useGsapContext } from '../../hooks/useGsapContext'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { gsap } from '../../utils/gsap'
import './Hero.css'

const TAGLINE_LINES = ['Cuisine libre.', 'Produits vivants.', 'Beaucoup de goût.']

/**
 * Hero — 100svh minimum, LCP de la page. La séquence d'entrée est jouée une fois au
 * chargement (pas au scroll) : logo, puis lignes, puis CTA. Le parallax de fond reste léger.
 */
export function Hero() {
  const reducedMotion = useReducedMotion()

  const scope = useGsapContext<HTMLElement>(() => {
    if (reducedMotion) {
      gsap.set(
        ['.hero__wordmark', '.hero__line', '.hero__lead', '.hero__actions > *', '.hero__scroll'],
        { opacity: 1, y: 0 },
      )
      return
    }

    gsap.set('.hero__wordmark', { opacity: 0, y: 24 })
    gsap.set('.hero__line', { opacity: 0, y: 32 })
    gsap.set('.hero__lead', { opacity: 0, y: 20 })
    gsap.set('.hero__actions > *', { opacity: 0, y: 16 })
    gsap.set('.hero__scroll', { opacity: 0 })

    const tl = gsap.timeline({ delay: 0.2, defaults: { ease: 'power3.out' } })
    tl.to('.hero__wordmark', { opacity: 1, y: 0, duration: 0.8 })
      .to('.hero__line', { opacity: 1, y: 0, duration: 0.8, stagger: 0.12 }, '-=0.35')
      .to('.hero__lead', { opacity: 1, y: 0, duration: 0.7 }, '-=0.3')
      .to('.hero__actions > *', { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 }, '-=0.35')
      .to('.hero__scroll', { opacity: 1, duration: 0.6 }, '-=0.2')
  }, [reducedMotion])

  return (
    <section id="hero" ref={scope} className="hero">
      <div className="hero__background">
        <ParallaxImage speed={0.08} className="hero__image">
          <Illustration variant="hero" width={2400} height={1350} fill />
        </ParallaxImage>
        <div className="hero__scrim" aria-hidden="true" />
      </div>

      <div className="hero__content container">
        <p className="hero__wordmark font-display">{restaurant.enseigne}</p>

        <h1 className="hero__tagline font-display">
          {TAGLINE_LINES.map((line) => (
            <span className="hero__line" key={line}>
              {line}
            </span>
          ))}
        </h1>

        <p className="hero__lead">
          Au cœur de Besançon, au pied de la Citadelle.
        </p>

        <div className="hero__actions">
          <Button href="/#intro" variant="primary">
            Découvrir Casinne
          </Button>
          <Button href={restaurant.reservationUrl} variant="secondary">
            Réserver une table
          </Button>
        </div>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span>Scroll to discover</span>
        <span className="hero__scroll-arrow">↓</span>
      </div>
    </section>
  )
}
