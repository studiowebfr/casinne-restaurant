import { restaurant } from '../../data/restaurant'
import { Reveal } from '../../components/Reveal'
import { Button } from '../../components/Button'
import { buildDirectionsUrl } from '../../utils/maps'
import './Location.css'

/**
 * Carte SVG stylisée aux couleurs du site — pas d'iframe Google Maps (poids, cookies, RGPD,
 * §6 du brief). Le tracé évoque la boucle du Doubs autour du centre historique, sans viser
 * l'exactitude cartographique.
 */
export function Location() {
  return (
    <section id="location" className="section location">
      <div className="container location__grid">
        <div className="location__text">
          <Reveal>
            <p className="eyebrow">Besançon</p>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="location__address font-display">{restaurant.adresse.rue}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="location__hint">Au pied de la Citadelle.</p>
          </Reveal>
          <Reveal delay={0.2}>
            <Button href={buildDirectionsUrl(restaurant)} variant="secondary">
              Itinéraire
            </Button>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="location__map-wrap">
          <svg
            className="location__map"
            viewBox="0 0 400 400"
            role="img"
            aria-label="Carte stylisée situant Casinne au pied de la Citadelle de Besançon, dans une boucle du Doubs"
          >
            <path
              className="location__river"
              d="M60 90 C 20 140, 20 220, 70 260 C 130 305, 230 300, 280 250 C 320 210, 320 150, 280 110 C 250 80, 200 75, 170 95 C 150 108, 150 135, 170 150 C 190 165, 220 160, 230 140"
              fill="none"
            />
            <circle className="location__citadelle" cx="230" cy="140" r="7" />
            <text x="242" y="136" className="location__label">
              Citadelle
            </text>
            <circle className="location__pin" cx="170" cy="200" r="9" />
            <text x="184" y="196" className="location__label location__label--pin">
              Casinne
            </text>
          </svg>
        </Reveal>
      </div>
    </section>
  )
}
