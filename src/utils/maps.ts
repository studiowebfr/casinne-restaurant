import type { Restaurant } from '../data/restaurant'

/** Lien d'itinéraire Google Maps sans iframe (poids, cookies, RGPD — §6 du brief). */
export function buildDirectionsUrl(restaurant: Restaurant): string {
  const address = `${restaurant.adresse.rue}, ${restaurant.adresse.codePostal} ${restaurant.adresse.ville}, ${restaurant.adresse.pays}`
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`
}
