# Casinne — refonte éditoriale (projet de démonstration)

> **Projet de démonstration, non commandité par le restaurant.** La marque « Casinne », son nom, son adresse et tout contenu appartenant au restaurant Casinne (132 Grande Rue, 25000 Besançon) restent la propriété de leurs titulaires respectifs. Ce dépôt est un exercice de refonte éditoriale/scrollytelling ; il ne remplace pas et ne représente pas le site officiel `https://www.casinne-restaurant.fr`.

Concept : « le carnet de cuisine de Casinne » — voir `docs/DESIGN.md` pour la direction artistique complète (palette, typographies, grille, élément signature) et `docs/SOURCES.md` pour la provenance de chaque donnée factuelle utilisée.

## Stack

Vite + React 18 + TypeScript, CSS moderne par composant (pas de Tailwind, pas de CSS-in-JS), GSAP + ScrollTrigger, Lenis, lucide-react, react-router-dom (pages légales uniquement).

## Installation

```bash
npm install
npm run dev      # serveur de développement (http://localhost:5173)
npm run build    # build de production : tsc -b (type-check) puis vite build → dist/
npm run preview  # sert le build de production localement, pour vérifier avant déploiement
npm run lint     # oxlint
```

## Où modifier quoi

- **Informations du restaurant** (adresse, téléphone, email, horaires, réseaux sociaux, textes éditoriaux, mentions légales, infos pratiques) → `src/data/restaurant.ts`. C'est le seul fichier à toucher pour changer ces données ; tous les composants les lisent depuis là, aucune chaîne n'est en dur dans une section.
- **Lien de réservation** → `src/data/restaurant.ts`, clé `reservationUrl`. Si ce champ devait un jour être vidé, le composant `Button`/`Link` rend automatiquement un élément non interactif (`aria-disabled`) plutôt qu'un lien mort.
- **Champs marqués `[[À COMPLÉTER]]`** → données factuelles non trouvées sur le site officiel lors de la recherche du 2026-08-08 (voir `docs/SOURCES.md` pour le détail et la méthode). Liste complète dans le rapport final ci-dessous.
- **Couleurs et typographies** → `src/styles/tokens.css` (palette, échelle typographique, spacing, easing, durées). Tout le reste du CSS consomme ces variables.
- **Polices** → fichiers `woff2` auto-hébergés dans `public/fonts/` ; déclarations `@font-face` dans `src/styles/typography.css`.
- **Images** → `public/images/` + `public/images/IMAGES.md`, qui liste chaque image attendue (chemin, sujet, ratio, dimensions, poids max, priorité) et la procédure exacte de remplacement d'un placeholder par une vraie photo.
- **Animations** → `src/hooks/useLenis.ts`, `useGsapContext.ts`, `useReducedMotion.ts` pour les mécanismes partagés ; `src/utils/gsap.ts` pour le chargement différé de ScrollTrigger et les easings ; chaque section a son propre `.tsx` (logique GSAP) et `.css` (état visuel) dans `src/sections/`.
- **Navigation / ancres** → `src/data/sections.ts`.
- **SEO** → balises meta, Open Graph et JSON-LD `Restaurant` dans `index.html` (voir note ci-dessous sur leur synchronisation avec `restaurant.ts`).

## Déploiement

**En ligne actuellement (GitHub Pages)** : https://studiowebfr.github.io/casinne-restaurant/
Dépôt : https://github.com/studiowebfr/casinne-restaurant

Déploiement automatique via `.github/workflows/deploy.yml` : chaque push sur `main` build le
site et le publie sur GitHub Pages (Actions → `actions/deploy-pages`). Comme GitHub Pages n'a
pas de rewrites côté serveur, le fallback SPA se fait en copiant `dist/index.html` vers
`dist/404.html` pendant le build — c'est ce qui permet à `/mentions-legales` de fonctionner en
lien direct (la requête du document renvoie un 404 HTTP, normal pour cette technique, mais le
contenu servi est le bon et s'affiche correctement).

`vite.config.ts` sert le site sous `/casinne-restaurant/` uniquement en build (`base` conditionné
sur `command === 'build'`) — le dev server reste sur `/`. Pour déployer ailleurs :

- **Netlify ou Vercel** : remettre `base: '/'` dans `vite.config.ts` (site à la racine du domaine).
  - Build command : `npm run build` · Output directory : `dist`
  - Redirections SPA déjà prêtes : `public/_redirects` (Netlify) et `vercel.json` (Vercel)
- **Domaine propre** : penser à mettre à jour `public/robots.txt`, `public/sitemap.xml` et le
  `<link rel="canonical">`/`og:url` dans `index.html` avec la nouvelle URL.

## SEO — note sur les données structurées

Le JSON-LD `Restaurant` et les balises Open Graph sont écrits statiquement dans `index.html` (nécessaire pour que les scrapers sociaux, qui n'exécutent pas de JavaScript, les lisent de façon fiable). Ils dupliquent une partie des données de `restaurant.ts` : si les horaires, l'adresse ou le téléphone changent, penser à mettre à jour les deux endroits. L'image Open Graph (`og:image`, 1200×630) n'est pas encore renseignée car aucune photo réelle n'existe dans ce dépôt — voir `public/images/IMAGES.md`.

## Accessibilité et performance — décisions notables

- `prefers-reduced-motion: reduce` désactive Lenis, tous les ScrollTriggers et tous les parallax/pins ; le contenu reste intégralement visible et lisible immédiatement (testé en navigateur, voir rapport final).
- GSAP `ScrollTrigger` est importé dynamiquement (`src/utils/gsap.ts`) pour rester hors du bundle JS initial ; seul le Hero (au-dessus de la ligne de flottaison) charge de façon synchrone.
- `will-change` n'est posé qu'au moment où une animation scrubbée est réellement active (bascule via les callbacks `onToggle`/`onEnter` de ScrollTrigger), jamais en continu.
- Le curseur personnalisé ne remplace jamais l'indicateur de focus clavier : il est masqué dès qu'une navigation clavier est détectée, et `:focus-visible` reste stylé partout.

## Notes

Ce projet n'utilise aucun tracker, aucune analytics, aucune police Google chargée à distance (polices auto-hébergées en `woff2`) et aucune iframe tierce — pas de bandeau cookies nécessaire en l'état. Si des analytics devaient être ajoutées, voir `src/pages/Confidentialite.tsx` pour la mise à jour de la politique de confidentialité à faire en amont.
