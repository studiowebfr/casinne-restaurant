import { restaurant } from '../../data/restaurant'
import { ParallaxImage } from '../../components/ParallaxImage'
import { Illustration } from '../../components/Illustration'
import { Reveal } from '../../components/Reveal'
import { Annotation } from '../../components/Annotation'
import './Produit.css'

/**
 * Composition éditoriale à 3 couches de parallax, écarts de vitesse faibles (§6 du brief).
 * ParallaxImage réduit déjà l'amplitude sur mobile et la désactive sous reduced-motion.
 */
export function Produit() {
  return (
    <section id="produit" className="section produit">
      <div className="container margin-grid">
        <div className="margin-grid__rail" aria-hidden="true">
          <Annotation text="Saison par saison" tilt={2} />
        </div>

        <div className="produit__content">
          <Reveal>
            <h2 className="eyebrow">Le produit avant tout</h2>
          </Reveal>

          <div className="produit__composition">
            <ParallaxImage speed={0.06} className="produit__layer produit__layer--back">
              <Illustration variant="produit" seed={0} width={1800} height={1200} />
            </ParallaxImage>
            <ParallaxImage speed={0.12} className="produit__layer produit__layer--mid">
              <Illustration variant="produit" seed={1} width={1200} height={1500} />
            </ParallaxImage>
            <ParallaxImage speed={0.18} className="produit__layer produit__layer--front">
              <Illustration variant="produit" seed={2} width={1000} height={1000} />
            </ParallaxImage>
          </div>

          <Reveal delay={0.1}>
            <p className="produit__pivot font-display">
              « Ce qui compte pour nous, c'est le produit. »
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="produit__text">{restaurant.textes.produit}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
