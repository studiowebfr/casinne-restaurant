import { restaurant } from '../../data/restaurant'
import { Reveal } from '../../components/Reveal'
import { Illustration } from '../../components/Illustration'
import { Annotation } from '../../components/Annotation'
import './Vegetal.css'

/**
 * Traité comme une cuisine à part entière, jamais comme une alternative (§6 du brief).
 * Seul endroit du site où l'accent olive monte en intensité (docs/DESIGN.md §2).
 */
export function Vegetal() {
  return (
    <section id="vegetal" className="section vegetal">
      <div className="vegetal__backdrop" aria-hidden="true" />

      <div className="container margin-grid">
        <div className="margin-grid__rail" aria-hidden="true">
          <Annotation text="Légumes de saison" tilt={-2} />
        </div>

        <div className="vegetal__content">
          <Reveal y={40}>
            <h2 className="vegetal__title font-display">Le végétal a du caractère.</h2>
          </Reveal>

          <Reveal delay={0.15} y={40}>
            <p className="vegetal__text">{restaurant.textes.vegetarien}</p>
          </Reveal>

          <div className="vegetal__images">
            <Reveal delay={0.1} y={50} className="vegetal__image vegetal__image--main">
              <Illustration variant="vegetal" seed={0} width={1600} height={2000} />
            </Reveal>
            <Reveal delay={0.3} y={50} className="vegetal__image vegetal__image--detail">
              <Illustration variant="vegetal" seed={1} width={1200} height={1200} />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
