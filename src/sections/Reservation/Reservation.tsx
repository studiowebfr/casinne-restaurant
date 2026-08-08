import { restaurant } from '../../data/restaurant'
import { Reveal } from '../../components/Reveal'
import { Button } from '../../components/Button'
import { Link } from '../../components/Link'
import { buildDirectionsUrl } from '../../utils/maps'
import './Reservation.css'

/** Aucun formulaire, aucun faux système : le bouton mène uniquement au vrai lien de réservation. */
export function Reservation() {
  const isTodoEmail = restaurant.email.startsWith('[[')

  return (
    <section id="reservation" className="section reservation">
      <div className="container reservation__content">
        <Reveal>
          <h2 className="reservation__title font-display">Votre table vous attend.</h2>
        </Reveal>

        <Reveal delay={0.15}>
          <Button href={restaurant.reservationUrl} variant="primary" className="reservation__cta">
            Réserver une table
          </Button>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="reservation__info">
            <Link href={buildDirectionsUrl(restaurant)} className="reservation__address">
              {restaurant.adresse.rue}, {restaurant.adresse.codePostal} {restaurant.adresse.ville}
            </Link>

            <Link href={restaurant.telephoneLien} className="reservation__phone">
              {restaurant.telephone}
            </Link>

            {!isTodoEmail && (
              <Link href={`mailto:${restaurant.email}`} className="reservation__email">
                {restaurant.email}
              </Link>
            )}

            <ul className="reservation__hours">
              {restaurant.horaires.map((jour) => (
                <li key={jour.jour}>
                  <span>{jour.label}</span>
                  <span>{jour.ouvert ? jour.services.join(' · ') : 'Fermé'}</span>
                </li>
              ))}
            </ul>

            <p className="reservation__practical">{restaurant.infosPratiques.groupes}</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
