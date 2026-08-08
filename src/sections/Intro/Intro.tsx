import { restaurant } from '../../data/restaurant'
import { Reveal } from '../../components/Reveal'
import { Annotation } from '../../components/Annotation'
import './Intro.css'

/** Passerelle courte entre le Hero et le récit — texte seul, par choix éditorial (docs/DESIGN.md). */
export function Intro() {
  return (
    <section id="intro" className="section intro">
      <div className="container margin-grid">
        <div className="margin-grid__rail" aria-hidden="true">
          <Annotation text="Depuis le centre-ville" tilt={-3} />
        </div>

        <div className="intro__content">
          <Reveal>
            <p className="eyebrow">La maison</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="intro__text font-display">{restaurant.textes.intro}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
