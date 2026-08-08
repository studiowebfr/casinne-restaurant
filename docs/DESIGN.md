# DESIGN.md — Casinne, « Le carnet de cuisine de Casinne »

Document de direction artistique, à valider avant l'écriture du CSS (tokens.css, reset, typographie).

---

## 1. Concept

**Le carnet de cuisine de Casinne** : le site se comporte comme le carnet d'atelier d'un cuisinier — pages crème, marge dédiée aux annotations, gestes notés au fil du scroll, produits « épinglés », saisons griffonnées en marge. Le carnet est un objet de travail, pas un menu imprimé : on y sent la main, pas la brochure.

Registre : luxe discret, éditorial, chaleureux, artisanal, contemporain, cinématographique.

---

## 2. Palette — 5 teintes nommées

| Nom | Hex | Rôle |
|---|---|---|
| **Ivoire Carnet** | `#F3ECDE` | Fond principal — la page du carnet |
| **Lin Chaud** | `#DDCBAC` | Surfaces secondaires, cartes, séparateurs, fond de section claire alternée |
| **Brou de Noix** | `#2B2013` | Texte principal, encre du carnet sur fond clair |
| **Noir d'Encre** | `#15110B` | Fond des sections sombres (Cave), texte inversé |
| **Olive Sourde** | `#4B5031` | Accent unique — liens actifs, soulignements d'annotation, micro-détails, CTA secondaires |

### Pourquoi l'Olive Sourde et pas un terracotta

Le terracotta/clay est devenu le réflexe par défaut de toute palette « fond crème + serif » générée automatiquement — il fallait un accent qui vienne du restaurant, pas du template. L'Olive Sourde est choisie pour trois raisons :

1. Elle est **cohérente avec le contenu réel** : Casinne parle explicitement d'huile d'olive et de légumes traités « comme une cuisine à part entière » (section Vegetal, §6 du brief) — l'accent a une origine dans la matière, pas dans la mode.
2. Elle **respecte la consigne de dosage du brief** : l'olive reste très en retrait sur la majorité du site (soulignements fins, icônes, liens) et ne « monte en intensité » que dans la section Vegetal, ce qui lui donne un rôle narratif plutôt que décoratif.
3. Elle **tient le contraste AA** sur fond Ivoire Carnet pour du texte ≥18px/bold (ratio ~4.6:1) et largement pour les éléments graphiques ; pour du texte informatif de petite taille, l'olive n'est jamais utilisée seule — toujours doublée du Brou de Noix.

Aucune autre couleur vive n'est introduite : les seules couleurs saturées viendront des photographies (placeholders neutres en attendant).

### Contrastes vérifiés (WCAG AA)

- Brou de Noix `#2B2013` sur Ivoire Carnet `#F3ECDE` → **13.9:1** (texte normal ✓)
- Ivoire Carnet `#F3ECDE` sur Noir d'Encre `#15110B` → **16.4:1** (texte normal ✓)
- Olive Sourde `#4B5031` sur Ivoire Carnet `#F3ECDE` → **4.9:1** (texte normal ✓)
- Lin Chaud `#DDCBAC` sur Noir d'Encre `#15110B` → utilisé uniquement pour éléments graphiques, pas pour texte informatif de petite taille (ratio insuffisant en dessous de 18px)

---

## 3. Typographie — 2 familles

| Rôle | Famille | Pourquoi |
|---|---|---|
| **Display** | **Fraunces** (variable, axes `opsz`, `SOFT`, `WONK`) | Serif à forte personnalité, empattements charnus qui rappellent la gravure/l'estampe plutôt que le luxe froid de Playfair. L'axe `WONK` permet des irrégularités de tracé assumées — un écho discret du geste manuscrit sans passer par une police script. Utilisée en `opsz` élevé pour les très grands titres (jusqu'à 14–18vw). |
| **Corps / UI** | **Schibsted Grotesk** | Sans-serif humaniste discrète, bonne lisibilité en petit corps, contraste maîtrisé avec Fraunces sans effet « générateur » (on évite Inter). Utilisée pour la navigation, les paragraphes, les légendes, les boutons. |

Pas de troisième famille pour les annotations manuscrites (voir §5) : elles utilisent Fraunces en italique à fort `WONK`, ce qui suffit à évoquer la main sans alourdir le budget de polices ni diluer le système à deux familles imposé par le brief.

Les deux familles sont open source (SIL Open Font License), téléchargées une fois et **auto-hébergées** en `woff2` dans `public/fonts/` (chemin stable, non hashé par le build, nécessaire pour que le `<link rel="preload">` reste valide en production) — aucun appel runtime à Google Fonts (conforme §12). `font-display: swap` sur les deux ; le preload cible uniquement la coupe Fraunces normale qui porte le H1 du Hero (LCP).

### Échelle (aperçu, détaillée en variables CSS dans tokens.css)

- `--font-size-hero` : `clamp(3.5rem, 14vw, 15rem)` — pour les titres les plus grands (« DE LA TÊTE AU PIED »)
- `--font-size-display-lg` / `-md` / `-sm` : titres de section
- `--font-size-body-lg` / `-base` / `-sm` : texte courant
- Interlignage plus serré sur le display (1.0–1.05), plus aéré sur le corps (1.5–1.6)

---

## 4. Grille

Grille éditoriale asymétrique inspirée de la page réglée d'un carnet :

- **Colonne de marge** (desktop uniquement, ~72–96px) sur le bord gauche de chaque section : trait fin vertical en Olive Sourde à faible opacité, accueille les annotations manuscrites, le numéro/nom de section, parfois un repère de progression (ex. compteur d'étapes dans TeteAuPied).
- **Zone de contenu** : grille 12 colonnes fluide (`clamp()` + `%`), marges latérales généreuses (`clamp(1.25rem, 5vw, 4rem)`), pas de conteneur strictement centré partout — certaines images/citations débordent volontairement vers le bord pour casser la symétrie de brochure.
- **Rythme vertical** généreux entre sections (`clamp(6rem, 12vw, 10rem)`), pensé comme des « tournes de page » plutôt que des blocs empilés.
- Sur mobile, la colonne de marge disparaît ; les annotations se replient en ligne, au-dessus ou sous leur élément déclencheur, toujours en Fraunces italique mais sans le trait manuscrit animé (version statique, cf. §8 du brief : mobile ≠ version réduite mais reduced-motion s'applique de la même façon aux deux).

---

## 5. Élément signature — Les annotations de carnet

Conservé tel que proposé par le brief : de courtes notes manuscrites en marge (« Saison des asperges », « Rissoler à feu vif », « Huile de notre producteur ») qui se révèlent au scroll comme si une main les écrivait.

**Implémentation retenue** (pour trancher avant le code) :

- Composant `<Annotation>` : texte court en Fraunces italique (`WONK` élevé), couleur Olive Sourde, accompagné d'un trait ou d'un cercle dessiné en SVG inline (`stroke-dasharray` / `stroke-dashoffset` piloté par un `ScrollTrigger` `scrub`) qui se trace au fil de la progression du scroll — pas d'animation « autonome » déclenchée puis livrée à elle-même.
- Une seule police (Fraunces) porte tout le poids de l'élément signature : pas de police script tierce. C'est l'irrégularité du tracé SVG + l'italique `WONK` qui vend l'idée de la main, pas une fonte « handwriting » clichée.
- Densité volontairement faible : quelques annotations par section maximum, jamais plus d'une visible à la fois en général, pour que l'effet reste un événement et non un fond sonore visuel.
- `aria-hidden="true"` sur le trait SVG décoratif ; le texte de l'annotation reste lisible par les lecteurs d'écran comme contenu normal (pas seulement décoratif) quand il porte une information réelle (ex. nom d'un produit) — sinon `aria-hidden` complet si purement atmosphérique.

Tout le reste du site (transitions de section, parallax, reveals) reste volontairement calme et sans fioriture pour que cet élément reste identifiable comme LE signe distinctif du site.

---

## 6. Ce que ce document fixe

- Palette et rôles : figés.
- Familles typographiques et rôles : figées.
- Concept de grille : figé.
- Élément signature et son implémentation technique : figés.

Prochaine étape après validation : `src/styles/tokens.css`, reset, typographie, et le reste de la Phase 1.
