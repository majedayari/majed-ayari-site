# DESIGN.md — tokens extraits de seancoburn.com (designmd.me, page unique, 28/11/2026)

Usage : référence de style uniquement. Aucun texte, photo, logo client ni témoignage de la source n'est repris.

## Principes
- Navy profond = autorité (nav, footer, bouton secondaire). Rouge = CTA principal uniquement. Vert = liens, hover, focus.
- Titres Poppins 700 à interlettrage négatif (jamais ramené à 0). Corps Roboto 18 px / 1,6.
- Alternance blanc / navy en bandes pleine largeur, contenu contraint à 1080 px, padding-x 20 px.
- Ombres à 2 couches (bord serré + flou large décalé). Pas d'ombre sur les fonds. Pas de pill (rayon max 16 px).
- Hover : translateY(-1px) + ombre renforcée, pas de scale.

## Tokens
```
colors:    primary #182334 | accent #CF2E2E | link #539B63 | canvas #FFFFFF | ink #212121 | body-muted #C9D1DC
           (accent-1 #F5A623 : sans rôle, ne pas utiliser)
borders:   card rgba(24,35,52,.09) | input rgba(24,35,52,.32) -> focus #539B63 + halo 0 0 0 4px (vert teinté)

typography:
  display    Poppins 48/1.06 700  ls -1.34px   (mobile 32, tablette 39-43)
  heading-md Poppins 34/1.14 700  ls -0.95px
  heading-sm Poppins 24/1.12 700  ls -0.67px
  heading-xs Poppins 16/1.12 600  ls -0.08px
  body-lg    Roboto 19/1.6 400    ls -0.09px
  body-md    Roboto 18/1.6 400
  body-sm    Poppins 17/1.6 500   ls -0.17px
  body-xs    Roboto 16/1.6 | caption 14/1.6
  button     Roboto 18/1.6 600    ls 0.09px
  nav        Roboto 15.5/1.6 500 | label 15/1.6 500

spacing:   4 8 12 16 20 24 28 32 36 40
rounded:   none 0 | xs 6 (boutons) | sm 12 (inputs, logo) | md 16 (cartes) | lg 20 | xl 22
shadows:
  sm  0 1px 2px rgba(24,35,52,.05), 0 12px 32px -12px rgba(24,35,52,.16)        (cartes)
  lg  0 2px 4px rgba(24,35,52,.04), 0 24px 48px -16px rgba(24,35,52,.28)        (hover)
  btn-accent 0 1px 2px rgba(24,35,52,.12), 0 6px 16px -8px rgba(207,46,46,.55)
  btn-navy   0 1px 2px rgba(24,35,52,.12), 0 6px 16px -8px rgba(24,35,52,.60)
  card-hover 0 2px 4px rgba(24,35,52,.12), 0 12px 24px -10px rgba(207,46,46,.60)
zIndex:    base 2 | dropdown 50 | sticky 100
layout:    max-width 1080 | 7 colonnes >=1280 | 2 colonnes 768-1279 | 1 colonne mobile | section padding-x 20
```

## Composants
- **Bouton primaire** : fond accent, texte blanc, Roboto 18/600, padding 16.2 × 28.8, rayon 6, hauteur ~56, ombre btn-accent, focus outline 2px navy. Petit : 15 px, padding 11 × 20, hauteur 41,5.
- **Bouton secondaire** : fond navy, même gabarit, ombre btn-navy.
- **Carte (avis)** : fond blanc, bordure 1px card, rayon 16, padding 16, ombre sm, hover -1px + card-hover.
- **Input** : blanc, bordure input, rayon 12, focus vert + halo.
- **Nav** : blanc, hauteur ~45, liens 15,5/500, hover vert ; hamburger sous 1280 px.
- **Lien** : vert, souligné au hover.

## Blocs de la home (structure, pas le contenu)
1. Hero 2 colonnes : H1 display + sous-titre + citation d'avis (étoiles, nom, société) + CTA ; photo à droite sur cercle teinté menthe.
2. Bande de logos clients (carrés 150 px, niveaux de gris).
3. Intro « travailler en direct » : H2 + paragraphe + CTA ; photo à côté.
4. Trois bénéfices en cartes (titre + court paragraphe) + CTA.
5. Grille de services (liens vers pages service).
6. CTA final #book (réservation d'appel) puis footer navy.

## Lacunes connues
États disabled/erreur/succès, dark mode, animations et page service non extraits ; à mesurer via navigateur si besoin.
