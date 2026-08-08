import { InstagramIcon, FacebookIcon } from '../components/SocialIcons'
import { restaurant } from '../data/restaurant'
import { Link } from '../components/Link'
import './Footer.css'

export function Footer() {
  const isTodoEmail = restaurant.email.startsWith('[[')

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__block">
          <p className="font-display footer__brand">{restaurant.enseigne}</p>
          <address className="footer__address">
            {restaurant.adresse.rue}
            <br />
            {restaurant.adresse.codePostal} {restaurant.adresse.ville}
          </address>
          <Link href={restaurant.telephoneLien} className="footer__link">
            {restaurant.telephone}
          </Link>
          {isTodoEmail ? (
            <span className="footer__todo">{restaurant.email}</span>
          ) : (
            <Link href={`mailto:${restaurant.email}`} className="footer__link">
              {restaurant.email}
            </Link>
          )}
        </div>

        <div className="footer__block">
          <p className="eyebrow footer__heading">Horaires</p>
          <ul className="footer__hours">
            {restaurant.horaires.map((jour) => (
              <li key={jour.jour}>
                <span>{jour.label}</span>
                <span>{jour.ouvert ? jour.services.join(' · ') : 'Fermé'}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__block">
          <p className="eyebrow footer__heading">Suivre</p>
          <div className="footer__socials">
            {restaurant.reseaux.instagram && (
              <Link
                href={restaurant.reseaux.instagram}
                aria-label="Casinne sur Instagram"
                className="footer__social-link"
              >
                <InstagramIcon aria-hidden="true" width={20} height={20} />
              </Link>
            )}
            {restaurant.reseaux.facebook && (
              <Link
                href={restaurant.reseaux.facebook}
                aria-label="Casinne sur Facebook"
                className="footer__social-link"
              >
                <FacebookIcon aria-hidden="true" width={20} height={20} />
              </Link>
            )}
          </div>

          <p className="eyebrow footer__heading footer__heading--legal">Informations</p>
          <ul className="footer__legal">
            <li>
              <Link href="/mentions-legales" className="footer__link">
                Mentions légales
              </Link>
            </li>
            <li>
              <Link href="/confidentialite" className="footer__link">
                Confidentialité
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p className="footer__credits">{restaurant.creditsPhoto}</p>
        <p className="footer__disclaimer">
          Projet de démonstration non commandité par le restaurant. Marque et contenus
          appartenant à leurs propriétaires respectifs.
        </p>
      </div>
    </footer>
  )
}
