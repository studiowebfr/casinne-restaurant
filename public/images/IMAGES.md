# Inventaire des images — Casinne

Aucune photographie n'est présente dans ce dépôt (voir règle §0.3 du brief : aucune image n'est fabriquée, et §1.3 : aucune photo du site officiel n'est réutilisée). Depuis le 2026-08-08, à la demande explicite de l'utilisateur, chaque emplacement est rendu par `<Illustration>` (`src/components/Illustration.tsx`) : des compositions génératives abstraites (gradients, formes organiques, traits gestuels) dans la palette du site — jamais figuratives, pour ne pas créer de fausses "photos" d'un restaurant réel non commanditaire de ce projet. Le composant `<PlaceholderImage>` reste disponible et documenté ci-dessous pour le jour où de vraies photographies seraient fournies.

## Procédure de remplacement

1. Faire produire/choisir la photographie réelle, cadrée au ratio indiqué.
2. Exporter trois variantes au chemin indiqué (même nom de base, trois extensions) :
   - `nom.avif` (qualité ~50, le plus léger)
   - `nom.webp` (qualité ~75)
   - `nom.jpg` (fallback, qualité ~80)
3. Déposer les trois fichiers dans le sous-dossier `public/images/...` correspondant.
4. Dans le composant concerné, remplacer `<PlaceholderImage src="/images/.../nom.jpg" ... />` par un `<picture>` :

```tsx
<picture>
  <source srcSet="/images/section/nom.avif" type="image/avif" />
  <source srcSet="/images/section/nom.webp" type="image/webp" />
  <img
    src="/images/section/nom.jpg"
    alt="Alt descriptif réel — reprendre celui déjà passé au placeholder"
    width={largeurCible}
    height={hauteurCible}
    loading="lazy" /* omettre uniquement pour le Hero */
    decoding="async"
  />
</picture>
```

`width`/`height` doivent rester ceux indiqués ci-dessous pour que CLS reste à 0 (ce sont déjà ceux utilisés par le placeholder).

## Inventaire complet

| Chemin | Sujet | Ratio | Dimensions cibles | Poids max | Priorité |
|---|---|---|---|---|---|
| `/images/hero/hero-main.jpg` | Plan large de la salle ou d'un geste signature, sert de fond au Hero | 3:4 (mobile) / 16:9 (desktop) | 2400×1350 | 180 Ko | **Haute — LCP, pas de lazy loading** |
| `/images/cuisine/geste-eplucher.jpg` | Geste macro : éplucher un légume | 1:1 | 1200×1200 | 120 Ko | Basse (lazy) |
| `/images/cuisine/geste-rissoler.jpg` | Geste macro : rissoler en cocotte | 1:1 | 1200×1200 | 120 Ko | Basse (lazy) |
| `/images/cuisine/geste-mijoter.jpg` | Geste macro : mijoter, vapeur visible | 1:1 | 1200×1200 | 120 Ko | Basse (lazy) |
| `/images/cuisine/geste-blanchir.jpg` | Geste macro : blanchir dans l'eau frémissante | 1:1 | 1200×1200 | 120 Ko | Basse (lazy) |
| `/images/cuisine/geste-rotir.jpg` | Geste macro : rôtir au four ou à la broche | 1:1 | 1200×1200 | 120 Ko | Basse (lazy) |
| `/images/produit/produit-layer-fond.jpg` | Composition éditoriale, couche arrière (grand angle, table/étal) | 3:2 | 1800×1200 | 150 Ko | Basse (lazy) |
| `/images/produit/produit-layer-milieu.jpg` | Composition éditoriale, couche intermédiaire (produit isolé) | 4:5 | 1200×1500 | 130 Ko | Basse (lazy) |
| `/images/produit/produit-layer-avant.jpg` | Composition éditoriale, couche avant (détail, texture) | 1:1 | 1000×1000 | 100 Ko | Basse (lazy) |
| `/images/tete-au-pied/produit-brut.jpg` | Produit brut avant préparation | 4:5 | 1600×2000 | 160 Ko | Basse (lazy) |
| `/images/tete-au-pied/preparation.jpg` | Étape de préparation en cuisine | 4:5 | 1600×2000 | 160 Ko | Basse (lazy) |
| `/images/tete-au-pied/assiette.jpg` | Assiette dressée, résultat final | 4:5 | 1600×2000 | 160 Ko | Basse (lazy) |
| `/images/vegetal/vegetal-composition.jpg` | Assiette végétarienne, composition principale | 4:5 | 1600×2000 | 150 Ko | Basse (lazy) |
| `/images/vegetal/vegetal-detail.jpg` | Détail macro d'un légume ou d'une texture végétale | 1:1 | 1200×1200 | 110 Ko | Basse (lazy) |
| `/images/cave/cave-etageres.jpg` | Étagères ou casiers à bouteilles en cave | 3:2 | 1800×1200 | 150 Ko | Basse (lazy) |
| `/images/cave/cave-service.jpg` | Service ou dégustation d'un vin | 4:5 | 1200×1500 | 130 Ko | Basse (lazy) |
| `/images/comptoir/verre.png` | Verre à cocktail vide, fond transparent | 1:1 | 800×800 | 60 Ko | Basse (lazy) |
| `/images/comptoir/glace.png` | Glaçons, fond transparent | 1:1 | 800×800 | 50 Ko | Basse (lazy) |
| `/images/comptoir/agrume.png` | Tranche/zeste d'agrume, fond transparent | 1:1 | 800×800 | 50 Ko | Basse (lazy) |
| `/images/comptoir/herbe.png` | Herbe aromatique, fond transparent | 1:1 | 800×800 | 50 Ko | Basse (lazy) |
| `/images/comptoir/texture.png` | Texture/mousse/fumée du cocktail, fond transparent | 1:1 | 800×800 | 50 Ko | Basse (lazy) |
| `/images/experience/salle.jpg` | Salle en service, plan large | 16:9 | 2400×1350 | 180 Ko | Basse (lazy, même si plein écran : sous la ligne de flottaison) |
| `/images/og/og-cover.jpg` | Image de partage réseaux sociaux (pas affichée sur le site) | 1200×630 fixe | 1200×630 | 200 Ko | N/A (chargée par les plateformes tierces, pas par le site) |

**Non concernés par ce système** : la section Location utilise une carte SVG stylisée (pas de photo, voir `src/sections/Location`) ; la section Intro est traitée en typographie pure, sans image, par choix éditorial (passerelle courte, cf. docs/DESIGN.md).

## Vidéo (optionnelle)

Si une vidéo de fond est ajoutée au Hero : `poster` obligatoire (réutiliser `hero-main.jpg`), chargement différé (`preload="none"`), retirée entièrement sur mobile et sous `prefers-reduced-motion: reduce` (l'image statique reste affichée). Aucune vidéo n'est présente dans ce dépôt à ce stade.
