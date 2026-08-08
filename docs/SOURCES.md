# Sources — Restaurant Casinne

Toutes les données ci-dessous ont été extraites de `https://www.casinne-restaurant.fr` le **2026-08-08** via un outil de récupération web automatisé (rendu HTML → texte, pas de rendu JS garanti). Certaines informations peuvent donc être incomplètes si elles dépendent d'un widget chargé en JavaScript (ex. moteur de réservation).

Chaque ligne indique : la donnée, la valeur trouvée, l'URL exacte consultée, et le niveau de confiance.

## Identité

| Donnée | Valeur trouvée | URL | Confiance |
|---|---|---|---|
| Nom | « Restaurant Casinne » (Besançon) | `https://www.casinne-restaurant.fr` | Haute |
| Accroche | « Bienvenue au restaurant Casinne situé au cœur du centre-ville de Besançon » | `https://www.casinne-restaurant.fr` | Moyenne — accroche marketing générique, pas reprise telle quelle dans le site final (voir DESIGN.md, textes imposés par le brief) |

## Coordonnées

| Donnée | Valeur trouvée | URL | Confiance |
|---|---|---|---|
| Adresse | 132 Grande Rue, 25000 Besançon | `https://www.casinne-restaurant.fr` | Haute (confirmée aussi par le brief) |
| Téléphone | 07 49 48 89 17 | `https://www.casinne-restaurant.fr` | Haute |
| Email | Non trouvé | `https://www.casinne-restaurant.fr/contact-restaurant-casinne-besancon/` | — → `[[À COMPLÉTER]]` |

## Horaires

| Donnée | Valeur trouvée | URL | Confiance |
|---|---|---|---|
| Horaires publiés | « Vendredi de 19h à 23h / Samedi de 12h à 14h et de 19h à 23h / Dimanche de 12h à 14h » | `https://www.casinne-restaurant.fr` | Haute |
| Jours de fermeture | Non affirmés explicitement sur le site. Lundi–Jeudi sont **déduits** de l'absence d'horaires publiés pour ces jours — à vérifier avant publication. | — | Déduite, pas confirmée textuellement |

## Réservation

| Donnée | Valeur trouvée | URL | Confiance |
|---|---|---|---|
| Page de réservation | Existe, contient un bouton « RÉSERVER » et un message invitant à téléphoner pour les groupes de 7+ | `https://www.casinne-restaurant.fr/reservations/` | Haute (page existe) — le moteur de réservation sous-jacent (widget tiers) n'a pas pu être identifié via l'extraction texte |

## Carte (plats et boissons)

Ajoutée le **2026-08-08** suite à une demande explicite de vérifier l'existence d'une page carte, après que l'utilisateur a signalé l'absence de section menu sur le site en construction.

| Donnée | Valeur trouvée | URL | Confiance |
|---|---|---|---|
| Page carte | Existe, intitulée « CARTE » dans la navigation officielle, page « Menu du moment » + « Boissons » | `https://www.casinne-restaurant.fr/menu-boissons-casinne-restaurant-besancon/` | Haute |
| Entrées, plats, fromages, desserts | Noms et prix exacts extraits tels qu'affichés (voir `src/data/restaurant.ts`, champ `carte`) | idem | Haute |
| Vins rouges, vins blancs | Noms, cépages/appellations, labels (Bio/Nature/Biodynamie), prix verre/bouteille exacts | idem | Haute |
| Bières, cocktails | Noms et prix exacts | idem | Haute |
| Softs (eau, café, infusions) | Catégorie mentionnée sur la page mais noms/prix exacts non extraits avec certitude | idem | Basse — **volontairement omis** du site plutôt que rempli au jugé (règle §0.1 du brief) |

Cette carte est explicitement un « menu du moment » sur le site officiel : elle peut changer. Le site reprend cette réserve dans la section Carte plutôt que de présenter les plats comme fixes.

## Réseaux sociaux

| Donnée | Valeur trouvée | URL |
|---|---|---|
| Instagram | `https://www.instagram.com/casinnerestaurant/` | `https://www.casinne-restaurant.fr` |
| Facebook | `https://www.facebook.com/casinnerestaurant/` | `https://www.casinne-restaurant.fr` |

## Philosophie / textes de présentation

| Thème | Contenu trouvé | URL |
|---|---|---|
| Cuisine | Cuisine maison, mise en avant des produits bio et locaux | `https://www.casinne-restaurant.fr` |
| De la tête au pied | Expression « cuisine de la tête au pied » confirmée | `https://www.casinne-restaurant.fr` |
| Végétarien | « Cuisine végétarienne digne de ce nom » | `https://www.casinne-restaurant.fr` |
| Influences | Gastronomie française, britannique et italienne | `https://www.casinne-restaurant.fr` |
| Cave | Vins biologiques, biodynamiques et naturels, sélectionnés auprès de vignerons locaux | `https://www.casinne-restaurant.fr` |
| Cocktails | Carte de cocktails qui évolue selon les saisons | `https://www.casinne-restaurant.fr` |
| Ambiance | Ambiance intimiste, service détendu et aux petits soins | `https://www.casinne-restaurant.fr` |

Note : les textes **imposés au mot près** par le brief (§6 : Hero, Cuisine, Produit, TeteAuPied, Vegetal, Influences, Cave, Cocktails) proviennent du brief lui-même, pas du site — ils sont utilisés tels quels. Les textes ci-dessus ont servi uniquement à vérifier que ces textes imposés ne contredisent aucun fait publié par le restaurant, et à rédiger l'Intro (texte libre, non imposé).

## Mentions légales

| Donnée | Valeur trouvée | URL |
|---|---|---|
| Éditeur | Restaurant Casinne – EURL Casinne, capital 5000 € | `https://www.casinne-restaurant.fr/mentions-legales/` |
| SIRET | 882 052 061 00026 | `https://www.casinne-restaurant.fr/mentions-legales/` |
| Siège social | 132 Grande Rue, 25000 Besançon | `https://www.casinne-restaurant.fr/mentions-legales/` |
| Hébergeur | IONOS Group SE, Elgendorfer Straße 57, 56410 Montabaur, Allemagne | `https://www.casinne-restaurant.fr/mentions-legales/` |
| Directeur de publication | Non mentionné | `https://www.casinne-restaurant.fr/mentions-legales/` → `[[À COMPLÉTER]]` |
| Politique cookies (site officiel) | Utilise Google Analytics, Google Tag Manager, Google Fonts, Google Maps, reCAPTCHA | `https://www.casinne-restaurant.fr/mentions-legales/` — **non pertinent pour ce projet**, qui n'utilise aucun de ces services (voir §12 du brief) |

## Infos pratiques (accessibilité, groupes, privatisation, animaux)

Non trouvées sur le site officiel (page contact et page réservation consultées). → `[[À COMPLÉTER]]`, à l'exception de la mention groupes de 7+ personnes qui invite à téléphoner (reprise dans `restaurant.ts`).

## Crédits photo

Non trouvés. → `[[À COMPLÉTER]]`. Rappel règle 1.1.3 du brief : aucune photo du site officiel n'est de toute façon réutilisée dans ce dépôt.

## Limites de cette recherche

- L'extraction a été faite via un outil de conversion HTML → texte sans exécution garantie du JavaScript. Un widget de réservation, un menu dynamique ou une carte interactive peuvent ne pas être apparus dans le contenu analysé.
- Avant mise en production réelle, une vérification manuelle du site (visite directe, capture d'écran) est recommandée pour confirmer horaires et lien de réservation, qui sont des données sensibles aux changements.
