import { useEffect } from 'react'
import './LegalPage.css'

export function Confidentialite() {
  useEffect(() => {
    document.title = 'Confidentialité — Casinne'
  }, [])

  return (
    <article className="legal-page container">
      <h1 className="font-display">Confidentialité</h1>

      <section>
        <h2 className="font-display">Aucun traceur</h2>
        <p>
          Ce site n'utilise aucun outil de mesure d'audience, aucune analytics, aucune police
          chargée depuis un serveur tiers et aucune iframe tierce. Les polices sont
          auto-hébergées. Aucune donnée de navigation n'est collectée, aucun cookie n'est déposé
          — un bandeau de consentement n'est donc pas nécessaire en l'état.
        </p>
      </section>

      <section>
        <h2 className="font-display">Formulaires</h2>
        <p>
          Ce site ne contient aucun formulaire de réservation ou de contact : la réservation
          s'effectue via le système du restaurant, en dehors de ce site.
        </p>
      </section>

      <section>
        <h2 className="font-display">Évolution</h2>
        <p>
          Si des outils de mesure d'audience devaient être ajoutés à l'avenir, un bandeau de
          consentement conforme et une mise à jour de cette page seraient mis en place au
          préalable.
        </p>
      </section>
    </article>
  )
}
