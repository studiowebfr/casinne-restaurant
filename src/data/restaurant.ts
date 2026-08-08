/**
 * Source unique des informations du restaurant Casinne.
 * Toute donnée factuelle non vérifiée est marquée [[À COMPLÉTER : ...]].
 * Voir docs/SOURCES.md pour la provenance de chaque donnée.
 */

export type JourSemaine =
  | 'lundi'
  | 'mardi'
  | 'mercredi'
  | 'jeudi'
  | 'vendredi'
  | 'samedi'
  | 'dimanche'

export interface JourHoraire {
  jour: JourSemaine
  label: string
  ouvert: boolean
  /** Créneaux de service tels que publiés, ex. "12h – 14h", "19h – 23h" */
  services: string[]
  /** Précision sur la fiabilité de la donnée, affichée nulle part sauf besoin de contexte interne */
  note?: string
}

export interface ReseauxSociaux {
  instagram: string | null
  facebook: string | null
}

export interface Hebergeur {
  nom: string
  adresse: string
}

export interface MentionsLegales {
  raisonSociale: string
  enseigne: string
  formeJuridique: string
  capital: string
  siret: string
  siegeSocial: string
  directeurPublication: string
  hebergeur: Hebergeur
}

export interface InfosPratiques {
  groupes: string
  accessibilite: string
  privatisation: string
  animaux: string
}

export interface CarteItem {
  nom: string
  /** Cépage, appellation, format, origine… tel que publié */
  detail?: string
  /** Bio / Nature / Biodynamie, tel qu'affiché sur la carte source */
  label?: string
  /** Prix unique (plats, cocktails) */
  prix?: string
  /** Vins vendus au verre et à la bouteille */
  prixVerre?: string
  prixBouteille?: string
}

export interface Carte {
  miseAJour: string
  entrees: CarteItem[]
  plats: CarteItem[]
  fromages: CarteItem[]
  desserts: CarteItem[]
  vinsRouges: CarteItem[]
  vinsBlancs: CarteItem[]
  bieres: CarteItem[]
  cocktails: CarteItem[]
}

export interface TextesEditoriaux {
  intro: string
  philosophie: string
  produit: string
  teteAuPied: string
  vegetarien: string
  influences: string
  cave: string
  cocktails: string
  ambiance: string
}

export interface Restaurant {
  nom: string
  enseigne: string
  ville: string
  adresse: {
    rue: string
    codePostal: string
    ville: string
    pays: string
  }
  telephone: string
  telephoneLien: string
  email: string
  horaires: JourHoraire[]
  fermetureNote: string
  reservationUrl: string
  reseaux: ReseauxSociaux
  textes: TextesEditoriaux
  infosPratiques: InfosPratiques
  mentionsLegales: MentionsLegales
  creditsPhoto: string
  carte: Carte
}

export const restaurant: Restaurant = {
  nom: 'Restaurant Casinne',
  enseigne: 'Casinne',
  ville: 'Besançon',
  adresse: {
    rue: '132 Grande Rue',
    codePostal: '25000',
    ville: 'Besançon',
    pays: 'France',
  },
  telephone: '07 49 48 89 17',
  telephoneLien: 'tel:+33749488917',
  email: '[[À COMPLÉTER : adresse email de contact]]',

  horaires: [
    {
      jour: 'lundi',
      label: 'Lundi',
      ouvert: false,
      services: [],
      note: "Fermeture déduite de l'absence d'horaires publiés — non affirmée explicitement par le site officiel, à confirmer.",
    },
    {
      jour: 'mardi',
      label: 'Mardi',
      ouvert: false,
      services: [],
      note: "Fermeture déduite de l'absence d'horaires publiés — non affirmée explicitement par le site officiel, à confirmer.",
    },
    {
      jour: 'mercredi',
      label: 'Mercredi',
      ouvert: false,
      services: [],
      note: "Fermeture déduite de l'absence d'horaires publiés — non affirmée explicitement par le site officiel, à confirmer.",
    },
    {
      jour: 'jeudi',
      label: 'Jeudi',
      ouvert: false,
      services: [],
      note: "Fermeture déduite de l'absence d'horaires publiés — non affirmée explicitement par le site officiel, à confirmer.",
    },
    {
      jour: 'vendredi',
      label: 'Vendredi',
      ouvert: true,
      services: ['19h – 23h'],
    },
    {
      jour: 'samedi',
      label: 'Samedi',
      ouvert: true,
      services: ['12h – 14h', '19h – 23h'],
    },
    {
      jour: 'dimanche',
      label: 'Dimanche',
      ouvert: true,
      services: ['12h – 14h'],
    },
  ],
  fermetureNote:
    'Horaires publiés par le restaurant pour vendredi, samedi et dimanche. La fermeture lundi–jeudi est déduite, non confirmée textuellement par le site officiel.',

  reservationUrl: 'https://www.casinne-restaurant.fr/reservations/',

  reseaux: {
    instagram: 'https://www.instagram.com/casinnerestaurant/',
    facebook: 'https://www.facebook.com/casinnerestaurant/',
  },

  textes: {
    intro:
      'Au cœur de Besançon, Casinne est une table qui met le produit au centre de chaque assiette — une cuisine maison, sans détour.',
    philosophie:
      'Une cuisine maison, construite autour de produits bio et locaux, choisis avec exigence.',
    produit:
      'Le produit avant tout : bio, local, humble parfois, exceptionnel souvent — tout est fait maison, au rythme des saisons.',
    teteAuPied:
      'Une cuisine de la tête au pied, qui refuse le gaspillage et tire le meilleur de chaque produit, du début à la fin.',
    vegetarien:
      'Une cuisine végétarienne digne de ce nom, pensée comme une cuisine à part entière et non comme une alternative.',
    influences:
      'Une cuisine traversée par les gastronomies française, britannique et italienne, réunies dans une signature qui est la sienne.',
    cave:
      'Des vins biologiques, biodynamiques et naturels, sélectionnés avec passion auprès de vignerons et vigneronnes locaux et de notre caviste du coin de la rue.',
    cocktails: 'Une carte de cocktails qui évolue au fil des saisons.',
    ambiance:
      'Une ambiance intimiste, un service à la fois détendu et aux petits soins.',
  },

  infosPratiques: {
    groupes:
      'Pour les tables de 7 personnes et plus, merci de nous contacter directement par téléphone.',
    accessibilite: '[[À COMPLÉTER : information accessibilité PMR]]',
    privatisation: '[[À COMPLÉTER : conditions de privatisation]]',
    animaux: '[[À COMPLÉTER : politique animaux de compagnie]]',
  },

  mentionsLegales: {
    raisonSociale: 'EURL Casinne',
    enseigne: 'Restaurant Casinne',
    formeJuridique: 'EURL',
    capital: '5 000 €',
    siret: '882 052 061 00026',
    siegeSocial: '132 Grande Rue, 25000 Besançon',
    directeurPublication: '[[À COMPLÉTER : nom du directeur de publication]]',
    hebergeur: {
      nom: 'IONOS Group SE',
      adresse: 'Elgendorfer Straße 57, 56410 Montabaur, Allemagne',
    },
  },

  creditsPhoto:
    '[[À COMPLÉTER : crédits photographe une fois les photographies réelles intégrées]]',

  carte: {
    miseAJour:
      "Carte du moment publiée par le restaurant — sujette à évoluer selon la saison (source : page officielle « Menu / Boissons », voir docs/SOURCES.md).",
    entrees: [
      { nom: 'Ajo blanco, melon', prix: '8,50 €' },
      {
        nom: 'Betteraves rouges et Chioggia, roquette, œuf mollet',
        prix: '8,50 €',
      },
      { nom: 'Morue, tomates séchées, pois chiche, aïoli', prix: '9,50 €' },
      {
        nom: 'Tomates anciennes, concombres, olives, burrata',
        detail: 'à partager',
        prix: '14 €',
      },
    ],
    plats: [
      {
        nom: 'Boulettes de porc et bœuf aux herbes, lentilles vertes, crème de Bresse AOP',
        prix: '20 €',
      },
      {
        nom: 'Aubergine rôtie, pois chiches, ail, piment, coriande, labneh',
        prix: '18,50 €',
      },
    ],
    fromages: [{ nom: 'Sélection de fromages', prix: '10 €' }],
    desserts: [
      { nom: 'Pannacotta au lait fermenté, framboises', prix: '9 €' },
      { nom: 'Glace à la fraise, biscuit shortbread', prix: '7,50 €' },
    ],
    vinsRouges: [
      {
        nom: 'La Chochotte du Boulon',
        detail: 'VDF 2024, Grenache',
        label: 'Nature',
        prixVerre: '5,50 €',
      },
      {
        nom: "Mon P'tit Pithon",
        detail: 'IGP Côtes Catalanes 2022, Syrah / Grenache / Mourvèdre',
        label: 'Bio',
        prixBouteille: '34 €',
      },
      {
        nom: "Toxic Gamay'nger",
        detail: 'VDF Beaujolais 2022',
        label: 'Bio',
        prixBouteille: '35 €',
      },
      {
        nom: 'La Rondière',
        detail: "VDF Clos de l'Epinay 2023, Grolleau / Gamay / Côt",
        label: 'Nature',
        prixBouteille: '36 €',
      },
      {
        nom: 'Le Grand Marin',
        detail: 'IGP Côtes Catalanes 2023',
        label: 'Nature',
        prixBouteille: '42 €',
      },
    ],
    vinsBlancs: [
      {
        nom: 'Chat Pitre',
        detail: 'IGP Pays d\'Oc 2024 (12,5 cl)',
        label: 'Nature',
        prixVerre: '5,50 €',
      },
      {
        nom: 'Patchwork',
        detail: 'AOC Arbois 2023, Chardonnay',
        label: 'Biodynamie',
        prixBouteille: '32 €',
      },
      {
        nom: 'Hanneberg',
        detail: 'AOP Alsace 2020',
        label: 'Biodynamie',
        prixBouteille: '44 €',
      },
      {
        nom: 'Sur le Bouchet',
        detail: 'AOC Vouvray 2023',
        label: 'Nature',
        prixBouteille: '36 €',
      },
      {
        nom: 'Silène',
        detail: 'AOP Saint-Véran',
        label: 'Bio',
        prixBouteille: '43 €',
      },
    ],
    bieres: [
      { nom: 'Étincelle', detail: 'blonde saison — Bières Ney', prix: '5,80 €' },
      { nom: 'Bière blanche', detail: "L'Origine du Monde", prix: '5,80 €' },
    ],
    cocktails: [
      { nom: 'Negroni', prix: '7,50 €' },
      { nom: 'Margarita à la fleur de sureau', prix: '8 €' },
      { nom: 'Bloody Mary', detail: 'épicé', prix: '7,50 €' },
      { nom: 'Virgin Bloody Mary', prix: '4,50 €' },
      { nom: 'Digestif', detail: '4,5 cl', prix: '6,66 €' },
    ],
  },
}
