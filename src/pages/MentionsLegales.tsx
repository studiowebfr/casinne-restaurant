import { useEffect } from 'react'
import { restaurant } from '../data/restaurant'
import './LegalPage.css'

export function MentionsLegales() {
  useEffect(() => {
    document.title = 'Mentions légales — Casinne'
  }, [])

  const legal = restaurant.mentionsLegales

  return (
    <article className="legal-page container">
      <h1 className="font-display">Mentions légales</h1>

      <section>
        <h2 className="font-display">Éditeur du site</h2>
        <p>
          {legal.enseigne} — {legal.raisonSociale} ({legal.formeJuridique}), capital de{' '}
          {legal.capital}.
          <br />
          SIRET : {legal.siret}
          <br />
          Siège social : {legal.siegeSocial}
          <br />
          Téléphone : {restaurant.telephone}
        </p>
      </section>

      <section>
        <h2 className="font-display">Directeur de la publication</h2>
        <p>{legal.directeurPublication}</p>
      </section>

      <section>
        <h2 className="font-display">Hébergement</h2>
        <p>
          {legal.hebergeur.nom}
          <br />
          {legal.hebergeur.adresse}
        </p>
      </section>

      <section>
        <h2 className="font-display">Statut de ce site</h2>
        <p>
          Ce site est un projet de démonstration de refonte éditoriale, non commandité par le
          restaurant Casinne. Il n'a pas vocation à se substituer au site officiel du restaurant.
          La marque « Casinne » et les informations relatives au restaurant restent la propriété
          de leurs titulaires respectifs.
        </p>
      </section>
    </article>
  )
}
