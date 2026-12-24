# Système de design repris de monsieur-est-freelance.com

Relevé du 23/12/2026. On reprend le **langage visuel et le squelette** de la référence, avec les couleurs d'accent de Majed.
Aucun texte, photo, illustration, logo ou avis de la référence n'est repris. Rien n'est téléchargé depuis son serveur.

## Ce qui a été relevé sur la référence

| Élément | Valeur relevée |
|---|---|
| Fond, texte, cartes, filets | `#191919`, `#efefef`, `#232323`, `#3a3a3a` |
| Accents (aplats pleins) | vert `#D2F65A`, violet `#8F6BFF` |
| Titres | Lexend 800-900, capitales, interlettrage -0,03 à -0,04em, 2e ligne en accent |
| Corps, étiquettes, micro-texte | Inter, Pacifico (manuscrite), IBM Plex Mono en capitales |
| Boutons | Lexend 800 capitales, bord 2 px, rayon 6 px, ombre dure 5 px, rotation -1,5° / +1° |
| Cartes | angles vifs, aucune ombre floue |
| Conteneur, sections | 1400 px, `clamp(56px, 6.2vw, 96px)` |
| Icônes du menu | trait, 24 × 24, épaisseur 1,8, bouts ronds, affichées à 21 px |

## Ce qui est appliqué ici

| Élément | Valeur | Où |
|---|---|---|
| Accent principal | safran `#FFC83D` (texte sombre : 11,4) | `--color-accent` |
| Accent secondaire | bleu `#5B8CFF` (texte sombre : 5,6) | `--color-accent-2` |
| Fond, texte, cartes, filets | identiques au relevé | `app/tokens.css` |
| Polices | Lexend, Inter, Pacifico, IBM Plex Mono (OFL, auto-hébergées par `next/font`) | `app/layout.tsx` |
| Icônes | lucide-react, `strokeWidth={1.8}` : Home, Briefcase, Star, Pencil, GraduationCap, User | `components/Header.tsx` |

Paires écartées lors de l'essai (`design/essai-accents.html`) : corail + turquoise, jasmin + terracotta.

## Règles

- Un aplat d'accent porte toujours du texte sombre : classes `.on-a`, `.on-b`, `.on-light`.
- Deux accents au maximum par écran, jamais en dégradé.
- Les utilitaires Tailwind suivent les tokens : `ink` = texte clair, `white` et `cream` = surfaces sombres, `accent` = safran. `text-white` sur `bg-accent` donne donc du texte sombre.
- Rayons et ombres floues sont neutralisés dans `tailwind.config.ts`.
- Un titre de section : étiquette `.lab`, puis `h2` dont le `<span>` passe en accent.
- Rotation des boutons et des cadres photo annulée sous `prefers-reduced-motion`.

## Correspondance des sections de l'accueil

| Référence | Composant | Source des contenus |
|---|---|---|
| Hero à titre géant | `home/HeroXL` | `SITE`, `CERTIFICATIONS` |
| Bande de logos | `home/LogoBand` | `public/logos`, `CLIENT_LOGOS` |
| Presse + avis | `home/PressWall` | `PROOFS`, `CERTIFICATIONS` (pas d'avis Google) |
| Constat | `home/Constat` | `PAINS` |
| Citation | `home/QuoteBand` | `SITE.tagline` |
| Offres à prix affichés | `home/Offers` | prix : grille de la page Tarifs (H04) ; contenu : `PLANS` |
| Preuves chiffrées | `home/ProofRows` | `lib/cases.ts` (C02) |
| Expertises | `home/ExpertiseList` | `childrenOf("/services/")` |
| Ancrage local | `home/LocalAnchor` | `OFFICES`, encart Tunisie de H01 |
| Guide en accordéon | `home/GuideAccordion` | contenu de la page H03 |
| FAQ | `home/FaqSplit` | `FAQS` |
| Contact | `home/ContactXL` | `QuoteFormCard` |

Non repris : le quiz et la bulle flottante de prise de rendez-vous.
