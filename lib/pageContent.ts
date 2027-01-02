import { formatPrice } from "@/lib/currency";
// Contenu rédigé des pages services et formations (gabarit PageSections).
// Entités : extraites des concurrents tunisiens (majed-ayari-structure/entites/, 13/10/2026).
// Règle : aucun fait inventé. Tout ce que Majed doit fournir ou confirmer est marqué « [À COMPLÉTER : …] » ou « [À CONFIRMER : …] ».
// Une page qui contient encore un marqueur ne peut pas être publiée (voir assertNoPlaceholders, appelé par PageTemplate).

import { DIAGNOSTIC_STEPS, FORMULES, GBP, GOOGLE_REVIEWS, ICPS } from "@/lib/data";

export type Block =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "steps"; items: { title: string; text: string }[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "link"; text: string; href: string }
  /** Avis de la fiche Google (lib/data.ts), avec leur source : rendu par components/Reviews.tsx. */
  | { type: "reviews" }
  /** Graphique ou visuel : fichier de public/, dimensions réelles, légende qui dit d'où viennent les chiffres. */
  | { type: "figure"; src: string; alt: string; width: number; height: number; caption?: string };

export type Section = {
  id: string;
  h2: string;
  blocks: Block[];
  /** ID d'une USP de lib/data.ts reliée à cette section : une pastille « Ce qui me distingue » s'affiche si l'USP est prouvée. */
  usp?: string;
};

export type PageContent = {
  /** Méta description de la page (160 caractères au plus). Absente : la réponse directe est utilisée. */
  meta?: string;
  /** Date de publication (AAAA-MM-JJ) d'un article : affichée avec l'auteur et reprise dans le JSON-LD. */
  published?: string;
  /** Réponse directe sous le H1 (snippet / citation IA). */
  answer: string;
  sections: Section[];
  faq: { q: string; a: string }[];
  cta: { title: string; text: string; label: string };
};

const MARKER = /\[À (COMPLÉTER|CONFIRMER)[^\]]*\]/g;

export const CONTENT: Record<string, PageContent> = {
  // ───────── R-C02 · Arnaques d'agences marketing ─────────
  "R-C02": {
    "published": "2027-01-02",
    "meta": "Arnaques d'agences marketing : sept signaux avant de signer, du référencement garanti sur Google au site web et au compte publicitaire confisqués.",
    "answer": "Avant de signer avec une agence marketing, trois signaux doivent vous alerter en premier : un référencement garanti en première place sur Google, des comptes ouverts au nom de l'agence, un contrat long sans clause de sortie. Aucun ne prouve une arnaque ou une escroquerie, mais chacun justifie une question écrite. Ce guide en détaille sept.",
    "sections": [
      {
        "id": "comment-reconnaitre-une-arnaque-d-agence",
        "h2": "Comment reconnaître une arnaque d'agence marketing ?",
        "blocks": [
          {
            "type": "p",
            "text": "Une arnaque se reconnaît à ce que l'agence refuse d'écrire, à commencer par le propriétaire des comptes et les conditions de sortie. Le tableau liste sept signaux d'alerte et la question à poser pour chacun."
          },
          {
            "type": "table",
            "head": [
              "Signal d'alerte",
              "Ce que vous entendez",
              "Ce que vous demandez par écrit"
            ],
            "rows": [
              [
                "Résultat garanti",
                "« Première place sur Google en trois mois »",
                "La liste des travaux livrés chaque mois"
              ],
              [
                "Compte publicitaire au nom de l'agence",
                "« Nous créons tout pour vous »",
                "Un compte à votre nom, où l'agence est ajoutée comme utilisateur"
              ],
              [
                "Budget et honoraires mélangés",
                "« Un forfait tout compris »",
                "Le montant payé à Google et les honoraires, sur deux lignes"
              ],
              [
                "Site web sans accès",
                "« Nous gérons la technique »",
                "Un accès administrateur à votre nom"
              ],
              [
                "Contrat long",
                "« 24 mois, c'est la norme »",
                "La durée, le préavis et ce qui vous est remis à la fin"
              ],
              [
                "Rapport invérifiable",
                "« 300 conversions ce mois-ci »",
                "L'accès en lecture aux comptes et la liste des actions comptées"
              ],
              [
                "Pression pour signer",
                "« L'offre expire ce soir »",
                "Le devis par e-mail et une semaine de réflexion"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Un seul signal ne suffit pas à juger. J'emploie « arnaque » au sens courant : un service vendu sur une promesse intenable ou un contrat qui vous enferme. L'escroquerie est un délit, que seul un juge peut constater."
          }
        ]
      },
      {
        "id": "une-agence-peut-elle-garantir-la-premier",
        "h2": "Une agence peut-elle garantir la première place sur Google ?",
        "blocks": [
          {
            "type": "p",
            "text": "Non, aucune agence ne peut garantir la première place sur Google. Google classe les sites avec ses propres systèmes, et il le dit lui-même : « Personne ne peut garantir la première position dans les résultats de recherche Google. » Sa page d'aide ajoute un conseil : si un référenceur vous garantit la première place, « trouvez quelqu'un d'autre »."
          },
          {
            "type": "figure",
            "src": "/preuves/arnaques-agences/google-garantie-premiere-position.webp",
            "alt": "Capture de la documentation de Google sur le référencement : « Personne ne peut garantir la première position dans les résultats de recherche Google »",
            "width": 780,
            "height": 110,
            "caption": "Documentation Google Search Central, page « Avez-vous besoin d'un référenceur ? », capture du 2 janvier 2027."
          },
          {
            "type": "link",
            "text": "Lire la page de Google sur le choix d'un référenceur",
            "href": "https://developers.google.com/search/docs/fundamentals/do-i-need-seo?hl=fr"
          },
          {
            "type": "p",
            "text": "Quand une agence promet la première place, la garantie peut tenir sur un détail : elle porte sur le nom de votre marque, ou sur une recherche que personne ne tape. Demandez toujours sur quelles recherches porte l'engagement."
          },
          {
            "type": "p",
            "text": "La règle vaut aussi pour la publicité. Le règlement de Google Ads sur les tiers interdit aux agences de « garantir les meilleurs emplacements sur Google » et de se dire affiliées à Google (règlement consulté le 2 janvier 2027)."
          },
          {
            "type": "figure",
            "src": "/preuves/arnaques-agences/google-ads-reglement-tiers-pratiques-interdites.webp",
            "alt": "Capture du règlement Google Ads sur les tiers : une agence marketing ne peut ni se dire affiliée à Google ni garantir les meilleurs emplacements sur Google pour la publicité de ses clients",
            "width": 780,
            "height": 460,
            "caption": "Règlement Google concernant les tiers, rubrique « Pratiques interdites », capture du 2 janvier 2027."
          },
          {
            "type": "link",
            "text": "Lire le règlement de Google Ads concernant les tiers",
            "href": "https://support.google.com/adspolicy/answer/6086450?hl=fr"
          },
          {
            "type": "p",
            "text": "Une agence sérieuse s'engage sur son travail, pas sur le classement : un audit, un nombre de pages corrigées, un nombre d'articles de blog, un rapport mensuel. Elle vous remet cette liste par écrit avant la première facture, avec sa stratégie de référencement."
          }
        ]
      },
      {
        "id": "a-qui-appartiennent-le-site-web-et-les-c",
        "h2": "À qui appartiennent le site web et les comptes publicitaires ?",
        "blocks": [
          {
            "type": "p",
            "text": "Le contrat dit à qui appartiennent le site web et les comptes publicitaires. En pratique, celui dont le nom figure sur le compte en garde le contrôle. Vérifiez donc ce nom avant de signer. Cinq éléments doivent être à votre nom :"
          },
          {
            "type": "list",
            "items": [
              "le nom de domaine, enregistré à votre nom chez le bureau d'enregistrement ;",
              "l'hébergement, payé avec votre moyen de paiement ;",
              "le back-office du site web, avec un compte administrateur à votre nom ;",
              "le compte publicitaire, par exemple Google Ads ou le gestionnaire de publicités de Meta ;",
              "les comptes de mesure, par exemple Google Analytics et Search Console."
            ]
          },
          {
            "type": "figure",
            "src": "/preuves/arnaques-agences/site-web-comptes-publicitaires-a-votre-nom.svg",
            "alt": "Schéma : nom de domaine, hébergement, back-office du site web, compte publicitaire et comptes de mesure restent à votre nom, l'agence marketing reçoit au plus un accès retirable",
            "width": 960,
            "height": 420,
            "caption": "Les cinq éléments à garder à votre nom, et l'accès à donner à l'agence."
          },
          {
            "type": "p",
            "text": "Vous ne détenez vraiment votre site web qu'avec le back-office, le nom de domaine et l'hébergement. Sur WordPress, ouvrez le menu « Comptes » : votre adresse e-mail doit porter le rôle « Administrateur ». WordPress est un logiciel libre. Un site WordPress passe donc d'un prestataire à un autre sans être refait, à condition d'avoir cet accès, une sauvegarde des fichiers et de la base de données, et les licences du thème et des extensions payantes."
          },
          {
            "type": "p",
            "text": "Pour la publicité, regardez qui paie Google. Si l'agence paie avec sa carte et vous refacture, vous ne voyez le montant réel dépensé que si vous avez accès au compte. Le règlement de Google Ads sur les tiers impose notamment trois obligations aux agences :"
          },
          {
            "type": "list",
            "items": [
              "indiquer le montant exact facturé par Google, hors frais de l'agence, quand elles communiquent les coûts ;",
              "signaler par écrit l'existence de frais de gestion avant la première vente, et en porter le montant sur les factures ;",
              "communiquer le numéro client du compte Google Ads à l'annonceur qui le demande."
            ]
          },
          {
            "type": "figure",
            "src": "/preuves/arnaques-agences/google-ads-reglement-tiers-frais-de-gestion.webp",
            "alt": "Capture du règlement Google Ads sur les tiers : l'agence informe son client par écrit des frais de gestion de la publicité avant la première vente",
            "width": 780,
            "height": 185,
            "caption": "Règlement Google concernant les tiers, rubrique « Frais de gestion », capture du 2 janvier 2027."
          },
          {
            "type": "p",
            "text": "Ce règlement exige aussi un compte distinct pour chaque annonceur. Il ne dit pas à qui appartient le compte. C'est votre contrat qui le dit. Faites-y écrire que le compte publicitaire, son historique et ses audiences vous reviennent à la fin de la mission."
          }
        ]
      },
      {
        "id": "que-faire-si-une-agence-refuse-de-rendre",
        "h2": "Que faire si une agence refuse de rendre les accès ?",
        "blocks": [
          {
            "type": "p",
            "text": "Si une agence bloque le back-office ou un compte, demandez les accès par écrit et datez votre demande. Un e-mail suffit pour commencer. Procédez ensuite dans cet ordre :"
          },
          {
            "type": "steps",
            "items": [
              {
                "title": "Relisez le contrat",
                "text": "Cherchez les mots « propriété », « restitution » et « réversibilité »."
              },
              {
                "title": "Vérifiez le nom de domaine",
                "text": "S'il est enregistré à votre nom, vous pouvez demander au bureau d'enregistrement de vous en redonner l'accès, après vérification de votre identité."
              },
              {
                "title": "Demandez le numéro client Google Ads",
                "text": "Le règlement de Google oblige l'agence à vous le communiquer, et ce numéro vous permet de contacter Google directement."
              },
              {
                "title": "Exportez ce qui vous reste accessible",
                "text": "Gardez les rapports, les factures et la liste des pages du site."
              },
              {
                "title": "Signalez l'agence à Google",
                "text": "La page du règlement propose un formulaire pour signaler un tiers qui ne le respecte pas."
              },
              {
                "title": "Consultez un avocat si l'agence refuse toujours",
                "text": "Il dira si le litige relève du contrat ou du pénal."
              }
            ]
          },
          {
            "type": "p",
            "text": "Un compte publicitaire perdu se recrée. Son historique ne se recrée pas : les audiences et les données de conversion restent dans l'ancien compte. Cette perte a un coût, mais elle ne doit pas vous retenir chez un prestataire qui vous bloque."
          }
        ]
      },
      {
        "id": "quelles-clauses-verifier-dans-le-contrat",
        "h2": "Quelles clauses vérifier dans le contrat d'une agence ?",
        "blocks": [
          {
            "type": "p",
            "text": "Vérifiez cinq clauses dans le contrat : la durée, la reconduction, le préavis, la propriété et la remise des accès."
          },
          {
            "type": "list",
            "items": [
              "La durée indique pendant combien de mois vous payez, même sans résultat.",
              "La reconduction indique si le contrat repart seul pour la même durée.",
              "Le préavis indique combien de jours avant l'échéance vous devez écrire.",
              "La propriété indique à qui reviennent le site web, les textes et les comptes.",
              "La remise des accès indique ce que l'agence vous transmet à la fin, et sous quel délai."
            ]
          },
          {
            "type": "p",
            "text": "Un contrat de 24 mois vous piège s'il ne prévoit aucune sortie et si le site web reste à l'agence quand vous arrêtez de payer. Lisez aussi les frais de sortie : certains contrats facturent la « cession » du site que vous avez déjà payé chaque mois."
          }
        ]
      },
      {
        "id": "un-prix-tres-bas-est-il-un-signe-d-arnaq",
        "h2": "Un prix très bas est-il un signe d'arnaque ?",
        "blocks": [
          {
            "type": "p",
            "text": "Non, un prix bas n'est pas un signe d'arnaque à lui seul. Il le devient quand le devis ne dit pas ce qui est livré. En Tunisie, le prix d'entrée médian d'un forfait SEO est de 650 dinars par mois chez sept prestataires, d'après mon relevé du 1er janvier 2027. Devant un forfait affiché au tiers de ce prix, demandez ce qui est retiré."
          },
          {
            "type": "p",
            "text": "Demandez le détail : le nombre de pages et d'articles de blog, puis l'origine des liens. Mon guide des prix commente un devis fictif ligne par ligne."
          },
          {
            "type": "link",
            "text": "Lire le guide des prix du SEO en Tunisie",
            "href": "/ressources/seo/prix-seo/"
          }
        ]
      },
      {
        "id": "comment-verifier-les-resultats-annonces-",
        "h2": "Comment vérifier les résultats annoncés par une agence ?",
        "blocks": [
          {
            "type": "p",
            "text": "Vérifiez les résultats dans les comptes eux-mêmes, pas dans le rapport. Demandez un accès en lecture, puis posez une question : quelles actions comptez-vous comme des conversions ? Deux comptes que j'ai analysés montrent pourquoi. Les clients restent anonymes."
          },
          {
            "type": "p",
            "text": "Le premier appartient à une entreprise de services qui a des succursales. En mars 2026, Google Ads y affichait 301 conversions. Le compte n'avait reçu que 34 formulaires. Les 267 autres étaient des visites en magasin estimées par Google, dont 262 comptées après le simple affichage d'une annonce, sans clic. Le chiffre n'était pas inventé, mais il ne mesurait pas ce que le lecteur du rapport croyait."
          },
          {
            "type": "figure",
            "src": "/preuves/conversions-faussees/capture-google-ads-mars-2026.webp",
            "alt": "Capture Google Ads de mars 2026 : 301 conversions affichées pour la publicité d'une entreprise de services, dont 262 comptées après affichage d'une annonce",
            "width": 1568,
            "height": 462,
            "caption": "Éditeur de rapports Google Ads, du 1er au 31 mars 2026. Client anonymisé à sa demande : noms des campagnes floutés."
          },
          {
            "type": "link",
            "text": "Lire l'étude de cas : 301 conversions affichées, 34 formulaires",
            "href": "/etudes-de-cas/conversions-faussees-google-ads/"
          },
          {
            "type": "p",
            "text": "Le second appartient à une autre entreprise de services. En octobre 2026, son logiciel de suivi des clients a enregistré 303 formulaires. Google Analytics 4 en montrait 208. Pour les seules annonces Google, le logiciel en comptait 183 et la balise Google Ads 199. GA4 n'en attribuait que 136 à la publicité Google."
          },
          {
            "type": "figure",
            "src": "/preuves/conversions-ga4-google-ads/ga4-generate-lead-par-source.webp",
            "alt": "Capture Google Analytics 4 d'octobre 2026 : 208 événements clés generate_lead, dont 136 pour google / cpc, la publicité Google",
            "width": 753,
            "height": 342,
            "caption": "GA4, rapport « Acquisition de trafic », événement clé generate_lead, du 1er au 31 octobre 2026."
          },
          {
            "type": "link",
            "text": "Comprendre les écarts entre GA4 et Google Ads",
            "href": "/ressources/mesure/conversions-ga4-google-ads/"
          },
          {
            "type": "p",
            "text": "Aucun de ces deux comptes n'est une arnaque. Ils prouvent qu'un chiffre de « conversions » ne vaut rien sans sa définition. Comparez toujours le rapport avec vos propres demandes reçues, par e-mail et par téléphone. Méfiez-vous aussi des résultats portés par les recherches sur votre marque. Ces clients vous connaissaient déjà."
          }
        ]
      },
      {
        "id": "quelles-questions-poser-avant-de-signer-",
        "h2": "Quelles questions poser avant de signer avec une agence ?",
        "blocks": [
          {
            "type": "p",
            "text": "Posez dix questions par écrit avant de signer. Copiez cette liste dans un e-mail :"
          },
          {
            "type": "list",
            "items": [
              "Quels travaux livrez-vous chaque mois ?",
              "Sur quoi vous engagez-vous, et sur quoi ne vous engagez-vous pas ?",
              "À quel nom sont créés le compte publicitaire et les comptes de mesure ?",
              "Qui paie Google ou Meta, et avec quel moyen de paiement ?",
              "Vos honoraires sont-ils séparés du budget publicitaire sur la facture ?",
              "Aurai-je un accès administrateur au site web et aux comptes ?",
              "Quelle est la durée du contrat, et comment se renouvelle-t-il ?",
              "Quel préavis dois-je respecter pour arrêter ?",
              "Que me remettez-vous à la fin de la mission ?",
              "Quelles actions comptez-vous comme des conversions dans vos rapports ?"
            ]
          },
          {
            "type": "p",
            "text": "Une agence de marketing digital sérieuse répond à ces dix questions sans difficulté. Un refus de répondre par écrit est le signal le plus net de cette page."
          },
          {
            "type": "p",
            "text": "La pression pour signer en est un autre. Google interdit aux agences d'exercer une pression excessive sur un annonceur pour l'inciter à s'inscrire. Une offre qui expire le soir même est une raison d'attendre."
          }
        ]
      },
      {
        "id": "travailler-avec-un-prestataire-en-tunisi",
        "h2": "Travailler avec un prestataire en Tunisie est-il risqué ?",
        "blocks": [
          {
            "type": "p",
            "text": "Travailler avec un prestataire en Tunisie n'est pas un risque en soi. Les signaux d'alerte sont les mêmes qu'avec une agence de votre pays, à commencer par la garantie de résultat et les comptes confisqués. La distance ajoute deux précautions. Demandez un devis écrit et une facture au nom d'une entreprise identifiable, avec son matricule fiscal. Gardez ensuite tous les comptes à votre nom, puisque vous ne pourrez pas passer au bureau du prestataire. J'écris ce guide depuis Hammamet, où je travaille seul."
          }
        ]
      },
      {
        "id": "comment-je-travaille-et-quand-ce-n-est-p",
        "h2": "Comment je travaille, et quand ce n'est pas pour vous",
        "blocks": [
          {
            "type": "p",
            "text": "Voici ce que j'applique sur les comptes, la garantie, le devis et la durée :"
          },
          {
            "type": "list",
            "items": [
              "Je laisse les comptes au nom du client : Google Ads, Google Analytics, Search Console et Tag Manager. Aucune campagne ne tourne sur un compte qui m'appartient.",
              "Je travaille comme utilisateur ajouté par le client. Il peut retirer mes accès à tout moment et garde l'historique, les audiences et les réglages.",
              "Mes clients paient Google avec leur propre carte. Le budget publicitaire ne passe pas par moi.",
              "Je ne garantis aucune position sur Google, ni aucun délai de résultat.",
              "Je n'audite un compte Google Ads qu'en lecture seule, sans rien y modifier.",
              "Je remets un devis écrit avant tout engagement.",
              "Je demande 3 mois minimum sur les accompagnements mensuels. L'audit est sans engagement de durée."
            ]
          },
          {
            "type": "link",
            "text": "Voir ma méthode",
            "href": "/methode/"
          },
          {
            "type": "p",
            "text": "Ce cadre a deux limites. Je suis consultant et je travaille seul : si vous cherchez une équipe qui produit aussi les visuels et anime plusieurs réseaux sociaux en parallèle, une agence vous conviendra mieux. Et si vous préférez qu'un prestataire ouvre et paie les comptes à votre place, ma façon de travailler ne vous conviendra pas."
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Comment savoir si mon compte Google Ads est à mon nom ?",
        "a": "Connectez-vous à Google Ads avec votre propre adresse e-mail, puis ouvrez « Accès et sécurité » dans le menu d'administration. Votre adresse doit y figurer avec le niveau « Administrateur ». Regardez aussi les comptes administrateur associés : si celui de l'agence est déclaré propriétaire, elle peut retirer vos accès. Si vous ne pouvez pas vous connecter du tout, vous n'avez aucun contrôle sur le compte."
      },
      {
        "q": "Une agence peut-elle garder mon site si j'arrête de payer ?",
        "a": "Une agence peut en général couper votre site web à la fin du contrat si celui-ci prévoit une location. Les textes et les photos que vous avez fournis, et un nom de domaine enregistré à votre nom restent à vous, sauf clause contraire. Si le contrat prévoit une vente, demandez la remise des fichiers et des accès. En cas de refus, un avocat dira ce que le contrat vous donne. Faites écrire avant de signer ce qui se passe le jour où vous arrêtez."
      },
      {
        "q": "Le badge Google Partner protège-t-il d'une arnaque ?",
        "a": "Non, le badge Google Partner ne protège pas d'une arnaque : il indique que l'agence remplit les critères d'un programme de Google. Il ne dit rien de votre contrat ni du propriétaire de vos comptes. Google interdit d'ailleurs d'afficher ce badge sans y être autorisé."
      },
      {
        "q": "Une garantie « satisfait ou remboursé » est-elle fiable ?",
        "a": "Une garantie « satisfait ou remboursé » n'a de valeur que si le contrat définit le résultat, la façon de le mesurer et le délai du remboursement. Une garantie sur « la première page de Google » sans liste de recherches n'engage l'agence à rien."
      }
    ],
    "cta": {
      "title": "Un doute sur une proposition ?",
      "text": "Le diagnostic est gratuit : un appel de 30 minutes, puis un compte rendu écrit avec trois priorités, envoyé sous 48 heures.",
      "label": "Réserver le diagnostic gratuit"
    }
  },
  // ───────── fin R-C02 ─────────
  // ───────── R-A06 · Campagnes Black Friday ─────────
  "R-A06": {
    "published": "2027-01-01",
    "meta": "Préparer ses campagnes Black Friday 2027 : calendrier daté, calcul du budget, réglages Google Ads et Meta Ads, et les chiffres réels d'une boutique en ligne.",
    "answer": "Préparez vos campagnes Black Friday dès la fin août, pour le vendredi 26 novembre 2027. Fixez d'abord l'offre et la marge, vérifiez le suivi des achats en octobre, puis lancez la campagne au plus tard le 8 novembre. Dans la boutique analysée ici, les achats ont grimpé dès le lundi 23 novembre 2026.",
    "sections": [
      {
        "id": "que-se-passe-t-il-vraiment-pendant-le-bl",
        "h2": "Que se passe-t-il vraiment pendant le Black Friday ?",
        "blocks": [
          {
            "type": "p",
            "text": "La publicité Meta Ads peut devenir plus chère, et pourtant le coût par achat peut baisser. Dans une boutique de cosmétiques en ligne que j'ai suivie en novembre 2026, le prix de 1 000 affichages, appelé CPM, est passé de 6,04 à 15,41 $. La boutique proposait un code promo de 15 %. Le client reste anonyme."
          },
          {
            "type": "p",
            "text": "Le tableau porte sur une seule campagne, créée en juillet. Les montants sont dans la monnaie du compte."
          },
          {
            "type": "table",
            "head": [
              "Même campagne Meta Ads",
              "2 au 8 novembre",
              "27 au 30 novembre"
            ],
            "rows": [
              [
                "Dépense par jour",
                "148 $",
                "96 $"
              ],
              [
                "CPM",
                "6,04 $",
                "15,41 $"
              ],
              [
                "Achats attribués par Meta, pour 100 clics",
                "3,4",
                "9,8"
              ],
              [
                "Coût par achat",
                "13,08 $",
                "6,72 $"
              ]
            ]
          },
          {
            "type": "figure",
            "src": "/preuves/black-friday/capture-meta-ads-meme-campagne.webp",
            "alt": "Captures du Gestionnaire de publicités Meta : la même campagne du 2 au 8 novembre puis du 27 au 30 novembre 2026, avec la dépense, le CPM et les achats",
            "width": 1164,
            "height": 314,
            "caption": "Montage de deux captures du Gestionnaire de publicités Meta, même campagne sur deux périodes. Nom de la campagne masqué, état « désactivé » au jour de la capture."
          },
          {
            "type": "p",
            "text": "Lisez ces chiffres avec quatre réserves :"
          },
          {
            "type": "list",
            "items": [
              "Les achats sont ceux que Meta s'attribue. Ils peuvent suivre une simple vue, sans clic, et je ne les ai pas rapprochés des commandes.",
              "La campagne dépensait 35 % de moins par jour pendant le second relevé.",
              "Sur tout le compte, la baisse du coût par achat est plus faible : de 13,90 à 10,29 $.",
              "Le code promo et la période ont joué ensemble, et je ne peux pas séparer leurs effets."
            ]
          },
          {
            "type": "figure",
            "src": "/preuves/black-friday/achats-cpm-par-jour-novembre-2026.svg",
            "alt": "Graphique : achats attribués par Meta chaque jour à toute la boutique et CPM d'une campagne permanente, du 16 novembre au 6 décembre 2026",
            "width": 960,
            "height": 560,
            "caption": "Achats de tout le compte et CPM de la campagne permanente, relevés dans Meta Ads."
          },
          {
            "type": "p",
            "text": "Les achats passent de 19 par jour la semaine précédente à 61 dès le lundi 23 novembre. Le vendredi en compte 88. Le mardi 1er décembre, il n'en reste que 16."
          }
        ]
      },
      {
        "id": "le-black-friday-vaut-il-le-coup-pour-vot",
        "h2": "Le Black Friday vaut-il le coup pour votre boutique ?",
        "blocks": [
          {
            "type": "p",
            "text": "Le Black Friday n'a pas le même effet partout. Dans une boutique d'outillage que j'ai aussi analysée, le pic est resté modeste : environ 34 achats en ligne attribués à Google Ads le vendredi 27 novembre 2026, contre 22 par jour du 1er au 14 novembre. Le mardi 1er décembre, elle en comptait 36."
          },
          {
            "type": "p",
            "text": "Passez votre tour si vous êtes dans l'un de ces cas :"
          },
          {
            "type": "list",
            "items": [
              "Votre marge ne supporte pas le rabais et le coût de la publicité.",
              "Votre stock ne couvre pas une semaine de ventes nettement plus forte.",
              "Votre suivi des achats n'est pas fiable.",
              "Votre clientèle achète par besoin, pas parce que le prix baisse."
            ]
          }
        ]
      },
      {
        "id": "quand-commencer-a-preparer-ses-campagnes",
        "h2": "Quand commencer à préparer ses campagnes ?",
        "blocks": [
          {
            "type": "p",
            "text": "La préparation commence trois mois avant le premier jour du prix réduit, parce que les prix de cette période servent à calculer le prix barré en Tunisie. Pour une offre du 26 novembre 2027, comptez à partir du 26 août. Pour une offre avancée au lundi 22 novembre, comptez à partir du 22 août. Hors règle de prix, les dates du tableau sont mes recommandations."
          },
          {
            "type": "table",
            "head": [
              "Période",
              "À faire"
            ],
            "rows": [
              [
                "Fin août",
                "Noter les prix pratiqués, éviter les petites promotions qui abaissent le prix de référence"
              ],
              [
                "Septembre",
                "Choisir l'offre, calculer la marge, commander le stock"
              ],
              [
                "Octobre",
                "Passer une commande test, vérifier qu'elle apparaît dans Google Ads et Meta Ads, finir les changements d'enchères"
              ],
              [
                "1er au 8 novembre",
                "Lancer la campagne au prix normal, préparer la page et les annonces de l'offre"
              ],
              [
                "9 au 21 novembre",
                "Monter les budgets par étapes, faire valider les annonces de l'offre"
              ],
              [
                "22 au 29 novembre",
                "Activer l'offre à la date choisie, surveiller le stock et le coût par achat, éviter les grosses hausses de budget"
              ],
              [
                "30 novembre et 1er décembre",
                "Retirer l'offre, puis baisser les budgets"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Le Cyber Monday tombe le lundi 29 novembre 2027. Google examine la plupart des annonces en un jour ouvré. Gardez tout de même une semaine de marge pour un refus."
          },
          {
            "type": "link",
            "text": "Délais d'examen des annonces (aide Google Ads)",
            "href": "https://support.google.com/google-ads/answer/1722120?hl=fr"
          }
        ]
      },
      {
        "id": "quel-budget-prevoir-pour-le-black-friday",
        "h2": "Quel budget prévoir pour le Black Friday ?",
        "blocks": [
          {
            "type": "p",
            "text": "Le budget se calcule à partir de la marge qui reste après le rabais, pas à partir du budget habituel. Prenons un exemple fictif, hors taxes, sans frais de paiement ni retours : un panier de 120 dinars avec 72 dinars de coûts."
          },
          {
            "type": "table",
            "head": [
              "Exemple fictif",
              "Sans rabais",
              "Avec 15 % de rabais"
            ],
            "rows": [
              [
                "Prix payé",
                "120 dinars",
                "102 dinars"
              ],
              [
                "Coûts du produit et de la livraison",
                "72 dinars",
                "72 dinars"
              ],
              [
                "Coût maximal d'un achat, sans rien gagner",
                "48 dinars",
                "30 dinars"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Un rabais de 15 % retire ici 37,5 % de la marge, et le coût par achat acceptable baisse d'autant."
          },
          {
            "type": "p",
            "text": "Le calcul tient ensuite en trois étapes :"
          },
          {
            "type": "steps",
            "items": [
              {
                "title": "Fixez le coût par achat",
                "text": "Retirez de la marge restante le bénéfice que vous voulez garder."
              },
              {
                "title": "Estimez les ventes possibles",
                "text": "Partez du stock disponible et de vos ventes de novembre dernier."
              },
              {
                "title": "Multipliez les deux",
                "text": "Le résultat est le plafond de dépense pour toute la période."
              }
            ]
          },
          {
            "type": "p",
            "text": "Montez ensuite les budgets par étapes de 20 à 30 %, en commençant une à deux semaines avant. Cette fourchette est un repère prudent, pas une règle de Google ou de Meta."
          }
        ]
      },
      {
        "id": "comment-regler-google-ads-pour-le-black-",
        "h2": "Comment régler Google Ads pour le Black Friday ?",
        "blocks": [
          {
            "type": "p",
            "text": "Google Ads demande surtout de la stabilité avant le pic. Par prudence, terminez tout changement de stratégie d'enchères quatre semaines avant, soit fin octobre."
          },
          {
            "type": "p",
            "text": "Vérifiez ces quatre points :"
          },
          {
            "type": "list",
            "items": [
              "Comptez uniquement les vrais achats comme conversions principales.",
              "Séparez les recherches de votre marque des autres, sinon vos fidèles gonflent les résultats.",
              "Assouplissez un peu l'objectif de ROAS ou de CPA si les annonces ne dépensent plus leur budget.",
              "Ajoutez l'offre et ses dates dans les annonces."
            ]
          },
          {
            "type": "p",
            "text": "L'ajustement de saisonnalité prévient Google Ads d'une hausse attendue du taux de conversion. Google le réserve aux variations majeures et le juge idéal pour 1 à 7 jours. Les enchères intelligentes tiennent déjà compte des événements saisonniers. Je ne l'utiliserais donc pas par réflexe, surtout sans chiffres de l'année précédente."
          },
          {
            "type": "link",
            "text": "Ajustements de saisonnalité (aide Google Ads)",
            "href": "https://support.google.com/google-ads/answer/10369906?hl=fr"
          },
          {
            "type": "link",
            "text": "Pourquoi votre Google Ads dépense sans convertir",
            "href": "/ressources/google-ads/zero-conversion/"
          }
        ]
      },
      {
        "id": "faut-il-creer-une-campagne-meta-ads-spec",
        "h2": "Faut-il créer une campagne Meta Ads spéciale Black Friday ?",
        "blocks": [
          {
            "type": "p",
            "text": "Une campagne spéciale peut compléter vos campagnes déjà actives, mais elle ne les remplace pas. Dans la boutique de cosmétiques, deux campagnes Black Friday ont été créées le mardi 24 novembre au soir. Du 23 au 30 novembre, elles ont apporté 117 achats sur 477, soit un quart."
          },
          {
            "type": "table",
            "head": [
              "23 au 30 novembre 2026",
              "Dépense",
              "Achats",
              "Coût par achat"
            ],
            "rows": [
              [
                "2 campagnes Black Friday",
                "956 $",
                "117",
                "8,17 $"
              ],
              [
                "5 campagnes déjà actives",
                "2 379 $",
                "360",
                "6,61 $"
              ]
            ]
          },
          {
            "type": "p",
            "text": "La comparaison a une limite : les nouvelles campagnes n'ont pas tourné le lundi ni la journée du mardi."
          },
          {
            "type": "p",
            "text": "Ces campagnes avaient moins de trois jours le vendredi matin. Meta indique qu'un ensemble de publicités sort de sa phase d'apprentissage après environ 50 résultats en une semaine. L'ajout d'une annonce relance cette phase, et une forte hausse de budget peut la relancer aussi. C'est pourquoi je conseille un lancement au plus tard le 8 novembre, puis un seul ajout des annonces de l'offre, avant le 22."
          },
          {
            "type": "link",
            "text": "Phase d'apprentissage (aide Meta)",
            "href": "https://www.facebook.com/business/help/112167992830700"
          },
          {
            "type": "link",
            "text": "Modifications importantes et apprentissage (aide Meta)",
            "href": "https://www.facebook.com/business/help/316478108955072"
          },
          {
            "type": "p",
            "text": "Le même compte fait l'objet d'une étude de cas sur le choix de l'objectif de campagne."
          },
          {
            "type": "link",
            "text": "Étude de cas Meta Ads : Trafic ou Ventes",
            "href": "/etudes-de-cas/meta-ads-trafic-ou-ventes/"
          }
        ]
      },
      {
        "id": "quelles-regles-de-prix-respecter-en-tuni",
        "h2": "Quelles règles de prix respecter en Tunisie et en France ?",
        "blocks": [
          {
            "type": "p",
            "text": "En Tunisie, le prix barré d'une promotion est le plus bas prix pratiqué pendant les trois mois précédents. En France, la règle porte sur 30 jours."
          },
          {
            "type": "table",
            "head": [
              "Pays",
              "Prix de référence",
              "Texte"
            ],
            "rows": [
              [
                "Tunisie",
                "Le plus bas prix pratiqué pendant les trois mois précédents",
                "Loi n° 98-40, article 21"
              ],
              [
                "France",
                "Le plus bas prix pratiqué pendant les 30 jours précédents",
                "Code de la consommation, article L. 112-1-1"
              ]
            ]
          },
          {
            "type": "p",
            "text": "La loi prévoit des exceptions. En Tunisie, elles visent les produits qui se détériorent vite et le lancement d'un nouveau produit."
          },
          {
            "type": "p",
            "text": "La loi n° 98-40 encadre aussi vos annonces :"
          },
          {
            "type": "list",
            "items": [
              "Indiquez la réduction, les produits concernés, la date de début et la période de la promotion.",
              "Affichez l'ancien prix barré à côté du nouveau, ou les mentions « ancien prix » et « nouveau prix ».",
              "Évitez les fourchettes : « de 20 à 50 % » est interdit.",
              "Prévoyez assez de stock pour satisfaire la demande pendant toute la période."
            ]
          },
          {
            "type": "p",
            "text": "Enfin, les promotions sont interdites pendant les soldes et les 40 jours qui les précèdent."
          },
          {
            "type": "p",
            "text": "Ce délai compte si vous prolongez l'offre en décembre. Pour des soldes d'hiver ouverts le 15 janvier 2027, la période interdite commençait le 6 décembre 2026. Vérifiez la date des prochains soldes avant d'annoncer une prolongation. Je ne suis pas juriste : en cas de doute, demandez au ministère du Commerce."
          },
          {
            "type": "link",
            "text": "Loi n° 98-40, les promotions (Jurisite Tunisie)",
            "href": "https://www.jurisitetunisie.com/tunisie/codes/vente/ven1015.htm"
          },
          {
            "type": "link",
            "text": "Loi n° 98-40, les annonces de réduction (Jurisite Tunisie)",
            "href": "https://www.jurisitetunisie.com/tunisie/codes/vente/ven1020.htm"
          },
          {
            "type": "link",
            "text": "Article L. 112-1-1 du Code de la consommation (Légifrance)",
            "href": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044549592/"
          }
        ]
      },
      {
        "id": "que-faire-pendant-le-week-end-et-apres",
        "h2": "Que faire pendant le week-end et après ?",
        "blocks": [
          {
            "type": "p",
            "text": "Pendant le week-end, surveillez le stock, le paiement et le coût par achat. Arrêtez l'annonce d'un produit épuisé."
          },
          {
            "type": "p",
            "text": "Pour la boutique de cosmétiques, j'ai recommandé des hausses de budget et un collègue les a appliquées. Le vendredi à 14 h 30, sept ensembles de publicités déjà actifs sont passés de 216 à 299 $ par jour au total. Le mardi 1er décembre au matin, leur budget est redescendu à 181 $. Meta a attribué 16 achats sur cette journée."
          },
          {
            "type": "p",
            "text": "Cette hausse de 38 %, faite le vendredi même, dépasse l'étape de 20 à 30 % que je conseille plus haut. Je ne peux pas dire ce qu'elle a apporté : le meilleur jour avait déjà commencé. En 2027, je la placerais avant le lundi 22 novembre."
          },
          {
            "type": "p",
            "text": "Après le Black Friday, baissez les budgets dès la fin de l'offre et notez vos chiffres jour par jour : CPM, achats, coût par achat, stock restant. Ils serviront de base pour 2028. Comparez aussi les achats annoncés par Meta et Google Ads avec vos vraies commandes."
          },
          {
            "type": "link",
            "text": "Vérifier vos conversions dans GA4 et Google Ads",
            "href": "/ressources/mesure/conversions-ga4-google-ads/"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Quelle est la date du Black Friday 2027 ?",
        "a": "Le Black Friday 2027 tombe le vendredi 26 novembre. Le Cyber Monday suit le lundi 29 novembre."
      },
      {
        "q": "Le Black Friday fait-il partie des soldes en Tunisie ?",
        "a": "Non, le Black Friday n'est pas une période officielle de soldes en Tunisie. Une offre limitée dans le temps suit les règles des promotions de la loi n° 98-40."
      },
      {
        "q": "Peut-on préparer le Black Friday au dernier moment ?",
        "a": "Oui, en gardant vos campagnes actives. Ajoutez les annonces de l'offre en une seule fois et montez les budgets par étapes, au lieu de tout recréer trois jours avant."
      },
      {
        "q": "Faut-il choisir Google Ads ou Meta Ads pour le Black Friday ?",
        "a": "Google Ads répond aux personnes qui cherchent déjà votre produit. Meta Ads fait découvrir l'offre à celles qui ne la cherchent pas. Avec un petit budget, gardez le canal qui vous apporte déjà des ventes."
      }
    ],
    "cta": {
      "title": "Préparer votre prochain Black Friday",
      "text": "Le diagnostic de 30 minutes est gratuit. Nous regardons votre marge, votre suivi des achats et vos campagnes actives, et je vous envoie un compte rendu écrit sous 48 heures.",
      "label": "Réserver un diagnostic"
    }
  },
  // ───────── fin R-A06 ─────────
  // ───────── R-S01 · Prix du SEO ─────────
  "R-S01": {
    "published": "2027-01-01",
    "meta": "Prix du SEO en Tunisie : sept tarifs de référencement relevés le 1er janvier 2027, de 349 à 900 dinars par mois, et l'effet du site et de la concurrence.",
    "answer": "Le SEO, ou référencement naturel, coûte 650 dinars par mois en Tunisie : c'est le prix d'entrée médian de sept prestataires, relevé le 1er janvier 2027. Mon audit coûte 500 à 1 500 DT et mon accompagnement 600 à 2 000 DT par mois, hors taxes. L'écart dépend surtout du travail compris.",
    "sections": [
      {
        "id": "combien-coute-le-seo-en-tunisie",
        "h2": "Combien coûte le SEO en Tunisie ?",
        "blocks": [
          {
            "type": "p",
            "text": "Un forfait SEO démarre entre 349 et 900 dinars par mois chez les sept prestataires du tableau. J'ai lu leurs pages publiques le 1er janvier 2027. Chaque nom mène à la page source. Les prix d'AlphaZed, d'Energiedin et de DCB concernent des formules de SEO local. SEORank vend aussi un forfait limité à la fiche Google, dès 300 dinars."
          },
          {
            "type": "table",
            "head": [
              "Prestataire",
              "Prix d'entrée par mois",
              "Ce que ce prix comprend",
              "Engagement affiché"
            ],
            "rows": [
              [
                "[SEORank](https://seorank.tn/tarifs/)",
                "349 dinars",
                "5 mots-clés suivis, 5 pages optimisées, un contenu tous les deux mois",
                "6 mois"
              ],
              [
                "[E-Skills](https://eskills.agency/fr/news/referencement-naturel-seo-en-tunisie-prix-methode-et-delais-reels)",
                "500 dinars",
                "Selon les travaux à faire",
                "Non indiqué"
              ],
              [
                "[DigiFive](https://digifive.tn/)",
                "600 dinars",
                "2 à 4 articles et 5 à 12 backlinks par mois, SEO local",
                "6 mois"
              ],
              [
                "[AlphaZed](https://alphazed.eu/agence-seo-tunisie/)",
                "650 dinars",
                "Audit technique, 10 mots-clés locaux, fiche Google Maps, rapport mensuel",
                "Au mois, préavis de 15 jours"
              ],
              [
                "[Energiedin](https://www.energiedin.com/fr-tn/tarif-seo/)",
                "650 dinars",
                "SEO local : fiche Google, pages de services, 2 contenus par mois",
                "Pas de contrat de 12 mois ; 6 mois recommandés"
              ],
              [
                "[Visibilité 24](https://www.web-visibilite-24.com/pack-prix-tarifs-referencement-seo-tunisie-paris-france/)",
                "850 dinars",
                "Audit technique, optimisation de toutes les pages, netlinking, un article de blog",
                "12 mois"
              ],
              [
                "[DCB](https://dcbag.net/guides/prix-seo-tunisie-agence)",
                "900 dinars",
                "SEO local : fiche d'établissement, pages par ville, contenu, suivi",
                "Non indiqué"
              ]
            ]
          },
          {
            "type": "p",
            "text": "E-Skills, AlphaZed et DCB ne précisent pas, sur les pages lues, si leur prix est hors taxes. Les quatre autres prix sont hors taxes. Pour un lecteur en France, 1 000 dinars valent environ 300 euros, au taux arrondi de ce site."
          },
          {
            "type": "p",
            "text": "Ce relevé a deux limites. Il ne compte que des prestataires qui affichent un prix et que j'ai trouvés sur Google. Je suis aussi leur concurrent : je compare des prix et des contenus, pas la qualité de leur travail."
          },
          {
            "type": "p",
            "text": "Les formules supérieures montent plus haut : 949 dinars chez SEORank, 1 400 chez Visibilité 24, 2 800 chez AlphaZed et jusqu'à 4 500 chez Energiedin pour l'export et le e-commerce. SEORank et Visibilité 24 proposent aussi une formule sur devis."
          }
        ]
      },
      {
        "id": "quel-montant-comparer-entre-deux-forfait",
        "h2": "Quel montant comparer entre deux forfaits SEO ?",
        "blocks": [
          {
            "type": "p",
            "text": "Comparez le prix mensuel multiplié par la durée d'engagement : c'est la somme sur laquelle vous vous engagez. L'ordre du tableau précédent change alors."
          },
          {
            "type": "table",
            "head": [
              "Prestataire",
              "Calcul",
              "Montant minimum engagé"
            ],
            "rows": [
              [
                "AlphaZed",
                "650 dinars, au mois",
                "650 dinars"
              ],
              [
                "Majed Ayari",
                "600 dinars sur 3 mois",
                "1 800 dinars"
              ],
              [
                "SEORank",
                "349 dinars sur 6 mois",
                "2 094 dinars"
              ],
              [
                "DigiFive",
                "600 dinars sur 6 mois",
                "3 600 dinars"
              ],
              [
                "Visibilité 24",
                "850 dinars sur 12 mois",
                "10 200 dinars"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Ces montants partent du prix d'entrée et de l'engagement affichés. E-Skills et DCB n'y figurent pas, faute de durée indiquée. Energiedin non plus : l'agence recommande 6 mois, sans annoncer de minimum obligatoire."
          },
          {
            "type": "p",
            "text": "Je demande un engagement de 3 mois minimum. Une durée courte n'accélère pas les résultats : elle vous laisse partir plus tôt si le travail ne vous convient pas."
          }
        ]
      },
      {
        "id": "faut-il-un-audit-un-forfait-mensuel-ou-u",
        "h2": "Faut-il un audit, un forfait mensuel ou une journée ?",
        "blocks": [
          {
            "type": "p",
            "text": "Le bon format dépend de la personne qui fera les corrections sur votre site. Un audit suffit si vous avez un développeur et un rédacteur. Sans eux, ses recommandations risquent de ne jamais être appliquées."
          },
          {
            "type": "table",
            "head": [
              "Format",
              "Mon prix hors taxes",
              "Quand le choisir"
            ],
            "rows": [
              [
                "Audit SEO",
                "500 à 1 500 DT, une fois",
                "Quelqu'un chez vous peut appliquer les corrections"
              ],
              [
                "Accompagnement",
                "600 à 2 000 DT par mois, 3 mois minimum",
                "Personne chez vous ne peut le faire"
              ],
              [
                "Mission ponctuelle",
                "500 DT par jour",
                "Un chantier précis, par exemple une migration ou une refonte"
              ]
            ]
          },
          {
            "type": "link",
            "text": "Voir le contenu de l'audit et de l'accompagnement SEO",
            "href": "/services/seo/"
          }
        ]
      },
      {
        "id": "pourquoi-le-prix-du-seo-change-t-il-selo",
        "h2": "Pourquoi le prix du SEO change-t-il selon le site et la concurrence ?",
        "blocks": [
          {
            "type": "p",
            "text": "Le prix du SEO suit la quantité de travail, et trois critères la déterminent dans mes devis. Ils font passer un audit de 500 à 1 500 DT, et un accompagnement de 600 à 2 000 DT par mois."
          },
          {
            "type": "list",
            "items": [
              "Le nombre de pages : un site de 20 pages se lit page par page, un site de 2 000 pages demande un tri par modèle de page.",
              "Les langues : chaque version, par exemple le français et l'arabe, a ses propres textes et ses propres recherches à étudier.",
              "La boutique en ligne : les catégories, les filtres et les fiches produits créent beaucoup de pages proches les unes des autres."
            ]
          },
          {
            "type": "p",
            "text": "La concurrence augmente aussi le prix du SEO chez certains prestataires. Visibilité 24 fixe ainsi ses trois formules à prix affiché : 850 dinars pour une concurrence faible, 1 100 pour une moyenne, 1 400 pour une forte."
          },
          {
            "type": "p",
            "text": "L'état technique de votre site web conditionne le coût de départ : si Google ne peut pas lire certaines pages, il faut les réparer avant d'écrire du nouveau contenu."
          },
          {
            "type": "p",
            "text": "Les backlinks, c'est-à-dire les liens d'autres sites vers le vôtre, justifient une part du coût, car obtenir un lien dans la presse ou chez un partenaire demande des échanges, un par un."
          }
        ]
      },
      {
        "id": "que-comprend-mon-forfait-a-600-dt-par-mo",
        "h2": "Que comprend mon forfait à 600 DT par mois ?",
        "blocks": [
          {
            "type": "p",
            "text": "Mon forfait à 600 DT comprend l'optimisation de pages, la rédaction d'articles et la recherche de backlinks. J'y ajoute les liens entre vos pages, les données structurées, un rapport commenté et un appel chaque mois."
          },
          {
            "type": "p",
            "text": "Mon devis indique le nombre de pages, d'articles et de liens, avant tout engagement. Je ne publie pas de quantité standard ici, parce qu'elle dépend des trois critères ci-dessus."
          },
          {
            "type": "p",
            "text": "Pour les liens, je vise vos partenaires et la presse, sans achat de liens douteux. Je ne garantis aucune position sur Google et je n'annonce pas de délai de résultat."
          },
          {
            "type": "link",
            "text": "Comparer tous mes tarifs",
            "href": "/tarifs/"
          }
        ]
      },
      {
        "id": "une-offre-seo-pas-chere-est-elle-un-pieg",
        "h2": "Une offre SEO pas chère est-elle un piège ?",
        "blocks": [
          {
            "type": "p",
            "text": "Une offre SEO pas chère devient un piège quand elle promet plus de travail que le prix n'en paie. Un petit prix reste honnête si le contenu est petit et écrit : cinq pages, un article, un rapport."
          },
          {
            "type": "p",
            "text": "Voici un devis fictif. Je l'ai composé pour montrer ma façon de lire une offre ; il ne vient d'aucun prestataire réel. Prix : 250 DT par mois, sur 12 mois."
          },
          {
            "type": "table",
            "head": [
              "Ligne du devis fictif",
              "Ce qui m'alerte",
              "La question à poser"
            ],
            "rows": [
              [
                "« Première page Google garantie »",
                "Personne ne contrôle le classement de Google",
                "Sur quelles recherches, et que se passe-t-il en cas d'échec ?"
              ],
              [
                "« 50 backlinks par mois »",
                "Aucun site n'est nommé",
                "Quels sites, et ces liens sont-ils achetés ?"
              ],
              [
                "« 10 articles par mois »",
                "25 DT par article, si rien d'autre n'est fait",
                "Qui écrit, et qui relit ?"
              ],
              [
                "« Optimisation complète du site »",
                "Aucune page n'est citée",
                "Quelles pages, et quels changements ?"
              ],
              [
                "« Rapport de positions »",
                "Il ne dit pas combien de clients vous contactent",
                "Verrai-je aussi les appels et les formulaires reçus ?"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Google met aussi en garde contre les garanties : personne ne peut promettre la première position. L'achat de liens destinés à améliorer un classement enfreint les règles de Google contre le spam."
          },
          {
            "type": "link",
            "text": "Google : faut-il faire appel à un référenceur ?",
            "href": "https://developers.google.com/search/docs/fundamentals/do-i-need-seo?hl=fr"
          },
          {
            "type": "link",
            "text": "Google : les règles contre le spam",
            "href": "https://developers.google.com/search/docs/essentials/spam-policies?hl=fr"
          }
        ]
      },
      {
        "id": "que-doit-contenir-un-devis-seo",
        "h2": "Que doit contenir un devis SEO ?",
        "blocks": [
          {
            "type": "p",
            "text": "Un devis SEO doit contenir des quantités, des noms et des dates. Sans eux, vous ne pouvez ni comparer deux offres, ni vérifier le travail fait. Cherchez ces sept points :"
          },
          {
            "type": "list",
            "items": [
              "Le nombre de pages à optimiser, avec leur adresse",
              "Le nombre d'articles, avec le nom de la personne qui les écrit",
              "Le type de sites visés pour les backlinks, avec le budget prévu",
              "La durée d'engagement, avec les conditions d'arrêt",
              "Le prix hors taxes, avec la TVA de 19 % pour une entreprise en Tunisie",
              "Le propriétaire des comptes, comme la Search Console et Google Analytics : ce doit être vous",
              "Le contenu du rapport, avec les demandes reçues en plus des clics"
            ]
          }
        ]
      },
      {
        "id": "combien-coute-un-consultant-seo-en-franc",
        "h2": "Combien coûte un consultant SEO en France ?",
        "blocks": [
          {
            "type": "p",
            "text": "Un consultant SEO expérimenté coûte en moyenne 498 euros par jour en France, selon le baromètre de la plateforme Malt lu le 1er janvier 2027. La moyenne va de 282 euros pour un débutant à 576 euros au-delà de 15 ans d'expérience."
          },
          {
            "type": "p",
            "text": "En agence, La Fabrique du Net estime un suivi continu entre 800 et 1 700 euros hors taxes par mois. Ce calcul part de 2 917 budgets déclarés par des agences et leurs clients."
          },
          {
            "type": "link",
            "text": "Baromètre Malt des consultants SEO",
            "href": "https://www.malt.fr/t/barometre-tarifs/marketing/consultant-seo"
          },
          {
            "type": "link",
            "text": "La Fabrique du Net : tarifs des agences SEO",
            "href": "https://www.lafabriquedunet.fr/agences/pages/agences-seo/tarifs"
          },
          {
            "type": "p",
            "text": "Ma journée coûte 500 DT. Pour une entreprise française, je facture en euros et sans taxe. Le prix seul ne suffit pas à juger la qualité. Demandez un résultat daté et sa source."
          },
          {
            "type": "link",
            "text": "Voir mon résultat mesuré sur un site français",
            "href": "/etudes-de-cas/seo-habilitation-electrique/"
          }
        ]
      },
      {
        "id": "quand-le-seo-n-est-il-pas-pour-vous",
        "h2": "Quand le SEO n'est-il pas pour vous ?",
        "blocks": [
          {
            "type": "p",
            "text": "Le SEO n'est pas pour vous si vous avez besoin de clients ce mois-ci. Je n'annonce aucun délai, parce que Google décide seul. La publicité répond mieux à une urgence."
          },
          {
            "type": "link",
            "text": "Lire le guide Google Ads en Tunisie",
            "href": "/ressources/google-ads/"
          },
          {
            "type": "p",
            "text": "Il ne convient pas non plus si personne ne cherche ce que vous vendez. Demandez le nombre de recherches par mois avant de signer."
          },
          {
            "type": "p",
            "text": "Pour savoir si la dépense se justifie, divisez le prix mensuel par votre marge sur un client. Avec 600 DT par mois et 200 DT de marge, il faut trois clients de plus chaque mois pour couvrir le forfait. Si ce nombre vous paraît hors d'atteinte, gardez votre argent."
          },
          {
            "type": "p",
            "text": "Une petite entreprise locale peut aussi commencer seule. Google estime qu'elle peut probablement faire elle-même la plus grande partie du travail."
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Est-ce que le SEO est payant ?",
        "a": "Apparaître dans les résultats naturels de Google est gratuit : Google ne vend pas ces places. Vous payez le travail sur votre site, fait par vous, un salarié ou un prestataire."
      },
      {
        "q": "Combien coûte un audit SEO ?",
        "a": "Mon audit SEO coûte 500 à 1 500 DT hors taxes, selon le nombre de pages, les langues et la présence d'une boutique en ligne. Il est rendu en une semaine, avec un plan d'action classé par priorité."
      },
      {
        "q": "Le SEO se paie-t-il une fois ou tous les mois ?",
        "a": "Un audit ou une migration SEO se paie une fois. Un accompagnement se paie chaque mois, parce que les contenus, les liens et les corrections s'ajoutent au fil du temps."
      },
      {
        "q": "Le diagnostic gratuit remplace-t-il un audit ?",
        "a": "Le diagnostic gratuit ne remplace pas un audit : c'est un appel de 30 minutes, suivi d'un compte rendu écrit avec trois priorités sous 48 heures. L'audit examine tout le site et il est payant."
      }
    ],
    "cta": {
      "title": "Obtenir un prix pour votre site",
      "text": "Donnez-moi trois informations : le nombre de pages, les langues et la présence ou non d'une boutique en ligne. Le diagnostic de 30 minutes est gratuit, et vous recevez un compte rendu écrit sous 48 heures.",
      "label": "Demander mon diagnostic gratuit"
    }
  },
  // ───────── fin R-S01 ─────────
  // ───────── R-00 · Hub Ressources ─────────
  "R-00": {
    "meta": "Guides marketing digital pour les entreprises en Tunisie : coût d'un clic Google Ads, paiement, conversions à vérifier et trois études de cas chiffrées.",
    "answer": "Ces guides marketing digital aident une entreprise en Tunisie à lancer Google Ads, à comparer des prix SEO et à compter ses vraies demandes. Vous trouverez ici sept guides et trois études de cas, avec des chiffres datés. Commencez par la ligne du tableau qui décrit votre problème.",
    "sections": [
      {
        "id": "quel-guide-lire-selon-votre-probleme",
        "h2": "Quel guide lire selon votre problème ?",
        "blocks": [
          {
            "type": "p",
            "text": "Chaque guide répond à un problème précis et se lit seul."
          },
          {
            "type": "table",
            "head": [
              "Votre problème",
              "À lire"
            ],
            "rows": [
              [
                "Je n'ai jamais fait de publicité sur Google",
                "[Guide Google Ads en Tunisie](/ressources/google-ads/), 12 min"
              ],
              [
                "Ma carte est refusée ou plafonnée",
                "[Payer Google Ads depuis la Tunisie](/ressources/google-ads/payer-google-ads-depuis-la-tunisie/), 9 min"
              ],
              [
                "Google Ads dépense, personne ne me contacte",
                "[Google Ads sans conversion](/ressources/google-ads/zero-conversion/), 8 min"
              ],
              [
                "Mes outils n'affichent pas le même chiffre",
                "[Conversions GA4 et Google Ads](/ressources/mesure/conversions-ga4-google-ads/), 10 min"
              ],
              [
                "Je prépare une promotion ou le Black Friday",
                "[Campagnes Black Friday](/ressources/google-ads/campagnes-black-friday/), 8 min"
              ],
              [
                "Je compare des devis SEO",
                "[Prix du SEO en Tunisie](/ressources/seo/prix-seo/), 8 min"
              ],
              [
                "Une agence me propose un contrat",
                "[Arnaques d'agences marketing](/ressources/choisir/arnaques-agences-marketing/), 10 min"
              ]
            ]
          }
        ]
      },
      {
        "id": "comment-lancer-et-payer-google-ads-en-tu",
        "h2": "Comment lancer et payer Google Ads en Tunisie ?",
        "blocks": [
          {
            "type": "p",
            "text": "Pour lancer Google Ads en Tunisie, il faut un budget de test et une carte que Google accepte. Deux guides couvrent ces points."
          },
          {
            "type": "p",
            "text": "Le guide Google Ads donne le coût moyen d'un clic sur neuf recherches faites en Tunisie, de 0,06 dollar pour « climatiseur tunisie » à 1,43 dollar pour « création site web tunisie » (relevé du 31 décembre 2026). Il explique ensuite le calcul du budget et les huit étapes d'une première campagne."
          },
          {
            "type": "link",
            "text": "Lire le guide Google Ads en Tunisie",
            "href": "/ressources/google-ads/"
          },
          {
            "type": "p",
            "text": "Le deuxième guide traite du paiement. La Banque Centrale de Tunisie plafonne la carte technologique, la carte prévue pour les achats en ligne à l'étranger, à 10 000 dinars par an pour une société. Le guide cite les circulaires et liste les questions à poser à votre banque."
          },
          {
            "type": "link",
            "text": "Payer Google Ads depuis la Tunisie",
            "href": "/ressources/google-ads/payer-google-ads-depuis-la-tunisie/"
          }
        ]
      },
      {
        "id": "que-faire-quand-la-publicite-ne-rapporte",
        "h2": "Que faire quand la publicité ne rapporte rien ?",
        "blocks": [
          {
            "type": "p",
            "text": "Vérifiez d'abord ce que vos outils comptent, avant de changer vos annonces. Une demande peut arriver sans être comptée, et un simple clic compte parfois comme une demande."
          },
          {
            "type": "p",
            "text": "Le guide « Google Ads sans conversion » part d'un compte réel : 183 clics et 0 conversion du 1er au 29 décembre 2026. Il donne l'ordre des contrôles et le nombre de clics à attendre avant de s'inquiéter."
          },
          {
            "type": "link",
            "text": "Google Ads dépense sans convertir : les causes à vérifier",
            "href": "/ressources/google-ads/zero-conversion/"
          },
          {
            "type": "p",
            "text": "Le guide sur les conversions compare Google Analytics 4 (GA4), l'outil de statistiques de Google, avec Google Ads. Pour le même formulaire, en octobre 2026, la balise de Google Ads comptait 199 conversions, et l'import depuis GA4 en comptait 143. La liste des demandes reçues par l'entreprise a servi à les départager."
          },
          {
            "type": "link",
            "text": "Comparer les conversions GA4 et Google Ads",
            "href": "/ressources/mesure/conversions-ga4-google-ads/"
          }
        ]
      },
      {
        "id": "combien-coute-le-seo-en-tunisie",
        "h2": "Combien coûte le SEO en Tunisie ?",
        "blocks": [
          {
            "type": "p",
            "text": "Un forfait SEO démarre entre 349 et 900 dinars par mois chez les sept prestataires relevés le 1er janvier 2027. Le guide montre ce que chaque prix comprend, la durée d'engagement et la façon de lire un devis."
          },
          {
            "type": "link",
            "text": "Comparer les prix du SEO en Tunisie",
            "href": "/ressources/seo/prix-seo/"
          }
        ]
      },
      {
        "id": "ou-trouver-des-etudes-de-cas-chiffrees",
        "h2": "Où trouver des études de cas chiffrées ?",
        "blocks": [
          {
            "type": "p",
            "text": "Trois études de cas chiffrées sont en ligne sur ce site. Chacune donne la période, les captures ou les sources, et les limites du résultat."
          },
          {
            "type": "list",
            "items": [
              "Google Ads, mars 2026 : 301 conversions affichées, dont 34 formulaires seulement.",
              "Meta Ads, juillet 2026 : deux objectifs de campagne comparés, avec un coût par achat après un clic presque quatre fois plus bas pour l'objectif Ventes, sur de petits volumes.",
              "SEO, de septembre 2025 à septembre 2026 : 63 % de clics Google en plus pour un site de formation."
            ]
          },
          {
            "type": "link",
            "text": "Conversions Google Ads faussées",
            "href": "/etudes-de-cas/conversions-faussees-google-ads/"
          },
          {
            "type": "link",
            "text": "Meta Ads : objectif Trafic ou Ventes",
            "href": "/etudes-de-cas/meta-ads-trafic-ou-ventes/"
          },
          {
            "type": "link",
            "text": "SEO : un site de formation sur un an",
            "href": "/etudes-de-cas/seo-habilitation-electrique/"
          }
        ]
      },
      {
        "id": "d-ou-viennent-les-chiffres-de-ces-guides",
        "h2": "D'où viennent les chiffres de ces guides ?",
        "blocks": [
          {
            "type": "p",
            "text": "Les chiffres viennent des comptes que j'ai analysés et de sources publiques. Côté comptes : Google Ads, Meta Ads, Google Analytics, Search Console et les demandes reçues par l'entreprise. Côté public : les prix du clic estimés par Google et relevés avec l'outil DataForSEO, les pages d'aide de Google et de Meta, et les circulaires de la Banque Centrale de Tunisie. Les clients restent anonymes, sauf accord de leur part."
          },
          {
            "type": "p",
            "text": "Un compte ne représente pas tout un secteur, et les réglages de Google changent. Regardez la date de publication en haut du guide avant d'appliquer un conseil."
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Ces guides sont-ils gratuits ?",
        "a": "Oui, les sept guides et les trois études de cas se lisent gratuitement, sans inscription et sans laisser d'adresse e-mail."
      },
      {
        "q": "Par quel guide commencer quand on débute ?",
        "a": "Commencez par le guide Google Ads si vos clients cherchent déjà votre service sur Google. Il indique aussi les cas où la publicité sur Google ne convient pas, par exemple un produit que personne ne cherche encore."
      },
      {
        "q": "Les conseils valent-ils hors de Tunisie ?",
        "a": "La plupart des réglages et des contrôles valent aussi ailleurs. Le coût des clics, les moyens de paiement et certains formats, comme les annonces Shopping, changent selon le pays."
      }
    ],
    "cta": {
      "title": "Votre cas n'est pas dans la liste ?",
      "text": "Je suis Majed Ayari, consultant à Hammamet. Décrivez-moi votre problème pendant un diagnostic gratuit de 30 minutes. Vous recevez un compte rendu écrit sous 48 heures.",
      "label": "Réserver un diagnostic"
    }
  },
  // ───────── fin R-00 ─────────
  // ───────── R-A00 · Guide Google Ads ─────────
  "R-A00": {
    "published": "2026-12-31",
    "meta": "Guide Google Ads : la publicité sur Google pour une entreprise en Tunisie. Coût du clic sur neuf recherches, calcul du budget, réglages et cas réels.",
    "answer": "Google Ads est la publicité de Google : votre entreprise choisit des mots clés, écrit une annonce et paie quand une personne clique. En Tunisie, le coût moyen d'un clic va de 0,06 à 1,43 dollar sur les neuf recherches relevées ici. Ce guide en tire un budget de test, puis une première campagne.",
    "sections": [
      {
        "id": "comment-fonctionne-google-ads",
        "h2": "Comment fonctionne Google Ads ?",
        "blocks": [
          {
            "type": "p",
            "text": "Google Ads lance une enchère à chaque recherche, puis décide quelles annonces s'affichent et dans quel ordre. Vous indiquez le montant maximal que vous acceptez de payer pour un clic. Le montant réel est souvent inférieur."
          },
          {
            "type": "p",
            "text": "Google classe les annonces selon six facteurs, dont votre enchère, la qualité de l'annonce et de la page ouverte après le clic, et la concurrence sur la recherche. Une page qui répond mal à la recherche peut donc vous coûter des positions, même avec une enchère élevée. Google donne un indice pour chaque mot clé : le niveau de qualité, noté de 1 à 10."
          },
          {
            "type": "link",
            "text": "Aide Google Ads : le classement des annonces",
            "href": "https://support.google.com/google-ads/answer/1722122?hl=fr"
          },
          {
            "type": "p",
            "text": "Google Ads diffuse aussi des annonces sur YouTube, Gmail, Maps et des sites partenaires. Ce guide parle surtout du Réseau de Recherche, les résultats de Google, parce qu'une PME y rencontre des personnes qui cherchent déjà son service."
          }
        ]
      },
      {
        "id": "google-ads-convient-il-a-votre-entrepris",
        "h2": "Google Ads convient-il à votre entreprise ?",
        "blocks": [
          {
            "type": "p",
            "text": "Google Ads convient à une entreprise dont les clients tapent leur besoin dans Google. Trois cas appellent la prudence :"
          },
          {
            "type": "p",
            "text": "Personne ne cherche votre produit. L'annonce ne s'affiche presque pas, et les réseaux sociaux conviennent mieux à un produit nouveau."
          },
          {
            "type": "p",
            "text": "Votre marge est trop petite. Chaque vente doit payer tous les clics qui n'ont rien donné."
          },
          {
            "type": "p",
            "text": "Personne ne répond aux demandes. Un appel manqué coûte le même prix qu'un appel pris."
          },
          {
            "type": "p",
            "text": "Vous vendez en ligne ? Google a aussi des annonces Shopping, avec photo et prix du produit. La Tunisie ne figure pas dans sa liste des pays acceptés, relevée le 31 décembre 2026 : vérifiez avant d'y compter."
          },
          {
            "type": "link",
            "text": "Aide Merchant Center : pays et devises acceptés",
            "href": "https://support.google.com/merchants/answer/160637?hl=fr"
          },
          {
            "type": "p",
            "text": "Votre métier dépend d'un ordre professionnel, comme les médecins ou les avocats ? Vérifiez ses règles sur la publicité avant de créer un compte."
          }
        ]
      },
      {
        "id": "combien-coute-un-clic-sur-google-ads-en-",
        "h2": "Combien coûte un clic sur Google Ads en Tunisie ?",
        "blocks": [
          {
            "type": "p",
            "text": "Un clic coûte en moyenne de 0,06 à 1,43 dollar sur les neuf recherches du tableau, soit de 0,19 à 4,50 dinars environ. Ce sont des données Google Ads obtenues par DataForSEO, pour des recherches faites en Tunisie."
          },
          {
            "type": "table",
            "head": [
              "Recherche",
              "Coût moyen d'un clic",
              "Recherches par mois"
            ],
            "rows": [
              [
                "hotel hammamet",
                "0,32 $",
                "14 800"
              ],
              [
                "location voiture tunisie",
                "0,36 $",
                "12 100"
              ],
              [
                "climatiseur tunisie",
                "0,06 $",
                "1 600"
              ],
              [
                "location voiture djerba",
                "0,43 $",
                "1 000"
              ],
              [
                "agence immobilière tunis",
                "0,17 $",
                "720"
              ],
              [
                "déménagement tunis",
                "1,18 $",
                "320"
              ],
              [
                "panneau solaire tunisie",
                "0,49 $",
                "320"
              ],
              [
                "création site web tunisie",
                "1,43 $",
                "170"
              ],
              [
                "assurance auto tunisie",
                "0,28 $",
                "70"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Relevé du 31 décembre 2026, en dollars américains. Les volumes sont des moyennes de décembre 2025 à novembre 2026. Les dinars sont calculés à 3,15 dinars le dollar, cours arrondi de la Banque Centrale de Tunisie du 29 décembre 2026."
          },
          {
            "type": "p",
            "text": "L'Outil de planification des mots clés, gratuit dans Google Ads, donne aussi la fourchette des enchères qui placent une annonce en haut de la première page. Le coût moyen dépasse cette fourchette sur quatre recherches, dont « déménagement tunis ». Pour fixer votre prix maximal, prenez le plus élevé entre le coût moyen et l'enchère haute, puis ajustez selon les clics obtenus."
          },
          {
            "type": "figure",
            "src": "/preuves/guide-google-ads/encheres-haut-de-page-tunisie.svg",
            "alt": "Graphique : enchères de haut de page en Tunisie pour neuf recherches, de 0,02 à 0,09 dollar pour « climatiseur tunisie » à 0,44 à 0,85 dollar pour « déménagement tunis »",
            "width": 640,
            "height": 760,
            "caption": "Enchères de haut de page, fourchettes basse et haute, Outil de planification des mots clés de Google, Tunisie, 31 décembre 2026. En dollars américains."
          },
          {
            "type": "p",
            "text": "Ces montants sont des estimations de Google, pas les factures d'un compte. Ils changent selon la ville, le moment et la qualité de votre page. Servez-vous-en pour préparer un budget, puis remplacez-les par les prix payés dès les premiers jours."
          },
          {
            "type": "p",
            "text": "La saison compte autant que le prix. « Climatiseur tunisie » passe de 5 400 recherches en juillet à 260 en novembre, et « hotel hammamet » de 33 100 en août à 4 400 en février. Un budget identique toute l'année risque d'être trop petit en été et de ne pas se dépenser en hiver."
          }
        ]
      },
      {
        "id": "quel-budget-faut-il-pour-commencer-sur-g",
        "h2": "Quel budget faut-il pour commencer sur Google Ads ?",
        "blocks": [
          {
            "type": "p",
            "text": "Le budget de test se calcule : 150 clics multipliés par le coût moyen d'un clic. Si 2 visiteurs sur 100 vous contactent d'habitude, 150 clics sans aucune demande signalent un problème. Avec moins de clics, un zéro peut venir du hasard. Ce test ne mesure pas encore la rentabilité. Gardez une marge : certains clics coûteront plus que la moyenne."
          },
          {
            "type": "link",
            "text": "Voir le calcul du nombre de clics avant de s'inquiéter",
            "href": "/ressources/google-ads/zero-conversion/"
          },
          {
            "type": "table",
            "head": [
              "Recherche",
              "Coût de 150 clics",
              "Durée"
            ],
            "rows": [
              [
                "location voiture tunisie",
                "54 $ (170 dinars)",
                "4 jours"
              ],
              [
                "location voiture djerba",
                "65 $ (203 dinars)",
                "1 mois et demi"
              ],
              [
                "déménagement tunis",
                "177 $ (558 dinars)",
                "5 mois"
              ]
            ]
          },
          {
            "type": "p",
            "text": "La durée est un ordre de grandeur. Elle compte une seule recherche par ligne et suppose qu'une recherche sur dix finit par un clic sur votre annonce. Cette part est une hypothèse, à remplacer par vos chiffres. Une campagne avec plusieurs mots clés ira plus vite."
          },
          {
            "type": "p",
            "text": "Pour un déménageur à Tunis, mettre plus d'argent sur ce seul mot clé ne suffit pas : les recherches manquent. Il faut ajouter des recherches voisines, d'autres villes ou un autre canal."
          },
          {
            "type": "p",
            "text": "Le moyen de paiement fixe une autre limite. La carte technologique, la carte bancaire tunisienne pour les achats en ligne à l'étranger, est plafonnée à 10 000 dinars par an pour une société, soit 833 dinars par mois en moyenne. Ce plafond couvre toutes les dépenses de la carte. Une carte prépayée ne convient pas : Google la refuse avec le mode de paiement ouvert aux comptes tunisiens."
          },
          {
            "type": "link",
            "text": "Payer Google Ads depuis la Tunisie : plafonds et cartes refusées",
            "href": "/ressources/google-ads/payer-google-ads-depuis-la-tunisie/"
          },
          {
            "type": "p",
            "text": "Dans Google Ads, vous saisissez un budget quotidien moyen. Pour « location voiture djerba », 65 dollars sur 45 jours donnent environ 1,45 dollar par jour. Google peut dépenser jusqu'à deux fois ce montant un jour donné, mais pas plus de 30,4 fois ce montant sur le mois."
          },
          {
            "type": "link",
            "text": "Aide Google Ads : le budget quotidien moyen",
            "href": "https://support.google.com/google-ads/answer/1704443?hl=fr"
          }
        ]
      },
      {
        "id": "quel-type-de-campagne-choisir-pour-debut",
        "h2": "Quel type de campagne choisir pour débuter ?",
        "blocks": [
          {
            "type": "p",
            "text": "Une campagne sur le Réseau de Recherche est mon premier choix pour une PME de services. Vous choisissez les mots clés, vous lisez les recherches tapées et vous comprenez chaque dépense."
          },
          {
            "type": "table",
            "head": [
              "Campagne",
              "Où passent les annonces",
              "Quand la lancer"
            ],
            "rows": [
              [
                "Réseau de Recherche",
                "Résultats de Google",
                "En premier, si vos clients cherchent déjà votre service"
              ],
              [
                "Performance Max",
                "Tous les espaces de Google, choisis par son IA",
                "Quand vos conversions (les demandes ou ventes comptées) sont fiables"
              ],
              [
                "Display et YouTube",
                "Sites partenaires et vidéos",
                "Pour vous faire connaître ou relancer des visiteurs"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Performance Max laisse l'intelligence artificielle de Google répartir le budget selon vos objectifs de conversion. Si ces objectifs comptent de fausses demandes, elle en cherchera d'autres du même genre."
          }
        ]
      },
      {
        "id": "comment-creer-sa-premiere-campagne-googl",
        "h2": "Comment créer sa première campagne Google Ads ?",
        "blocks": [
          {
            "type": "p",
            "text": "La première campagne se prépare en huit étapes, et le suivi des demandes passe avant les annonces."
          },
          {
            "type": "steps",
            "items": [
              {
                "title": "Créez le compte sans campagne",
                "text": "Connectez-vous avec un compte Google qui appartient à l'entreprise, puis ignorez les propositions de campagne : Google l'autorise. Vérifiez la devise et le fuseau horaire."
              },
              {
                "title": "Réglez le suivi des conversions",
                "text": "Une conversion est une action utile : un formulaire envoyé, un appel, un clic vers WhatsApp. Dans Google Ads, créez une action par type de demande, puis faites poser la balise, le petit code de mesure, par la personne qui gère votre site. Testez chaque action vous-même."
              },
              {
                "title": "Choisissez les réseaux",
                "text": "Décochez « Réseau Display » et les partenaires de recherche pour ce premier test. Vous aurez moins d'affichages, mais vous saurez d'où vient chaque clic."
              },
              {
                "title": "Réglez la zone géographique",
                "text": "Le choix par défaut touche aussi les personnes intéressées par la zone, même si elles n'y sont pas."
              },
              {
                "title": "Fixez l'enchère et le budget",
                "text": "Choisissez « Maximiser les clics » et remplissez la limite d'enchère au CPC (coût par clic) maximale : c'est votre prix maximal. Prenez le plus élevé entre le coût moyen et l'enchère haute."
              },
              {
                "title": "Créez un groupe d'annonces par service",
                "text": "Mettez-y les mots clés du même service, entre guillemets ou entre crochets, comme expliqué plus bas."
              },
              {
                "title": "Ajoutez des mots clés à exclure",
                "text": "Bloquez les recherches sans achat, par exemple « emploi », « gratuit » ou « formation » si vous n'en vendez pas."
              },
              {
                "title": "Écrivez l'annonce",
                "text": "Google demande de 3 à 15 titres de 30 caractères et de 2 à 4 descriptions de 90 caractères. Ajoutez votre numéro et des liens vers vos pages utiles."
              }
            ]
          },
          {
            "type": "p",
            "text": "Google approuve en général une annonce en un jour ouvré. La diffusion peut prendre quelques jours de plus."
          },
          {
            "type": "p",
            "text": "Exemple d'annonce pour un déménageur fictif. Titres : « Déménagement à Tunis », « Devis en 24 h », « Camion et 3 porteurs ». Descriptions : « Prix fixé avant le départ. Grand Tunis, samedi compris. Appelez ou écrivez sur WhatsApp. » et « Démontage, emballage et transport. Envoyez vos photos, recevez un devis écrit. » Chaque élément donne une information vérifiable. N'annoncez que ce que vous tenez."
          },
          {
            "type": "link",
            "text": "Aide Google Ads : créer une campagne sur le Réseau de Recherche",
            "href": "https://support.google.com/google-ads/answer/9510373?hl=fr"
          },
          {
            "type": "link",
            "text": "Faire installer et vérifier le suivi des conversions",
            "href": "/services/mesure-conversions/"
          }
        ]
      },
      {
        "id": "quels-reglages-changer-pour-une-entrepri",
        "h2": "Quels réglages changer pour une entreprise en Tunisie ?",
        "blocks": [
          {
            "type": "p",
            "text": "Vérifiez d'abord la zone géographique, puis la langue de vos annonces."
          },
          {
            "type": "p",
            "text": "Un plombier à Tunis choisit l'option « Présence ». Ses annonces visent alors les personnes qui se trouvent dans la zone ou s'y rendent souvent. Un loueur de voitures à Djerba garde plutôt l'option par défaut et ajoute les pays de ses clients, car une partie réserve avant le voyage. Ces recherches faites à l'étranger ne sont pas comptées dans mes tableaux, et leurs prix peuvent être différents."
          },
          {
            "type": "p",
            "text": "Google a annoncé la suppression du réglage de langue des campagnes de recherche à partir de septembre 2026. L'annonce doit alors être choisie selon sa propre langue et celle de la recherche. Si vos clients cherchent en français et en arabe, écrivez une annonce et une page dans chaque langue."
          },
          {
            "type": "link",
            "text": "Aide Google Ads : le ciblage linguistique",
            "href": "https://support.google.com/google-ads/answer/1722078?hl=fr"
          }
        ]
      },
      {
        "id": "quels-mots-cles-choisir-et-avec-quelle-c",
        "h2": "Quels mots clés choisir et avec quelle correspondance ?",
        "blocks": [
          {
            "type": "p",
            "text": "Choisissez des mots clés qui montrent une intention d'achat, en expression exacte ou en mot clé exact. Commencez par une courte liste par service. « Déménagement tunis » est un bon mot clé pour un déménageur. « Emploi déménageur » va dans les mots clés à exclure."
          },
          {
            "type": "p",
            "text": "La correspondance règle la distance entre votre mot clé et la recherche tapée. Google applique la requête large par défaut : si vous ne changez rien, vous obtenez le ciblage le plus ouvert."
          },
          {
            "type": "table",
            "head": [
              "Type",
              "Écriture",
              "Ce que Google peut déclencher"
            ],
            "rows": [
              [
                "Requête large",
                "déménagement tunis",
                "Des recherches en rapport, même sans le sens direct du mot clé"
              ],
              [
                "Expression exacte",
                "\"déménagement tunis\"",
                "Des recherches qui incluent le sens du mot clé"
              ],
              [
                "Mot clé exact",
                "[déménagement tunis]",
                "Des recherches de même sens ou de même intention"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Google demande d'associer la requête large à ses enchères intelligentes, celles qui visent des conversions. Je la teste donc plus tard, quand le compte a des conversions fiables."
          },
          {
            "type": "link",
            "text": "Aide Google Ads : les types de correspondance",
            "href": "https://support.google.com/google-ads/answer/7478529?hl=fr"
          }
        ]
      },
      {
        "id": "quelle-strategie-d-encheres-choisir-au-d",
        "h2": "Quelle stratégie d'enchères choisir au départ ?",
        "blocks": [
          {
            "type": "p",
            "text": "La stratégie de départ est un prix par clic plafonné. Je commence avec un prix par clic maximal, puis je passe aux enchères qui visent des demandes quand celles-ci arrivent régulièrement. Google ne partage pas tout à fait cet avis : son aide indique que le CPA cible, le coût moyen que vous visez par demande, fonctionne sans historique de conversions."
          },
          {
            "type": "p",
            "text": "La même aide conseille toutefois de juger ces enchères sur une période d'au moins 30 conversions. Un compte que je suis en reçoit environ deux par mois : il lui faudrait plus d'un an. Avec si peu de demandes, je préfère garder la main sur le prix maximal d'un clic."
          },
          {
            "type": "p",
            "text": "Un plafond trop bas réduit le nombre de clics. Et cette stratégie cherche des clics, sans regarder s'ils deviennent des demandes."
          },
          {
            "type": "link",
            "text": "Aide Google Ads : les enchères au CPA cible",
            "href": "https://support.google.com/google-ads/answer/6268632?hl=fr"
          }
        ]
      },
      {
        "id": "que-verifier-pendant-le-premier-mois",
        "h2": "Que vérifier pendant le premier mois ?",
        "blocks": [
          {
            "type": "p",
            "text": "Le premier mois sert à nettoyer les recherches, pas à juger la rentabilité."
          },
          {
            "type": "list",
            "items": [
              "Chaque semaine : ouvrez « Insights et rapports », puis « Termes de recherche ». Cette liste montre ce que les gens ont tapé. Excluez ce qui sort de votre offre.",
              "Chaque semaine : comparez les conversions affichées aux demandes reçues par téléphone, formulaire et WhatsApp.",
              "À 150 clics : regardez le nombre de demandes. À zéro, contrôlez le suivi et la page avant de changer les annonces.",
              "À la fin du mois : divisez la dépense par le nombre de demandes. Vous obtenez le coût par demande, à comparer à votre marge."
            ]
          }
        ]
      },
      {
        "id": "trois-lecons-tirees-de-vrais-comptes",
        "h2": "Trois leçons tirées de vrais comptes",
        "blocks": [
          {
            "type": "p",
            "text": "Ces trois cas viennent de comptes que j'ai analysés. Les clients restent anonymes."
          },
          {
            "type": "p",
            "text": "Ne croyez pas la colonne « Conversions » sans la vérifier. Un compte affichait 301 conversions pour 34 formulaires : le reste était surtout des visites en magasin estimées par Google."
          },
          {
            "type": "link",
            "text": "Étude de cas : 301 conversions affichées, 34 formulaires",
            "href": "/etudes-de-cas/conversions-faussees-google-ads/"
          },
          {
            "type": "p",
            "text": "Testez un formulaire sur la page de votre offre. Chez un fabricant de mobilier pour magasins, la page la plus visitée n'avait pas de formulaire : 579 clics, 3 conversions. La page Contact en a reçu 302 et donné 6, dont 3 par téléphone. Avec si peu de conversions, c'est une piste à tester, pas une preuve."
          },
          {
            "type": "p",
            "text": "Comptez vos demandes dans un deuxième outil. En octobre 2026, une entreprise a enregistré 303 formulaires dans son logiciel de suivi des clients. Google Analytics 4, l'outil de statistiques de Google, n'en montrait que 208."
          },
          {
            "type": "link",
            "text": "Comparer GA4, Google Ads et vos vraies demandes",
            "href": "/ressources/mesure/conversions-ga4-google-ads/"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Google Ads est-il rentable ?",
        "a": "Google Ads est rentable quand le bénéfice d'une vente dépasse le coût des demandes nécessaires pour l'obtenir. Exemple avec des chiffres inventés : à 20 dinars la demande et une vente pour cinq demandes, chaque vente coûte 100 dinars de publicité. Si elle rapporte 80 dinars de marge, vous perdez de l'argent."
      },
      {
        "q": "Faut-il accepter les recommandations de Google Ads ?",
        "a": "Les recommandations de Google Ads se lisent une par une. Vous pouvez activer ou désactiver leur application automatique à tout moment dans les paramètres. Sur un petit compte, mieux vaut la laisser désactivée : l'ajout automatique de mots clés peut élargir les recherches payées."
      },
      {
        "q": "Peut-on faire Google Ads soi-même ?",
        "a": "Oui, une campagne de recherche simple se gère soi-même en suivant les huit étapes de ce guide. Prévoyez du temps chaque semaine pour lire les recherches. Un consultant devient utile quand le suivi des conversions pose problème ou quand le budget perdu dépasse ses honoraires."
      },
      {
        "q": "Faut-il choisir Google Ads ou le référencement naturel ?",
        "a": "Google Ads amène des visites dès que les annonces sont approuvées, et elles s'arrêtent avec le budget. Le référencement naturel demande plus de temps, mais les pages restent en ligne. Google Ads permet aussi de repérer les recherches qui amènent des demandes avant d'écrire des pages pour elles."
      }
    ],
    "cta": {
      "title": "Vous préparez votre première campagne ?",
      "text": "Je suis Majed Ayari, consultant Google Ads à Hammamet. Pendant 30 minutes, nous vérifions si vos clients cherchent votre service sur Google et quel budget de test prévoir. Vous recevez un compte rendu écrit sous 48 heures, gratuitement.",
      "label": "Réserver un diagnostic"
    }
  },
  // ───────── fin R-A00 ─────────
  // ───────── R-M01 · Conversions GA4 et Google Ads ─────────
  "R-M01": {
    "published": "2026-12-31",
    "meta": "Conversions GA4 et Google Ads : même formulaire, 199 d'un côté, 143 de l'autre. Cinq causes testées sur un compte réel, et le CRM pour départager.",
    "answer": "Les conversions GA4 et Google Ads diffèrent parce que les deux outils ne voient pas les mêmes visiteurs et ne partagent pas le crédit de la même façon. Gardez Google Ads pour régler vos enchères, GA4 pour comparer vos sources, et votre liste de demandes reçues pour compter vos clients.",
    "sections": [
      {
        "id": "pourquoi-ga4-et-google-ads-affichent-ils",
        "h2": "Pourquoi GA4 et Google Ads affichent-ils deux chiffres ?",
        "blocks": [
          {
            "type": "p",
            "text": "GA4 et Google Ads mesurent la même action avec des règles différentes. Le compte montré ici appartient à une entreprise de services, que je garde anonyme. Son formulaire de demande est suivi deux fois. La balise Google Ads, un code posé sur le site web, prévient Google Ads à chaque envoi. GA4 enregistre le même envoi, puis le transmet à Google Ads : c'est l'import GA4."
          },
          {
            "type": "figure",
            "src": "/preuves/conversions-ga4-google-ads/google-ads-meme-formulaire-deux-actions.webp",
            "alt": "Capture Google Ads du 1er au 31 octobre 2026 : l'action generate_lead affiche 198,95 conversions, la même action importée de GA4 en affiche 143,18",
            "width": 932,
            "height": 307,
            "caption": "Google Ads, page des objectifs, du 1er au 31 octobre 2026. « Primary » veut dire principale, « Secondary » secondaire. Nom du client et valeurs floutés."
          },
          {
            "type": "p",
            "text": "En octobre, la balise Google Ads compte 199 formulaires. L'import GA4 en compte 143. Dans GA4, voici le même mois :"
          },
          {
            "type": "figure",
            "src": "/preuves/conversions-ga4-google-ads/ga4-generate-lead-par-source.webp",
            "alt": "Capture GA4 du 1er au 31 octobre 2026 : 208 événements clés generate_lead au total, dont 136 pour google / cpc et 30 pour google / organic",
            "width": 753,
            "height": 342,
            "caption": "GA4, rapport « Acquisition de trafic », événement clé generate_lead, du 1er au 31 octobre 2026."
          },
          {
            "type": "p",
            "text": "La ligne « google / cpc » regroupe les visites payées venues de Google. Les chiffres de novembre suivent le même ordre :"
          },
          {
            "type": "table",
            "head": [
              "Compteur du même formulaire",
              "Octobre 2026",
              "Novembre 2026"
            ],
            "rows": [
              [
                "Balise Google Ads",
                "199",
                "152"
              ],
              [
                "Import GA4 dans Google Ads",
                "143",
                "106"
              ],
              [
                "GA4, visites google / cpc",
                "136",
                "99"
              ],
              [
                "GA4, toutes les sources du site",
                "208",
                "142"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Les décimales de Google Ads sont arrondies. Elles viennent du partage d'une conversion entre plusieurs clics."
          },
          {
            "type": "p",
            "text": "Alors, 199 ou 143 ? Je garde 199 pour régler les enchères, parce que ce compteur enregistre plus de formulaires. Les demandes reçues montrent plus bas qu'il en compte trop, et GA4 pas assez. Pour comparer Google aux autres sources, je lis GA4. Pour compter des clients, je ne prends ni l'un ni l'autre."
          }
        ]
      },
      {
        "id": "quel-ecart-est-normal",
        "h2": "Quel écart est normal ?",
        "blocks": [
          {
            "type": "p",
            "text": "Google parle d'écarts « souvent jusqu'à 20 % » entre Google Ads et Google Analytics. Ce compte dépasse ce repère : GA4 affiche 32 % de formulaires google / cpc en moins que la balise en octobre, et 35 % en novembre. Avec l'import GA4, l'écart est de 28 %, puis de 30 %."
          },
          {
            "type": "link",
            "text": "Aide Google Ads : comprendre vos données de suivi des conversions",
            "href": "https://support.google.com/google-ads/answer/6270625?hl=fr"
          },
          {
            "type": "p",
            "text": "Je regarde moins la taille de l'écart que sa stabilité. Un écart qui reste proche de 30 % d'un mois à l'autre vient souvent de deux façons de compter, ou d'une perte constante. Un écart qui passe de 10 à 50 % en une semaine signale plutôt une erreur de suivi : une balise retirée, un bandeau de cookies modifié, un formulaire remplacé."
          }
        ]
      },
      {
        "id": "quelle-cause-explique-l-ecart",
        "h2": "Quelle cause explique l'écart ?",
        "blocks": [
          {
            "type": "p",
            "text": "La cause la plus citée, la date, n'explique presque rien ici. J'ai testé cinq causes sur ce compte. La sixième, les cookies, reste à tester."
          },
          {
            "type": "table",
            "head": [
              "Cause",
              "Ce que j'ai vérifié",
              "Résultat"
            ],
            "rows": [
              [
                "La date",
                "Les formulaires comptés à la date du clic, puis à la date de conversion",
                "199 et 199 en octobre, 152 et 155 en novembre"
              ],
              [
                "Le déclencheur",
                "Google Tag Manager, l'outil qui lance les balises, relevé le 31 décembre 2026, donc après coup",
                "L'envoi du formulaire déclenche les deux balises"
              ],
              [
                "Le comptage",
                "Le réglage « une » ou « toutes » les conversions par clic",
                "Une pour la balise, toutes pour GA4 : l'écart devrait être inverse"
              ],
              [
                "Les appareils et l'affichage",
                "Les conversions multi-appareils et celles sans clic",
                "En octobre, 9 multi-appareils pour la balise et 10 pour l'import, aucune sans clic"
              ],
              [
                "Le crédit",
                "Les totaux de novembre, sans le réglage GA4, que je n'ai pas relevé",
                "Insuffisant pour tout expliquer"
              ],
              [
                "Les cookies",
                "Rien encore",
                "À tester"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Google Ads rattache la conversion à la date du clic, GA4 à celle du formulaire. L'effet se voit sur quelques jours. Ici, 94 % des formulaires d'octobre arrivent moins d'un jour après le clic, donc un mois entier ne bouge presque pas."
          },
          {
            "type": "p",
            "text": "Le crédit, c'est la visite à laquelle l'outil attribue le formulaire. Un internaute peut cliquer sur une annonce, partir, puis revenir par une recherche gratuite. Google Ads peut compter la conversion, et le rapport GA4 la donner à l'autre visite."
          },
          {
            "type": "p",
            "text": "Novembre montre que le crédit ne suffit pas. À la date de conversion, Google Ads compte 155 formulaires venus de ses annonces. GA4 en compte 142 pour tout le site, toutes sources confondues. Il y a donc 13 formulaires de différence, même en donnant tout à Google Ads."
          },
          {
            "type": "p",
            "text": "GA4 en manque, Google Ads en compte trop, ou les deux. Seules les demandes reçues peuvent trancher."
          }
        ]
      },
      {
        "id": "quel-outil-se-rapproche-des-demandes-rec",
        "h2": "Quel outil se rapproche des demandes reçues ?",
        "blocks": [
          {
            "type": "p",
            "text": "Aucun des deux ne tombe juste : GA4 affiche environ un tiers de formulaires en moins que le CRM, et Google Ads s'en attribue de 9 à 21 % de trop. J'ai compté les formulaires dans le CRM, le logiciel où l'équipe suit ses prospects. Chaque demande y arrive avec sa date et sa source."
          },
          {
            "type": "table",
            "head": [
              "Formulaires",
              "Octobre 2026",
              "Novembre 2026"
            ],
            "rows": [
              [
                "Reçus dans le CRM, toutes sources",
                "303",
                "223"
              ],
              [
                "Vus par GA4, toutes sources",
                "208",
                "142"
              ],
              [
                "Reçus dans le CRM, classés « annonces Google »",
                "183",
                "128"
              ],
              [
                "Comptés par la balise Google Ads, à la date de conversion",
                "199",
                "155"
              ],
              [
                "Vus par GA4, google / cpc",
                "136",
                "99"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Il manque 95 formulaires dans GA4 en octobre, et 81 en novembre. Je compare le nombre de formulaires de chaque outil, pas les demandes une par une. Le refus des cookies et les bloqueurs de publicité sont les premières pistes, mais je ne les ai pas encore testés sur ce site."
          },
          {
            "type": "p",
            "text": "Google Ads affiche 16 formulaires de plus que le CRM en octobre, et 27 de plus en novembre. Le CRM note une seule source par demande. Google Ads, lui, peut garder le crédit d'un clic même si la personne est revenue par un autre chemin. Il estime aussi une partie des liens entre un clic et une conversion quand il ne peut pas les observer. Je n'ai pas mesuré la part de chaque cause."
          },
          {
            "type": "p",
            "text": "Le CRM n'est pas parfait non plus. Il contient quelques doublons, et quatre fiches vides en novembre. Cela ne change pas l'ordre de grandeur."
          },
          {
            "type": "link",
            "text": "Aide Google Ads : les conversions modélisées",
            "href": "https://support.google.com/google-ads/answer/10081327?hl=fr"
          }
        ]
      },
      {
        "id": "faut-il-garder-la-balise-google-ads-ou-l",
        "h2": "Faut-il garder la balise Google Ads ou l'import GA4 ?",
        "blocks": [
          {
            "type": "p",
            "text": "Gardez une seule des deux en action principale. Je choisis la balise Google Ads pour un formulaire, et je laisse l'import GA4 en secondaire, comme témoin. Tant que l'écart entre les deux reste stable, une panne d'un seul des deux suivis est peu probable."
          },
          {
            "type": "p",
            "text": "Une action principale sert à régler les enchères, c'est-à-dire ce que Google mise pour chaque clic, et remplit la colonne « Conversions ». Une action secondaire reste visible dans « Toutes les conversions », sans guider les enchères, sauf si vous la placez dans un objectif personnalisé. Si les deux sont principales, le même formulaire compte deux fois et le coût par conversion paraît plus bas qu'il ne l'est."
          },
          {
            "type": "link",
            "text": "Aide Google Ads : causes des écarts et actions principales",
            "href": "https://support.google.com/google-ads/answer/7457111?hl=fr"
          },
          {
            "type": "p",
            "text": "Mon choix a une raison simple : la balise compte plus de formulaires ici, donc les enchères apprennent sur plus d'exemples, même si une partie lui est attribuée en trop. L'import GA4 convient si vous n'avez pas de balise Google Ads, ou le temps d'en poser une."
          }
        ]
      },
      {
        "id": "que-compte-vraiment-chaque-action",
        "h2": "Que compte vraiment chaque action ?",
        "blocks": [
          {
            "type": "p",
            "text": "Le nom d'une action ne dit pas ce qu'elle compte. Sur ce compte, une action s'appelle « qualify_lead », soit « prospect qualifié »."
          },
          {
            "type": "figure",
            "src": "/preuves/conversions-ga4-google-ads/google-ads-clic-bouton-qualify-lead.webp",
            "alt": "Capture Google Ads du 1er au 31 octobre 2026 : l'action qualify_lead affiche 158,50 conversions, classée secondaire",
            "width": 932,
            "height": 100,
            "caption": "Google Ads, page des objectifs, du 1er au 31 octobre 2026. Fin du nom et valeur floutées."
          },
          {
            "type": "p",
            "text": "Elle affiche 158,50 conversions en octobre. Ce qui la déclenche, dans Google Tag Manager, est un simple clic sur le bouton qui mène au formulaire. Personne n'a encore laissé son nom. L'action est classée secondaire, et elle doit le rester : en principale, elle pousserait Google à chercher des gens qui cliquent sur un bouton."
          },
          {
            "type": "p",
            "text": "La colonne « Toutes les conversions » mélange tout cela. En octobre, elle affiche 1 702 quand la colonne « Conversions » en affiche 380. L'écart contient surtout des conversions de clic sur le téléphone ou l'e-mail (366), des interactions avec la fiche Google (315), ces clics sur le bouton (159) et l'import GA4 du formulaire déjà compté (143)."
          },
          {
            "type": "p",
            "text": "La colonne « Conversions » peut aussi baisser sans que les demandes baissent autant. Entre octobre et novembre, elle perd 31 %. Les trois mêmes actions, formulaires, premiers appels et appels depuis l'annonce, ne perdent que 18 % sur l'ensemble des campagnes. Entre-temps, certaines campagnes ont cessé de compter ces actions pour ne suivre que les rendez-vous. Avant de comparer deux mois, vérifiez que l'objectif des campagnes n'a pas changé."
          },
          {
            "type": "link",
            "text": "Étude de cas : 301 conversions affichées, 34 formulaires",
            "href": "/etudes-de-cas/conversions-faussees-google-ads/"
          }
        ]
      },
      {
        "id": "combien-de-conversions-deviennent-des-cl",
        "h2": "Combien de conversions deviennent des clients ?",
        "blocks": [
          {
            "type": "p",
            "text": "Ni GA4 ni Google Ads ne le savent seuls. Il faut leur renvoyer ce qui se passe après le formulaire. Ce compte le fait : le CRM renvoie les rendez-vous pris à Google Ads."
          },
          {
            "type": "p",
            "text": "Sur les 303 formulaires reçus en octobre, 77 ont une date de rendez-vous dans le CRM, soit un sur quatre. La proportion est proche en novembre : 59 sur 223, au 22 décembre. Parmi les autres, certains viennent de trop loin, d'autres demandent un service que l'entreprise ne fait pas, d'autres encore attendent un appel."
          },
          {
            "type": "p",
            "text": "Côté Google Ads, la colonne « Conversions » affiche 380 en octobre, et le CRM y a renvoyé 40 rendez-vous. Les deux nombres ne se divisent pas exactement. Les rendez-vous sont comptés à leur propre date, un même appel peut figurer dans deux actions, et seuls les rendez-vous rattachés à un clic sont renvoyés. L'ordre de grandeur reste utile : 380 conversions ne sont pas 380 clients."
          },
          {
            "type": "p",
            "text": "Faut-il alors régler les enchères sur les rendez-vous ? Avec 40 par mois répartis sur plus de vingt campagnes, je les garde d'abord comme mesure de contrôle. Chaque campagne en recevrait trop peu pour apprendre."
          },
          {
            "type": "p",
            "text": "Si vous n'avez pas de CRM, un tableau suffit. Notez la date, la source annoncée par la personne et la suite donnée. Ces trois colonnes répondent à une question que les deux outils laissent ouverte : qui a acheté ?"
          }
        ]
      },
      {
        "id": "comment-verifier-vos-conversions-en-six-",
        "h2": "Comment vérifier vos conversions en six étapes ?",
        "blocks": [
          {
            "type": "p",
            "text": "La vérification se fait sans changer un seul réglage. Prenez un mois terminé depuis au moins une semaine : Google complète ses estimations pendant plusieurs jours."
          },
          {
            "type": "steps",
            "items": [
              {
                "title": "Choisissez une seule action",
                "text": "Comparez un formulaire avec le même formulaire, jamais un total avec un autre total."
              },
              {
                "title": "Ajoutez la bonne colonne",
                "text": "Dans Google Ads, affichez « Toutes les conv. (par date de conv.) » pour compter à la même date que GA4. Segmentez par action de conversion pour isoler le formulaire."
              },
              {
                "title": "Filtrez GA4",
                "text": "Dans « Acquisition de trafic », choisissez « Source/Support de la session », puis lisez la ligne google / cpc et l'événement clé concerné (dans GA4, une action importante)."
              },
              {
                "title": "Lisez le déclencheur",
                "text": "C'est, dans Google Tag Manager, le geste qui lance la balise : vérifiez qu'elle part après l'envoi du formulaire, pas au clic sur un bouton."
              },
              {
                "title": "Testez les deux choix de cookies",
                "text": "Envoyez un formulaire en acceptant, puis un autre en refusant, et regardez lequel arrive dans GA4. Prévenez la personne qui reçoit les demandes, notez l'heure et retirez ces deux envois de vos comptes du mois."
              },
              {
                "title": "Comptez les demandes reçues",
                "text": "Ouvrez la boîte de réception ou le CRM sur le même mois et comparez avec les deux outils."
              }
            ]
          },
          {
            "type": "p",
            "text": "Notez ensuite l'écart du mois. C'est lui que vous surveillerez le mois suivant. Si Google Ads affiche zéro alors que GA4 voit des formulaires, le problème est ailleurs."
          },
          {
            "type": "link",
            "text": "Google Ads sans conversion : les contrôles dans l'ordre",
            "href": "/ressources/google-ads/zero-conversion/"
          },
          {
            "type": "link",
            "text": "Consultant Google Ads : audit de compte et gestion des campagnes",
            "href": "/services/google-ads/"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Quelle différence entre un événement clé et une conversion ?",
        "a": "Un événement clé est une action importante enregistrée dans GA4, quelle que soit la source de la visite. Une conversion est une action utilisée pour mesurer et régler vos campagnes publicitaires. Un événement clé devient une conversion quand vous le partagez avec Google Ads."
      },
      {
        "q": "Pourquoi mon import GA4 est-il classé secondaire ?",
        "a": "Google classe en secondaire les conversions créées à partir des événements clés de GA4, pour éviter de compter deux fois la même action dans les enchères. Le réglage se change seulement dans Google Ads."
      },
      {
        "q": "Faut-il chercher à obtenir le même chiffre partout ?",
        "a": "Un chiffre identique dans GA4 et Google Ads n'est pas l'objectif. Les deux outils comptent différemment, et forcer l'égalité cacherait les pannes de suivi. Cherchez un écart expliqué et stable, puis comparez les deux chiffres aux demandes réellement reçues."
      }
    ],
    "cta": {
      "title": "Vos deux outils ne disent pas la même chose ?",
      "text": "Le diagnostic de 30 minutes est gratuit. Je compare avec vous une de vos actions dans GA4 et dans Google Ads, puis je vous envoie un compte rendu écrit sous 48 heures.",
      "label": "Réserver un diagnostic"
    }
  },
  // ───────── fin R-M01 ─────────
  // ───────── C03 · Étude de cas : Meta Ads, Trafic ou Ventes ─────────
  "C03": {
    "published": "2026-12-30",
    "meta": "Étude de cas Meta Ads chiffrée : un mois avec les objectifs Trafic et Ventes côte à côte, le coût par achat après un clic, les captures et les limites.",
    "answer": "En juillet 2026, une boutique en ligne de cosmétiques faisait tourner deux types de campagnes Meta Ads. L'objectif Trafic a reçu 6 achats après un clic pour 4 371 $. L'objectif Ventes en a reçu 17 pour 3 368 $. Un achat y a coûté près de quatre fois moins cher, sur de petits volumes.",
    "sections": [
      {
        "id": "que-montrait-le-compte-au-depart",
        "h2": "Que montrait le compte au départ ?",
        "blocks": [
          {
            "type": "p",
            "text": "Le compte montrait beaucoup de clics et presque aucun achat. En mai 2026, il a dépensé 6 111 $ et amené 31 024 clics, pour 4 achats attribués par Meta. Plus de 90 % du budget allait à des campagnes à l'objectif Trafic. Le client reste anonyme."
          },
          {
            "type": "p",
            "text": "J'aurais pu en conclure que l'objectif était mauvais. Il fallait d'abord vérifier si les achats étaient bien comptés."
          },
          {
            "type": "figure",
            "src": "/preuves/meta-ads-boutique/achats-par-jour-mai-juin-2026.svg",
            "alt": "Graphique : achats attribués par Meta chaque jour du 20 mai au 30 juin 2026, aucun avant le 9 juin puis 38 entre le 9 et le 30 juin",
            "width": 960,
            "height": 430,
            "caption": "Données Meta Ads du compte, relevé du 30 décembre 2026. Client anonymisé."
          },
          {
            "type": "p",
            "text": "Du 20 mai au 8 juin, Meta n'enregistre aucun achat, malgré plus de 17 000 clics. J'avais coupé les deux campagnes Trafic le 7 juin. Le 9, jour où je les ai relancées, il enregistre 3 achats, puis 3, 3 et 4 les jours suivants."
          },
          {
            "type": "p",
            "text": "Un saut aussi net fait penser à un problème de mesure. Les pages vues vont dans le même sens : 36 pour 100 clics du 20 mai au 6 juin, 73 du 9 au 30 juin. Je n'en ai pas la preuve. La diffusion a changé elle aussi, avec moitié moins de clics par jour, et le journal du compte n'indique aucune cause."
          },
          {
            "type": "p",
            "text": "J'écarte donc mai et le début de juin de toute comparaison d'achats. Annoncer « de 4 à 606 achats » entre mai et octobre serait trompeur."
          }
        ]
      },
      {
        "id": "pourquoi-quitter-l-objectif-trafic",
        "h2": "Pourquoi quitter l'objectif Trafic ?",
        "blocks": [
          {
            "type": "p",
            "text": "L'objectif dit à Meta quel résultat chercher. Avec Trafic, le système cherche des personnes qui cliquent sur le lien ou qui ouvrent la page. Avec Ventes, il cherche des personnes susceptibles d'acheter, à partir des achats que le Pixel lui transmet. Le Pixel est le code de Meta installé sur le site."
          },
          {
            "type": "p",
            "text": "La boutique vend en ligne. Je voulais que Meta cherche des achats, et il en enregistrait de nouveau. En accord avec le client, j'ai donc décidé de passer le compte à l'objectif Ventes. Je n'étais pas seul sur ce compte : une autre personne a créé les campagnes Ventes et arrêté les deux principales campagnes Trafic."
          },
          {
            "type": "link",
            "text": "Aide Meta : choisir un objectif publicitaire (en anglais)",
            "href": "https://www.facebook.com/business/help/1438417719786914"
          },
          {
            "type": "table",
            "head": [
              "Date 2026",
              "Changement"
            ],
            "rows": [
              [
                "9 juin",
                "Meta enregistre de nouveau des achats"
              ],
              [
                "16 juin",
                "Création de la première campagne Ventes"
              ],
              [
                "10 et 23 juillet",
                "Création de deux autres campagnes Ventes"
              ],
              [
                "21 juillet",
                "Arrêt de la principale campagne Trafic"
              ],
              [
                "30 juillet",
                "Le reciblage passe de Trafic à Ventes"
              ],
              [
                "5 août",
                "Dernière dépense sur l'objectif Trafic"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Le reciblage, ou retargeting, montre des annonces aux personnes qui connaissent déjà la boutique."
          }
        ]
      },
      {
        "id": "trafic-ou-ventes-que-donne-le-meme-mois",
        "h2": "Trafic ou Ventes : que donne le même mois ?",
        "blocks": [
          {
            "type": "p",
            "text": "En juillet, pour une dépense plus faible, les campagnes Ventes ont reçu 17 achats après un clic, contre 6 pour Trafic. C'est le seul mois où les deux objectifs ont dépensé des sommes proches."
          },
          {
            "type": "figure",
            "src": "/preuves/meta-ads-boutique/capture-meta-ads-juillet-2026.webp",
            "alt": "Capture du Gestionnaire de publicités Meta de juillet 2026 : douze campagnes avec leur objectif, leur dépense et leurs achats après une vue ou après un clic",
            "width": 1568,
            "height": 524,
            "caption": "Capture du Gestionnaire de publicités Meta, du 1er au 31 juillet 2026. « Traffic » : Trafic. « Sales » : Ventes. Noms des campagnes floutés."
          },
          {
            "type": "table",
            "head": [
              "Juillet 2026",
              "Objectif Trafic",
              "Objectif Ventes"
            ],
            "rows": [
              [
                "Dépense",
                "4 371 $",
                "3 368 $"
              ],
              [
                "Clics sur un lien",
                "18 314",
                "2 071"
              ],
              [
                "Coût d'un clic",
                "0,24 $",
                "1,63 $"
              ],
              [
                "Achats après un clic (7 jours)",
                "6",
                "17"
              ],
              [
                "Coût par achat après un clic",
                "728 $",
                "198 $"
              ],
              [
                "Total affiché par Meta, à titre indicatif",
                "16",
                "89"
              ],
              [
                "Coût par achat sur ce total",
                "273 $",
                "38 $"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Le clic de l'objectif Ventes coûte presque sept fois plus cher. En regardant le seul coût par clic, j'aurais gardé Trafic."
          },
          {
            "type": "p",
            "text": "Pourquoi ne pas afficher 89 contre 16 ? Meta s'attribue un achat dans les 7 jours après un clic, mais aussi dans la journée qui suit une simple vue de l'annonce. En juillet, la plupart des achats des campagnes Ventes suivaient une vue, sans clic sur le lien. Une partie de ces personnes aurait peut-être acheté sans l'annonce."
          },
          {
            "type": "p",
            "text": "Une campagne Ventes utilise aussi un autre mode de calcul, dit « incrémental », où Meta estime les achats causés par l'annonce. Meta prévient que comparer deux modes dans le même tableau mène à des conclusions fausses. Les achats après un clic suivent la même règle pour toutes les campagnes. Ils ne s'additionnent pas avec le total affiché."
          },
          {
            "type": "link",
            "text": "Aide Meta : modèles et paramètres d'attribution (en anglais)",
            "href": "https://www.facebook.com/business/help/460276478298895"
          }
        ]
      },
      {
        "id": "que-s-est-il-passe-ensuite",
        "h2": "Que s'est-il passé ensuite ?",
        "blocks": [
          {
            "type": "p",
            "text": "Le coût d'un achat après un clic est passé de 198 $ en juillet à 17 $ en octobre sur les campagnes Ventes."
          },
          {
            "type": "table",
            "head": [
              "Mois 2026, campagnes Ventes",
              "Dépense",
              "Total affiché par Meta",
              "Achats après un clic",
              "Coût par achat après un clic"
            ],
            "rows": [
              [
                "Juillet",
                "3 368 $",
                "89",
                "17",
                "198 $"
              ],
              [
                "Août",
                "5 789 $",
                "147",
                "59",
                "98 $"
              ],
              [
                "Septembre",
                "6 309 $",
                "350",
                "162",
                "39 $"
              ],
              [
                "Octobre",
                "6 472 $",
                "606",
                "378",
                "17 $"
              ],
              [
                "Novembre",
                "8 590 $",
                "932",
                "509",
                "17 $"
              ]
            ]
          },
          {
            "type": "figure",
            "src": "/preuves/meta-ads-boutique/capture-meta-ads-octobre-2026.webp",
            "alt": "Capture du Gestionnaire de publicités Meta d'octobre 2026 : quatre campagnes à l'objectif Ventes et leurs achats après une vue ou après un clic",
            "width": 1568,
            "height": 264,
            "caption": "Capture du Gestionnaire de publicités Meta, du 1er au 31 octobre 2026. Noms des campagnes floutés."
          },
          {
            "type": "p",
            "text": "En octobre, Meta attribue 46 535 $ de ventes à 6 472 $ de publicité. Le ROAS, c'est-à-dire les ventes divisées par la dépense, est de 7,2. Avec les seuls achats après un clic, il descend à 4,4. Ce ratio ne tient compte ni du coût des produits ni de la livraison."
          },
          {
            "type": "p",
            "text": "Le compte touche aussi beaucoup moins de monde. En juin, les annonces avaient atteint 523 731 personnes, en moyenne 2,4 fois chacune. En octobre, elles en atteignent 145 463, près de 6 fois chacune. Une boutique qui cherche d'abord à se faire connaître y verrait une perte."
          }
        ]
      },
      {
        "id": "qu-est-ce-que-ce-cas-ne-prouve-pas",
        "h2": "Qu'est-ce que ce cas ne prouve pas ?",
        "blocks": [
          {
            "type": "p",
            "text": "Ce cas ne prouve pas que l'objectif Ventes explique à lui seul la hausse. Plusieurs choses ont changé en même temps :"
          },
          {
            "type": "list",
            "items": [
              "Le reciblage est passé à l'objectif Ventes fin juillet. Il vise des personnes déjà proches de l'achat.",
              "La dépense de la principale campagne Ventes a doublé entre août et octobre.",
              "Des rabais hebdomadaires ont démarré fin septembre.",
              "Octobre et novembre précèdent les fêtes, et novembre comprend le Black Friday.",
              "Juillet n'était pas un test à parts égales. L'équipe du client avait lancé une partie des campagnes Trafic. En ne gardant que les deux plus grosses, un achat après un clic coûte encore 695 $.",
              "Je n'ai pas rapproché ces achats des commandes de la boutique. Ce sont ceux que Meta s'attribue."
            ]
          },
          {
            "type": "p",
            "text": "Je retiens une chose de juillet : sur ce compte, le nombre de clics et leur prix ne m'ont presque rien dit des achats."
          }
        ]
      },
      {
        "id": "comment-verifier-votre-propre-compte-met",
        "h2": "Comment vérifier votre propre compte Meta Ads ?",
        "blocks": [
          {
            "type": "p",
            "text": "La vérification tient en six étapes, sans rien modifier dans le compte."
          },
          {
            "type": "steps",
            "items": [
              {
                "title": "Contrôlez le comptage",
                "text": "Affichez les achats jour par jour : une longue suite de zéros, alors que la boutique vend, signale un suivi cassé."
              },
              {
                "title": "Affichez l'objectif",
                "text": "Ajoutez la colonne « Objectif » et notez la part du budget qui va à Trafic, à Notoriété et à Ventes."
              },
              {
                "title": "Séparez les clics des vues",
                "text": "Dans le choix des colonnes, comparez les paramètres d'attribution « 7 jours après un clic » et « 1 jour après une vue »."
              },
              {
                "title": "Calculez le coût par achat",
                "text": "Divisez la dépense par les achats après un clic, objectif par objectif."
              },
              {
                "title": "Rapprochez de la boutique",
                "text": "Comparez le total de Meta avec vos commandes des mêmes dates."
              },
              {
                "title": "Notez ce qui change",
                "text": "Écrivez la date de chaque rabais, budget ou nouvelle campagne, pour savoir ensuite ce que vous comparez."
              }
            ]
          }
        ]
      },
      {
        "id": "faut-il-toujours-choisir-l-objectif-vent",
        "h2": "Faut-il toujours choisir l'objectif Ventes ?",
        "blocks": [
          {
            "type": "p",
            "text": "Non : l'objectif Ventes s'appuie sur les achats que le Pixel transmet. Si ce suivi ne marche pas, réparez-le d'abord. Si vous vendez par message ou par téléphone, regardez plutôt l'objectif Prospects ou Interactions. L'objectif Trafic garde son utilité quand la visite est le but, par exemple pour faire lire un article."
          },
          {
            "type": "link",
            "text": "Consultant Meta Ads en Tunisie",
            "href": "/services/meta-ads/"
          }
        ]
      }
    ],
    "faq": [],
    "cta": {
      "title": "Vos publicités amènent-elles des achats ou des clics ?",
      "text": "Le diagnostic de 30 minutes est gratuit. Nous regardons ensemble ce que votre compte Meta Ads compte et ce qu'il cherche, et je vous envoie un compte rendu écrit sous 48 heures.",
      "label": "Réserver un diagnostic"
    }
  },
  // ───────── fin C03 ─────────
  // ───────── R-A05 · Google Ads sans conversion ─────────
  "R-A05": {
    "published": "2026-12-30",
    "meta": "Google Ads sans conversion : 183 clics et 0 demande en décembre sur un compte réel. Calcul du hasard, action muette, page, recherches : l'ordre des contrôles.",
    "answer": "Quand Google Ads dépense sans convertir, vérifiez quatre causes dans cet ordre : trop peu de clics pour juger, une action mal comptée, une page où le visiteur ne peut rien demander, des recherches éloignées de votre offre. Sur le compte montré ici, décembre affiche 183 clics et 0 conversion.",
    "sections": [
      {
        "id": "zero-conversion-en-un-mois-est-ce-normal",
        "h2": "Zéro conversion en un mois, est-ce normal ?",
        "blocks": [
          {
            "type": "p",
            "text": "Un mois à zéro est normal quand le compte reçoit peu de clics. Celui-ci appartient à un fabricant de mobilier pour magasins, que je garde anonyme. Quatre actions y comptent comme conversions : un formulaire envoyé, un clic sur le numéro de téléphone, un appel depuis l'annonce et un clic sur l'adresse e-mail."
          },
          {
            "type": "figure",
            "src": "/preuves/zero-conversion/capture-google-ads-decembre-2026.webp",
            "alt": "Capture Google Ads du 1er au 29 décembre 2026 : 183 clics, 470,51 dollars dépensés, 0 conversion",
            "width": 1293,
            "height": 271,
            "caption": "Tableau des campagnes Google Ads, du 1er au 29 décembre 2026. Montants en dollars. Noms des campagnes floutés pour préserver l'anonymat du client."
          },
          {
            "type": "p",
            "text": "Un mois plus tôt, avec une dépense un peu plus élevée, le même compte en affichait cinq :"
          },
          {
            "type": "figure",
            "src": "/preuves/zero-conversion/capture-google-ads-novembre-2026.webp",
            "alt": "Capture Google Ads du 1er au 30 novembre 2026 : 219 clics, 560,76 dollars dépensés, 5 conversions",
            "width": 1293,
            "height": 271,
            "caption": "Tableau des campagnes Google Ads, du 1er au 30 novembre 2026. Montants en dollars. Noms des campagnes floutés pour préserver l'anonymat du client."
          },
          {
            "type": "table",
            "head": [
              "Mois 2026",
              "Clics",
              "Dépense",
              "Conversions"
            ],
            "rows": [
              [
                "Mai",
                "210",
                "569 $",
                "2"
              ],
              [
                "Juin",
                "150",
                "616 $",
                "3"
              ],
              [
                "Juillet",
                "125",
                "508 $",
                "2"
              ],
              [
                "Août",
                "305",
                "603 $",
                "3"
              ],
              [
                "Septembre",
                "301",
                "581 $",
                "2"
              ],
              [
                "Octobre (12 jours de diffusion)",
                "82",
                "217 $",
                "0"
              ],
              [
                "Novembre",
                "219",
                "561 $",
                "5"
              ],
              [
                "Décembre (jusqu'au 29)",
                "183",
                "471 $",
                "0"
              ]
            ]
          },
          {
            "type": "p",
            "text": "De mai à novembre, ce compte obtient 17 conversions pour 1 392 clics, soit une pour 82 clics. À ce rythme, 183 clics donnent zéro conversion environ une fois sur dix, par simple hasard. Décembre seul ne suffit donc pas à conclure. La fin d'année peut aussi jouer, mais le compte ne diffusait pas en décembre 2025 : je ne peux pas comparer."
          }
        ]
      },
      {
        "id": "combien-de-clics-faut-il-pour-s-inquiete",
        "h2": "Combien de clics faut-il pour s'inquiéter ?",
        "blocks": [
          {
            "type": "p",
            "text": "Le seuil dépend de votre taux de conversion habituel, c'est-à-dire la part des clics qui deviennent une demande. Le tableau donne le nombre de clics à partir duquel le hasard seul donnerait zéro moins d'une fois sur vingt, si votre taux n'a pas changé."
          },
          {
            "type": "table",
            "head": [
              "Taux de conversion habituel",
              "Clics sans conversion avant de s'inquiéter"
            ],
            "rows": [
              [
                "0,5 %",
                "598"
              ],
              [
                "1 %",
                "299"
              ],
              [
                "1,2 % (ce compte)",
                "245"
              ],
              [
                "2 %",
                "149"
              ],
              [
                "3 %",
                "99"
              ],
              [
                "5 %",
                "59"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Pour un taux absent du tableau, divisez 300 par votre taux en pourcentage : à 2 %, cela donne 150 clics. Comptez les clics depuis la dernière conversion, pas depuis le début du mois. Ici, 219 clics ont suivi celle du 24 novembre. Au rythme de décembre, 245 clics demandent environ 39 jours et 630 $ depuis la dernière conversion."
          },
          {
            "type": "p",
            "text": "Ce seuil déclenche une vérification, pas l'arrêt des campagnes. Sur plusieurs mois, il se déclenchera parfois à tort. Du 8 septembre au 3 novembre, le même compte a reçu 328 clics sans une seule conversion, avec une pause de diffusion en octobre. Le seuil était dépassé. Novembre a pourtant donné cinq formulaires."
          },
          {
            "type": "p",
            "text": "Attendez aussi quelques jours avant de juger une période récente. Google rattache la conversion à la date du clic : une demande envoyée demain peut encore s'ajouter à la semaine dernière."
          },
          {
            "type": "link",
            "text": "Aide Google Ads : résoudre les problèmes de suivi des conversions",
            "href": "https://support.google.com/google-ads/answer/12674892?hl=fr"
          }
        ]
      },
      {
        "id": "quelle-action-a-cesse-de-compter",
        "h2": "Quelle action a cessé de compter ?",
        "blocks": [
          {
            "type": "p",
            "text": "Le détail par action montre une panne possible que le total cache. J'ai séparé les conversions de ce compte autour du 27 août, date de la dernière conversion par téléphone."
          },
          {
            "type": "figure",
            "src": "/preuves/zero-conversion/conversions-par-action-2026.svg",
            "alt": "Graphique : conversions par type d'action avant et après le 27 août 2026. Téléphone : 7 puis 0. Formulaires : 1 puis 7. Clics e-mail : 2 puis 0",
            "width": 960,
            "height": 400,
            "caption": "Données Google Ads du compte, du 1er mai au 29 décembre 2026, relevé du 30 décembre."
          },
          {
            "type": "p",
            "text": "Les actions liées au téléphone passent de 7 pour 745 clics à 0 pour 830 clics. Six étaient des clics sur le numéro du site, une était un appel depuis l'annonce. Si le rythme n'avait pas changé, le hasard placerait les sept dans la première période moins d'une fois sur cent. Ce calcul vient après coup, sur une date choisie parce qu'elle est la dernière : il désigne une piste, il ne prouve pas la panne. Dans le même temps, les formulaires passent de 1 à 7 : les visiteurs ont pu changer de moyen de contact."
          },
          {
            "type": "p",
            "text": "Le 30 décembre, les deux actions sont actives, le numéro est cliquable sur le site et sa balise vise la bonne action. Je n'ai donc pas encore la cause. Il reste à cliquer sur le numéro en mode test, puis à demander au client si le téléphone sonne toujours. Pour les appels depuis l'annonce, contrôlez aussi la durée minimale : un appel plus court que ce réglage n'est pas compté."
          },
          {
            "type": "p",
            "text": "Un total à zéro peut aussi venir d'un réglage. Google Ads distingue deux colonnes. « Conversions » compte les actions principales, celles que Google utilise pour fixer vos enchères. « Toutes les conversions » ajoute les autres. Si la seconde n'est pas vide, regardez quelle action est classée « secondaire » : vos demandes peuvent s'y trouver. Ici, les deux colonnes sont identiques."
          },
          {
            "type": "link",
            "text": "Aide Google Ads : la colonne « Toutes les conversions »",
            "href": "https://support.google.com/google-ads/answer/3419678?hl=fr"
          },
          {
            "type": "p",
            "text": "Le problème inverse existe aussi : une colonne pleine de fausses conversions."
          },
          {
            "type": "link",
            "text": "Étude de cas : 301 conversions affichées, 34 formulaires",
            "href": "/etudes-de-cas/conversions-faussees-google-ads/"
          }
        ]
      },
      {
        "id": "la-page-permet-elle-de-vous-contacter",
        "h2": "La page permet-elle de vous contacter ?",
        "blocks": [
          {
            "type": "p",
            "text": "Une page sans formulaire demande un effort de plus au visiteur : il doit en chercher un ailleurs. Sur ce compte, la première page de destination, c'est-à-dire la page ouverte après le clic, est un catalogue : elle affiche un numéro de téléphone, mais aucun formulaire de demande."
          },
          {
            "type": "table",
            "head": [
              "Page ouverte après le clic",
              "Formulaire de demande",
              "Clics",
              "Dépense",
              "Conversions"
            ],
            "rows": [
              [
                "Catalogue A",
                "Non",
                "579",
                "1 443 $",
                "3"
              ],
              [
                "Contact",
                "Oui",
                "302",
                "975 $",
                "6"
              ],
              [
                "Tous les produits",
                "Non",
                "276",
                "760 $",
                "2"
              ],
              [
                "Catalogue B",
                "Non",
                "196",
                "472 $",
                "2"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Ces quatre pages reçoivent le plus de clics. Les autres totalisent 3 conversions, et l'appel passé depuis l'annonce n'est rattaché à aucune page. La page Contact obtient deux fois plus de conversions que le catalogue A, avec presque deux fois moins de clics."
          },
          {
            "type": "p",
            "text": "L'écart est fragile. Il repose sur neuf conversions, et trois des six de la page Contact viennent du téléphone, pas du formulaire. Cinq des huit formulaires du compte ont même été envoyés par des visiteurs arrivés sur une page qui n'en a pas. Les pages ne reçoivent pas non plus les mêmes recherches."
          },
          {
            "type": "p",
            "text": "Un formulaire court sur la page qui présente l'offre est donc un test à faire, pas une solution prouvée. Je le préfère à l'envoi de tout le trafic vers la page Contact, où le visiteur ne voit pas l'offre avant de demander."
          }
        ]
      },
      {
        "id": "vos-mots-cles-attirent-ils-les-bonnes-pe",
        "h2": "Vos mots-clés attirent-ils les bonnes personnes ?",
        "blocks": [
          {
            "type": "p",
            "text": "Le rapport sur les termes de recherche montre ce que les gens ont tapé avant de cliquer. En décembre, un clic de ce compte venait d'une recherche de mobilier d'occasion. Le client, lui, fabrique du neuf. Ce type de recherche se bloque avec un mot-clé à exclure."
          },
          {
            "type": "p",
            "text": "Ce rapport est incomplet : Google retire les recherches trop rares, pour des raisons de confidentialité. Ne concluez pas sur les seuls termes visibles. Et demandez avant d'exclure : une recherche qui semble venir d'un particulier peut être une vente pour l'entreprise."
          },
          {
            "type": "link",
            "text": "Aide Google Ads : le rapport sur les termes de recherche",
            "href": "https://support.google.com/google-ads/answer/2472708?hl=fr"
          }
        ]
      },
      {
        "id": "faut-il-payer-ses-clics-moins-cher",
        "h2": "Faut-il payer ses clics moins cher ?",
        "blocks": [
          {
            "type": "p",
            "text": "Un clic moins cher ne donne pas forcément une demande moins chère. Début août, le prix du clic a été plafonné sur ce compte. Voici les deux périodes :"
          },
          {
            "type": "table",
            "head": [
              "Période 2026",
              "Prix moyen du clic",
              "Taux de conversion",
              "Coût par conversion"
            ],
            "rows": [
              [
                "Mai à juillet",
                "3,49 $",
                "1,4 %",
                "242 $"
              ],
              [
                "Août au 29 décembre",
                "2,23 $",
                "0,9 %",
                "243 $"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Le clic coûte 36 % de moins, et le coût par conversion affiché est presque identique. Il repose toutefois sur 7 et 10 conversions. Si le téléphone n'est plus compté depuis fin août, le vrai coût de la seconde période est plus bas. Je ne tranche donc pas."
          },
          {
            "type": "p",
            "text": "Laisser Google fixer les enchères selon les conversions est l'autre option. Avec environ deux conversions par mois, je ne le fais pas ici : le système aurait trop peu d'exemples pour apprendre. La limite de mon choix est connue : la stratégie « Maximiser les clics » cherche des clics, pas des demandes."
          }
        ]
      },
      {
        "id": "dans-quel-ordre-verifier-votre-compte",
        "h2": "Dans quel ordre vérifier votre compte ?",
        "blocks": [
          {
            "type": "p",
            "text": "La vérification tient en six étapes, sans rien modifier dans le compte."
          },
          {
            "type": "steps",
            "items": [
              {
                "title": "Comptez les clics",
                "text": "Partez de la dernière conversion et comparez avec le tableau des seuils."
              },
              {
                "title": "Comparez les deux colonnes",
                "text": "Affichez « Conversions » et « Toutes les conversions » côte à côte."
              },
              {
                "title": "Séparez les actions",
                "text": "Ouvrez « Segmenter », puis « Conversions », puis « Action de conversion », et cherchez celle qui s'est arrêtée."
              },
              {
                "title": "Testez chaque action",
                "text": "Envoyez un formulaire et cliquez sur le numéro avec Google Tag Assistant, l'outil de contrôle des balises. Prévenez la personne qui reçoit les demandes."
              },
              {
                "title": "Ouvrez vos pages",
                "text": "Sur un téléphone, vérifiez que chaque page de destination permet d'envoyer une demande."
              },
              {
                "title": "Lisez les recherches",
                "text": "Notez celles qui sortent de votre offre, puis validez la liste avec la personne qui vend."
              }
            ]
          },
          {
            "type": "p",
            "text": "Si les six contrôles sont bons et que le seuil est dépassé, regardez l'offre elle-même : le prix, le délai, la zone livrée. Google Ads ne corrige pas ces points."
          },
          {
            "type": "link",
            "text": "Consultant Google Ads en Tunisie",
            "href": "/services/google-ads/"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Quel est un bon taux de conversion sur Google Ads ?",
        "a": "Un bon taux de conversion est celui qui rend vos ventes rentables. Un compte à 1 % peut gagner de l'argent si chaque vente rapporte beaucoup, et un compte à 5 % peut en perdre. Comparez-vous d'abord à vos propres mois précédents."
      },
      {
        "q": "Combien de temps attendre avant d'arrêter une campagne ?",
        "a": "Raisonnez en clics, pas en jours. Avec un taux habituel de 1 %, il faut environ 300 clics sans conversion avant de soupçonner un problème. Vérifiez alors le suivi avant d'arrêter quoi que ce soit."
      },
      {
        "q": "Google Ads est-il rentable avec un petit budget ?",
        "a": "La réponse dépend de votre marge. Sur ce compte, une conversion coûte 243 $ en moyenne depuis mai. C'est rentable seulement si le bénéfice d'une vente couvre le coût de toutes les demandes nécessaires pour la signer."
      }
    ],
    "cta": {
      "title": "Votre compte Google Ads affiche zéro ?",
      "text": "Le diagnostic de 30 minutes est gratuit. Nous cherchons ensemble si votre zéro vient du hasard, du suivi, de la page ou des recherches, et je vous envoie un compte rendu écrit sous 48 heures.",
      "label": "Réserver un diagnostic"
    }
  },
  // ───────── fin R-A05 ─────────
  // ───────── C01 · Étude de cas : conversions Google Ads faussées ─────────
  "C01": {
    "published": "2026-12-30",
    "meta": "Conversions Google Ads faussées : 301 affichées en mars 2026, dont 267 visites en magasin estimées et 34 formulaires. Diagnostic, suite et limites.",
    "answer": "En mars 2026, le compte Google Ads d'un de mes clients affiche 301 conversions à 9,94 $ chacune. Ce total additionne 267 visites en magasin, estimées par Google, et 34 formulaires. Rapporté aux seuls formulaires, le coût monte à 88 $. Les 139 appels du mois sont comptés à part.",
    "sections": [
      {
        "id": "que-contenait-la-colonne-conversions",
        "h2": "Que contenait la colonne « Conversions » ?",
        "blocks": [
          {
            "type": "p",
            "text": "Neuf conversions sur dix, en mars, étaient des visites en magasin. Le client est une entreprise de services qui a des succursales. Client anonymisé à sa demande. Ses campagnes suivent les demandes envoyées par formulaire. Google estime en plus combien de personnes se rendent dans une succursale après avoir vu une annonce ou cliqué dessus."
          },
          {
            "type": "figure",
            "src": "/preuves/conversions-faussees/conversions-visites-formulaires-2026.svg",
            "alt": "Graphique : conversions déclarées par mois, réparties entre visites en magasin et formulaires, de janvier à juillet 2026",
            "width": 960,
            "height": 470,
            "caption": "Données Google Ads du compte, relevé du 30 décembre 2026, en dollars. Client anonymisé à sa demande."
          },
          {
            "type": "table",
            "head": [
              "Mois 2026",
              "Dépense",
              "Conversions affichées",
              "Dont visites",
              "Dont formulaires",
              "Coût affiché",
              "Coût par formulaire"
            ],
            "rows": [
              [
                "Janvier",
                "3 098 $",
                "54",
                "9",
                "45",
                "57 $",
                "69 $"
              ],
              [
                "Février",
                "2 976 $",
                "241",
                "184",
                "57",
                "12 $",
                "52 $"
              ],
              [
                "Mars",
                "2 993 $",
                "301",
                "267",
                "34",
                "10 $",
                "88 $"
              ],
              [
                "Avril",
                "2 878 $",
                "108,5",
                "45",
                "63,5",
                "27 $",
                "45 $"
              ],
              [
                "Mai",
                "2 960 $",
                "72",
                "0",
                "72",
                "41 $",
                "41 $"
              ]
            ]
          },
          {
            "type": "p",
            "text": "De janvier à mars, le coût affiché passe de 57 à 10 $. Les formulaires, eux, passent de 45 à 57, puis à 34. Avec la seule colonne « Conversions », mars était le meilleur des cinq mois. C'était le pire pour les formulaires."
          },
          {
            "type": "p",
            "text": "Les demi-conversions viennent de l'attribution : Google peut répartir une même demande entre plusieurs clics."
          },
          {
            "type": "p",
            "text": "Les appels passés depuis les annonces n'entrent pas dans cette colonne : 139 en mars, 166 en mai. Je les laisse à part, car Google Ads ne dit pas s'ils viennent d'un prospect ou d'un client existant."
          }
        ]
      },
      {
        "id": "quel-indice-montre-que-le-chiffre-est-fa",
        "h2": "Quel indice montre que le chiffre est faux ?",
        "blocks": [
          {
            "type": "p",
            "text": "En mars, trois campagnes déclarent ensemble 267 visites pour 257 clics. L'une d'elles en compte 144 pour 66 clics. Ce sont des campagnes Performance Max, un format où Google choisit lui-même où diffuser l'annonce : recherche, Maps, YouTube, Gmail ou Discover. Dans la colonne « Conversions », toutes les visites viennent de ces trois campagnes."
          },
          {
            "type": "figure",
            "src": "/preuves/conversions-faussees/capture-google-ads-mars-2026.webp",
            "alt": "Capture du rapport Google Ads de mars 2026 : 301 conversions à 9,94 dollars, dont 262 dans la colonne des conversions après affichage",
            "width": 1568,
            "height": 462,
            "caption": "Capture de l'éditeur de rapports Google Ads, du 1er au 31 mars 2026. Client anonymisé à sa demande : noms des campagnes floutés, devise masquée."
          },
          {
            "type": "p",
            "text": "La colonne « View-through conv. » compte les conversions après affichage : la personne a vu l'annonce sans cliquer. Elle indique 262 en mars. Dans ce compte, ces 262 conversions sont toutes des visites en magasin. Google décrit d'ailleurs ces visites comme des « valeurs modélisées » : une estimation statistique, pas un comptage à l'entrée."
          },
          {
            "type": "link",
            "text": "Aide Google Ads : les conversions « visites en magasin »",
            "href": "https://support.google.com/google-ads/answer/6100636?hl=fr"
          }
        ]
      },
      {
        "id": "ou-est-parti-le-budget",
        "h2": "Où est parti le budget ?",
        "blocks": [
          {
            "type": "p",
            "text": "En février et en mars, l'essentiel du budget Performance Max est parti sur Google Maps. Une action de conversion dite « principale » entre dans la colonne « Conversions » et sert aux enchères, à condition que la campagne utilise son objectif. Les enchères, c'est le montant que Google mise pour vous à chaque affichage possible. Le système cherche donc à obtenir plus de ces actions, et la visite était la moins chère : 1,60 $ en mars."
          },
          {
            "type": "table",
            "head": [
              "Mois 2026",
              "Dépense Performance Max",
              "Google Maps",
              "Recherche Google",
              "Gmail et Discover",
              "Formulaires"
            ],
            "rows": [
              [
                "Janvier",
                "386 $",
                "6 %",
                "57 %",
                "29 %",
                "9"
              ],
              [
                "Février",
                "409 $",
                "72 %",
                "23 %",
                "4 %",
                "3"
              ],
              [
                "Mars",
                "428 $",
                "84 %",
                "13 %",
                "3 %",
                "2"
              ],
              [
                "Avril",
                "322 $",
                "22 %",
                "74 %",
                "4 %",
                "6"
              ],
              [
                "Mai",
                "352 $",
                "0 %",
                "79 %",
                "19 %",
                "11"
              ],
              [
                "Juin",
                "664 $",
                "0 %",
                "54 %",
                "44 %",
                "6"
              ],
              [
                "Juillet",
                "728 $",
                "0 %",
                "38 %",
                "57 %",
                "15"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Le reste, 7 % au plus, va à YouTube et au Réseau Display, les bannières affichées sur d'autres sites."
          },
          {
            "type": "link",
            "text": "Aide Google Ads : actions de conversion principales et secondaires",
            "href": "https://support.google.com/google-ads/answer/11461796?hl=fr"
          }
        ]
      },
      {
        "id": "d-ou-venait-l-erreur",
        "h2": "D'où venait l'erreur ?",
        "blocks": [
          {
            "type": "p",
            "text": "L'erreur de 2026 venait d'un réglage manuel du 22 janvier, visible dans l'historique des modifications du compte."
          },
          {
            "type": "table",
            "head": [
              "Date",
              "Origine",
              "Changement"
            ],
            "rows": [
              [
                "22 janvier",
                "Réglage manuel",
                "Les visites entrent dans les conversions, à 50 $ chacune"
              ],
              [
                "3 mars",
                "Réglage manuel",
                "La valeur passe à 10 $. Une visite peut compter 30 jours après un simple affichage, contre 1 jour avant"
              ],
              [
                "7 avril",
                "Réglage manuel",
                "Les visites sortent des conversions"
              ],
              [
                "8 avril",
                "Google, application automatique",
                "Google remet les visites dans les conversions"
              ]
            ]
          },
          {
            "type": "p",
            "text": "La dernière ligne est la plus utile à connaître. Google Ads peut appliquer seul certaines de ses recommandations, quand quelqu'un a activé cette option dans le compte. Ici, elle a annulé dès le lendemain soir la correction faite à la main."
          },
          {
            "type": "p",
            "text": "Les visites ne sont pourtant pas revenues dans le total. Leur objectif est aujourd'hui désactivé dans toutes les campagnes actives. Je n'ai pas retrouvé la date de ce second réglage. Il ne protège pas les futures campagnes : l'objectif reste actif par défaut dans le compte. Google continue de les compter dans « Toutes les conversions ». La dépense sur Google Maps, elle, s'arrête le 7 avril, à quelques dollars près."
          },
          {
            "type": "link",
            "text": "Aide Google Ads : gérer l'application automatique des recommandations",
            "href": "https://support.google.com/google-ads/answer/10276359?hl=fr"
          }
        ]
      },
      {
        "id": "qu-est-ce-qui-a-change-apres-le-7-avril",
        "h2": "Qu'est-ce qui a changé après le 7 avril ?",
        "blocks": [
          {
            "type": "p",
            "text": "La colonne « Conversions » ne contient plus que des formulaires, et Performance Max a quitté Google Maps. Entre mars et mai, à dépense presque égale, les formulaires passent de 34 à 72. Le nouveau réglage peut expliquer au plus 9 de ces 38 formulaires, sans que ce soit prouvé."
          },
          {
            "type": "figure",
            "src": "/preuves/conversions-faussees/capture-google-ads-mai-2026.webp",
            "alt": "Capture du rapport Google Ads de mai 2026 : 72 conversions à 41,11 dollars, aucune conversion après affichage",
            "width": 1568,
            "height": 462,
            "caption": "Capture de l'éditeur de rapports Google Ads, du 1er au 31 mai 2026. Client anonymisé à sa demande : noms des campagnes floutés, devise masquée."
          },
          {
            "type": "p",
            "text": "Voici d'où viennent les 38 formulaires supplémentaires :"
          },
          {
            "type": "table",
            "head": [
              "Type de campagne",
              "Mars",
              "Mai",
              "Écart"
            ],
            "rows": [
              [
                "Performance Max",
                "2",
                "11",
                "+9"
              ],
              [
                "Recherche, sur le nom de l'entreprise",
                "7",
                "20",
                "+13"
              ],
              [
                "Recherche, sur les services",
                "24",
                "39",
                "+15"
              ],
              [
                "Recherche, sur les concurrents",
                "1",
                "2",
                "+1"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Seules les campagnes Performance Max comptaient des visites dans leurs conversions. Les 29 autres formulaires viennent de campagnes que ce réglage ne touchait pas. Deux autres causes sont possibles. Au printemps, j'ai restructuré les campagnes Meta Ads de ce client. Le client a aussi mené une promotion à la même période. Une publicité vue sur Facebook peut amener quelqu'un à chercher l'entreprise sur Google, mais ce relevé ne le mesure pas."
          },
          {
            "type": "p",
            "text": "D'autres limites comptent :"
          },
          {
            "type": "list",
            "items": [
              "Mars est le point bas du début d'année. Février comptait 57 formulaires.",
              "En 2025, le mouvement était inverse : 70 formulaires en mars, 43 en mai.",
              "Passer de 2 à 11 formulaires sur Performance Max reste fragile. Juin retombe à 6.",
              "Ce relevé ne rapproche pas les formulaires des ventes signées.",
              "En décembre, mois encore incomplet au relevé, un formulaire coûte 96 $, plus qu'en mars. La dépense est montée à 5 180 $."
            ]
          }
        ]
      },
      {
        "id": "comment-verifier-vos-propres-conversions",
        "h2": "Comment vérifier vos propres conversions ?",
        "blocks": [
          {
            "type": "p",
            "text": "La vérification tient en six étapes, sans rien modifier dans le compte."
          },
          {
            "type": "steps",
            "items": [
              {
                "title": "Affichez le détail",
                "text": "Dans le tableau des campagnes, ouvrez « Segmenter », puis « Conversions », puis « Action de conversion »."
              },
              {
                "title": "Nommez chaque ligne",
                "text": "Demande, appel, achat, visite : notez ce que chaque action représente pour votre entreprise."
              },
              {
                "title": "Recalculez le coût",
                "text": "Divisez la dépense par les seules actions qui sont des demandes ou des ventes, et présentez les appels sur une ligne séparée."
              },
              {
                "title": "Comparez avec les clics",
                "text": "Une campagne qui déclare presque autant de conversions que de clics, ou davantage, demande une explication."
              },
              {
                "title": "Rapprochez du réel",
                "text": "Comptez les demandes reçues dans votre boîte mail ou votre logiciel de suivi des clients, sur les mêmes dates."
              },
              {
                "title": "Ouvrez l'historique des modifications",
                "text": "Filtrez sur « Conversion » : vous verrez quand une action a changé, et si c'est une personne ou Google qui l'a fait."
              }
            ]
          },
          {
            "type": "p",
            "text": "Si une action fausse le total, deux réglages existent. Vous pouvez la passer en « secondaire », ou retirer son objectif de la campagne. Faites les deux, puis regardez aussi les objectifs par défaut du compte. Vérifiez d'abord si la campagne suit un objectif personnalisé : Google s'en sert pour les enchères même quand l'action est secondaire. Contrôlez enfin l'application automatique, depuis la page « Recommandations »."
          }
        ]
      },
      {
        "id": "faut-il-toujours-retirer-les-visites-en-",
        "h2": "Faut-il toujours retirer les visites en magasin ?",
        "blocks": [
          {
            "type": "p",
            "text": "Non : une visite compte quand elle amène des ventes au comptoir. Un magasin de détail ou un restaurant peut avoir raison de payer pour des visites. Donnez-leur alors une valeur tirée de vos ventes : la part des visiteurs qui achètent, multipliée par le panier moyen."
          },
          {
            "type": "p",
            "text": "Ici, une valeur existait : 50 $ par visite, puis 10 $, contre 100 $ pour un formulaire. Une valeur que personne ne peut relier à une vente ne devrait pas guider un budget. Gardez alors les visites dans une colonne à part."
          },
          {
            "type": "link",
            "text": "Consultant Google Ads en Tunisie",
            "href": "/services/google-ads/"
          }
        ]
      }
    ],
    "faq": [],
    "cta": {
      "title": "Vos conversions sont-elles de vraies demandes ?",
      "text": "Le diagnostic de 30 minutes est gratuit. Nous regardons ensemble ce que votre compte Google Ads compte comme conversion, et je vous envoie un compte rendu écrit sous 48 heures.",
      "label": "Réserver un diagnostic"
    }
  },
  // ───────── fin C01 ─────────
  // ───────── R-A01 · Payer Google Ads depuis la Tunisie ─────────
  "R-A01": {
    "published": "2026-12-30",
    "meta": "Payer Google Ads depuis la Tunisie : plafonds de la Banque Centrale, carte technologique, cartes prépayées refusées par Google, points à vérifier.",
    "answer": "Payer Google Ads depuis la Tunisie demande une carte internationale que Google accepte. La Banque Centrale de Tunisie plafonne la carte technologique à 1 000 DT par an pour un particulier et à 10 000 DT pour une société. Google refuse les cartes prépayées : demandez à votre banque si la sienne en est une. Les règles citées ici viennent des circulaires de la Banque Centrale (BCT) et de l'aide Google Ads réglée sur le pays « Tunisie », consultées le 30 décembre 2026. Votre banque peut poser ses propres conditions. Faites-les confirmer avant de lancer une campagne.",
    "sections": [
      {
        "id": "quel-est-le-plafond-de-la-carte-technolo",
        "h2": "Quel est le plafond de la carte technologique ?",
        "blocks": [
          {
            "type": "p",
            "text": "Le plafond de la carte technologique va de 1 000 à 100 000 DT par an, selon votre statut. La Banque Centrale de Tunisie fixe cette allocation annuelle, et votre banque délivre la carte."
          },
          {
            "type": "table",
            "head": [
              "Titulaire",
              "Allocation annuelle maximale",
              "Moyenne par mois",
              "Condition principale"
            ],
            "rows": [
              [
                "Particulier",
                "1 000 DT",
                "83 DT",
                "Nationalité tunisienne, résidence en Tunisie, diplôme au moins équivalent au bac"
              ],
              [
                "Société résidente",
                "10 000 DT",
                "833 DT",
                "Demande auprès de la banque"
              ],
              [
                "Startup labellisée",
                "100 000 DT",
                "8 333 DT",
                "Décision de label en cours de validité"
              ]
            ]
          },
          {
            "type": "p",
            "text": "L'allocation vaut pour une année civile. Elle couvre toutes vos dépenses autorisées, pas seulement Google. Un hébergement ou une licence de logiciel payés avec la même carte réduisent ce qui reste pour la publicité en ligne."
          },
          {
            "type": "p",
            "text": "Avant 2019, la carte des sociétés était réservée à quelques secteurs, comme l'informatique ou le conseil. Cette condition a disparu le 30 janvier 2019 : la circulaire 2019-02 parle de « toute société résidente »."
          },
          {
            "type": "figure",
            "src": "/preuves/payer-google-ads/circulaire-bct-2019-02-article-14.png",
            "alt": "Extrait de la circulaire BCT 2019-02 : la société résidente obtient 10 000 DT par an, 100 000 DT avec le label Startup",
            "width": 1182,
            "height": 933,
            "caption": "Article 14 (nouveau), circulaire BCT 2019-02 du 30 janvier 2019."
          },
          {
            "type": "link",
            "text": "Lire la circulaire BCT 2019-02",
            "href": "https://www.bct.gov.tn/bct/siteprod/documents/Cir_2019_02_fr.pdf"
          },
          {
            "type": "p",
            "text": "Vous travaillez en entreprise individuelle ? Le texte parle de « société ». Demandez à votre banque quel plafond elle applique à votre cas."
          }
        ]
      },
      {
        "id": "la-publicite-fait-elle-partie-des-depens",
        "h2": "La publicité fait-elle partie des dépenses autorisées ?",
        "blocks": [
          {
            "type": "p",
            "text": "La publicité figure dans la liste des dépenses autorisées par la circulaire BCT 2016-09, à côté de l'hébergement, des abonnements et des licences de logiciel. Le texte vise les entreprises comme les particuliers."
          },
          {
            "type": "p",
            "text": "Trois obligations accompagnent la carte :"
          },
          {
            "type": "list",
            "items": [
              "Fournir à la banque une facture pour chaque paiement.",
              "Signer un engagement sur l'honneur : une seule allocation, dans une seule banque.",
              "Renouveler l'allocation chaque année, par écrit, avec la déclaration fiscale visée par l'administration."
            ]
          },
          {
            "type": "p",
            "text": "Le renouvellement mérite une date dans votre agenda. La banque peut accepter en début d'année la déclaration de l'année d'avant, mais la nouvelle doit arriver au plus tard le 15 juillet. Passé ce délai, elle suspend l'allocation, et vos annonces perdent leur moyen de paiement. Pensez aussi au 1er janvier : Google débite la carte le premier du mois, et ce débit peut échouer si l'allocation n'est pas encore renouvelée."
          },
          {
            "type": "link",
            "text": "Lire la circulaire BCT 2016-09",
            "href": "https://www.bct.gov.tn/bct/siteprod/documents/Cir_2016_09_fr.pdf"
          }
        ]
      },
      {
        "id": "google-ads-accepte-t-il-la-carte-technol",
        "h2": "Google Ads accepte-t-il la carte technologique ?",
        "blocks": [
          {
            "type": "p",
            "text": "Google Ads accepte les cartes de débit et de crédit Visa ou Mastercard, mais pas les cartes prépayées en post-paiement. Une carte technologique prépayée se heurte donc à cette règle."
          },
          {
            "type": "p",
            "text": "Google Ads propose seulement deux réglages aux comptes tunisiens. Le premier est le post-paiement : vos annonces passent, puis Google débite la carte. Le second est la facturation mensuelle, réservée aux gros budgets."
          },
          {
            "type": "figure",
            "src": "/preuves/payer-google-ads/google-ads-parametres-paiement-tunisie.png",
            "alt": "Aide Google Ads réglée sur la Tunisie : deux paramètres de paiement, le post-paiement et la facturation mensuelle",
            "width": 1600,
            "height": 1004,
            "caption": "Aide Google Ads, pays « Tunisie », relevé du 30 décembre 2026."
          },
          {
            "type": "link",
            "text": "Voir les paramètres de paiement dans l'aide Google Ads",
            "href": "https://support.google.com/google-ads/answer/2375432?hl=fr"
          },
          {
            "type": "p",
            "text": "Le prépaiement, qui consiste à charger le compte avant la diffusion, n'est pas ouvert. La Tunisie figure dans la liste des pays où il est indisponible. Une carte prépayée n'a donc pas d'autre entrée dans un compte Google Ads tunisien."
          },
          {
            "type": "figure",
            "src": "/preuves/payer-google-ads/google-ads-prepaiement-indisponible-tunisie.png",
            "alt": "Liste de Google des pays sans prépaiement, avec la Tunisie encadrée",
            "width": 1600,
            "height": 810,
            "caption": "Pays où le prépaiement n'est pas disponible, aide Google Ads. Liste abrégée pour l'affichage."
          },
          {
            "type": "figure",
            "src": "/preuves/payer-google-ads/google-ads-carte-prepayee-refusee-tunisie.png",
            "alt": "Remarque de Google : les cartes prépayées ne sont pas acceptées pour le post-paiement",
            "width": 1600,
            "height": 350,
            "caption": "Règle de Google sur les cartes prépayées, aide Google Ads."
          },
          {
            "type": "link",
            "text": "Voir les modes de paiement dans l'aide Google Ads",
            "href": "https://support.google.com/google-ads/answer/2375433?hl=fr"
          },
          {
            "type": "p",
            "text": "Certaines cartes technologiques sont bien prépayées. BTK Bank présente la sienne comme « une carte internationale prépayée et rechargeable »."
          },
          {
            "type": "link",
            "text": "Voir la carte technologique de BTK Bank",
            "href": "https://www.btkbank.com/site/fr/article.php?id_article=190"
          },
          {
            "type": "p",
            "text": "Un annonceur tunisien décrivait déjà ce refus en décembre 2019 sur le forum d'aide de Google. Quatre-vingts personnes ont signalé la même question, et la discussion a été fermée sans réponse."
          },
          {
            "type": "link",
            "text": "Lire la discussion sur le forum Google Ads",
            "href": "https://support.google.com/google-ads/thread/22570206?hl=fr"
          },
          {
            "type": "p",
            "text": "Cet article ne dit pas quelles cartes passent aujourd'hui : aucune n'a été testée pour l'écrire. Posez la question à votre banque."
          }
        ]
      },
      {
        "id": "que-demander-a-la-banque-avant-de-comman",
        "h2": "Que demander à la banque avant de commander la carte ?",
        "blocks": [
          {
            "type": "p",
            "text": "Demandez d'abord à la banque si la carte est prépayée. La réponse décide du reste."
          },
          {
            "type": "list",
            "items": [
              "La carte est-elle enregistrée comme carte prépayée, de débit ou de crédit ?",
              "Le paiement à Google Ads est-il autorisé, y compris les débits automatiques ?",
              "Quel est le montant maximal par opération ?",
              "Quels frais s'ajoutent : cotisation, recharge, conversion en devises ?",
              "Quels documents faut-il fournir, et à quelle date renouveler ?"
            ]
          },
          {
            "type": "p",
            "text": "Demandez une réponse écrite. Si la carte est prépayée, voyez avec la banque si votre situation donne droit à une autre carte internationale, de débit ou de crédit, utilisable légalement pour la publicité. Une carte liée à un compte en devises est une piste à lui soumettre. Le virement sur facture, décrit plus bas, ne convient qu'aux entreprises qui dépensent déjà beaucoup sur Google Ads."
          }
        ]
      },
      {
        "id": "comment-ajouter-la-carte-dans-google-ads",
        "h2": "Comment ajouter la carte dans Google Ads ?",
        "blocks": [
          {
            "type": "p",
            "text": "La carte s'ajoute à la création du compte Google Ads, sur la page des informations de facturation. Vérifiez trois choix avant de valider : le pays, la devise et le fuseau horaire."
          },
          {
            "type": "steps",
            "items": [
              {
                "title": "Choisissez la Tunisie comme pays de facturation si votre entreprise y est établie",
                "text": "Ce pays détermine les options de paiement."
              },
              {
                "title": "Choisissez la devise parmi celles que Google propose",
                "text": "Elle ne se modifie plus ensuite, comme le fuseau horaire : en changer oblige à ouvrir un autre compte."
              },
              {
                "title": "Vérifiez le profil de paiement créé par Google : type « Organisation » ou « Particulier », nom légal et adresse",
                "text": ""
              },
              {
                "title": "Ajoutez la carte, puis envoyez",
                "text": ""
              },
              {
                "title": "Prévoyez une retenue temporaire sur la carte",
                "text": "Google indique qu'elle disparaît en général au bout d'une semaine."
              }
            ]
          },
          {
            "type": "p",
            "text": "Google débite ensuite la carte le premier jour du mois, ou plus tôt si vos dépenses atteignent le seuil de paiement du compte. Ce seuil augmente chaque fois que vous l'atteignez avant la fin du mois, sans courriel ni notification. Consultez-le dans Facturation, puis Récapitulatif, et gardez une provision supérieure."
          },
          {
            "type": "p",
            "text": "Fixez aussi le budget de vos campagnes à partir du plafond. Une société qui réserve toute son allocation à Google Ads dispose de 833 DT par mois en moyenne."
          },
          {
            "type": "link",
            "text": "Voir comment je calcule un budget Google Ads",
            "href": "/services/google-ads/"
          }
        ]
      },
      {
        "id": "que-faire-si-google-ads-affiche-un-paiem",
        "h2": "Que faire si Google Ads affiche un paiement refusé ?",
        "blocks": [
          {
            "type": "p",
            "text": "Un paiement refusé se règle avec votre banque, sauf si la carte est prépayée. Dans ce cas, la règle vient de Google et il faut une autre carte. Pour les autres refus, Google précise que la décision vient de la banque et que son assistance ne peut pas intervenir. Le motif, s'il est connu, s'affiche dans Facturation, puis Récapitulatif."
          },
          {
            "type": "table",
            "head": [
              "Motif affiché",
              "Ce que vous vérifiez"
            ],
            "rows": [
              [
                "Fonds insuffisants",
                "Le solde de la carte et le reste de votre allocation annuelle"
              ],
              [
                "Limite dépassée",
                "Le montant maximal par opération"
              ],
              [
                "Paiement en ligne ou à l'étranger non permis",
                "L'autorisation donnée par la banque"
              ],
              [
                "Carte expirée",
                "La date de validité et le renouvellement annuel"
              ],
              [
                "Numéro ou cryptogramme incorrect",
                "La saisie dans Google Ads"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Une fois la cause traitée, ouvrez Facturation, Paramètres, puis Modes de paiement. Cliquez sur « Corriger » à côté de la carte, sur « Réessayer », puis sur « Payer maintenant »."
          },
          {
            "type": "link",
            "text": "Voir l'aide Google Ads sur les paiements refusés",
            "href": "https://support.google.com/google-ads/answer/15678710?hl=fr"
          },
          {
            "type": "p",
            "text": "N'utilisez pas la carte technologique d'un proche. Elle est nominative, et son titulaire s'est engagé par écrit à la réserver aux dépenses prévues par la circulaire."
          }
        ]
      },
      {
        "id": "comment-payer-plus-que-le-plafond",
        "h2": "Comment payer plus que le plafond ?",
        "blocks": [
          {
            "type": "p",
            "text": "Dépasser le plafond de la carte demande une autorisation de la Banque Centrale de Tunisie. Les particuliers comme les sociétés peuvent la demander, s'ils justifient leur besoin et obtiennent l'avis favorable du ministère chargé des technologies de la communication."
          },
          {
            "type": "p",
            "text": "Depuis le 1er janvier 2026, la demande se dépose uniquement en ligne, sur la plateforme exop.bct.gov.tn. Une autorisation de transfert non utilisée dans les deux mois devient nulle."
          },
          {
            "type": "link",
            "text": "Lire la circulaire BCT 2025-12 sur les demandes en ligne",
            "href": "https://www.bct.gov.tn/bct/siteprod/documents/Cir_2025_12_fr.pdf"
          },
          {
            "type": "p",
            "text": "Le label Startup relève aussi le plafond : la startup labellisée obtient 100 000 DT par an au lieu de 10 000 DT."
          }
        ]
      },
      {
        "id": "peut-on-payer-google-ads-par-virement-sa",
        "h2": "Peut-on payer Google Ads par virement, sans la carte ?",
        "blocks": [
          {
            "type": "p",
            "text": "La réglementation tunisienne prévoit le virement pour la publicité, et les plafonds ci-dessus ne concernent que la carte. La circulaire 2016-09 demande un contrat, une facture ou une pièce équivalente. Demandez à votre banque si elle l'accepte pour Google et quels documents elle attend."
          },
          {
            "type": "p",
            "text": "Côté Google, le virement passe par la facturation mensuelle. Google vous ouvre une ligne de crédit, envoie une facture chaque mois, et les moyens de règlement dépendent du pays. Google examine l'historique de crédit de l'entreprise et demande notamment :"
          },
          {
            "type": "list",
            "items": [
              "Être immatriculé depuis au moins un an.",
              "Avoir un compte Google Ads actif et en règle depuis six mois.",
              "Avoir dépensé au moins 5 000 $ par mois pendant trois des douze derniers mois, un montant qui peut varier selon le pays."
            ]
          },
          {
            "type": "figure",
            "src": "/preuves/payer-google-ads/google-ads-facturation-mensuelle-tunisie.png",
            "alt": "Conditions de la facturation mensuelle Google Ads : 5 000 dollars par mois pendant trois mois",
            "width": 1600,
            "height": 812,
            "caption": "Conditions de la facturation mensuelle, aide Google Ads, pays « Tunisie »."
          },
          {
            "type": "p",
            "text": "Trois mois à 5 000 $ font 15 000 $, soit environ 47 000 DT à 3,15 DT le dollar (cours interbancaire de la BCT du 29 décembre 2026, arrondi). Une société limitée à 10 000 DT par an n'atteint pas ce niveau avec sa seule carte technologique. Une startup labellisée le peut, avec ses 100 000 DT, si Google accepte sa carte."
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Une entreprise française a-t-elle besoin de la carte technologique ?",
        "a": "Une entreprise établie en France n'a pas besoin de la carte technologique. Les plafonds de la BCT visent les résidents tunisiens. L'entreprise française paie Google directement, avec sa propre carte et dans la devise de son compte, même si son consultant travaille en Tunisie."
      },
      {
        "q": "Peut-on avoir deux cartes technologiques dans deux banques ?",
        "a": "Une seule allocation est permise par titulaire. L'engagement sur l'honneur certifie que vous n'en avez obtenu aucune autre dans une autre banque."
      },
      {
        "q": "Les plafonds de la carte technologique ont-ils changé en 2026 ?",
        "a": "Aucun texte modifiant ces plafonds n'a été trouvé au 30 décembre 2026. Les montants cités viennent des circulaires BCT de 2016 et de 2019. Vérifiez auprès de votre banque avant de bâtir un budget annuel."
      },
      {
        "q": "Les honoraires du consultant passent-ils par la même carte ?",
        "a": "Les honoraires et le budget publicitaire se paient séparément. Vous réglez Google directement, et vous gardez votre moyen de paiement. Mes honoraires se règlent à part, par virement bancaire."
      }
    ],
    "cta": {
      "title": "Vérifier votre budget avant de lancer",
      "text": "Je suis Majed Ayari, consultant Google Ads en Tunisie. Pendant l'appel, je peux vous dire si votre plafond laisse un budget suffisant pour votre objectif, ou s'il vaut mieux commencer par le référencement naturel.",
      "label": "Réserver un diagnostic gratuit de 30 minutes"
    }
  },
  // ───────── fin R-A01 ─────────
  // ───────────────────────── S00 · Services (hub) (chaîne entités → écart → rédaction → humanizer/boileau, 14/10/2026) ─────────────────────────
  S00: {
    "answer": "Je m'appelle Majed Ayari. Je m'occupe de votre référencement sur Google (SEO), de votre présence dans les réponses de ChatGPT et des autres IA (GEO), de Google Ads, de Meta Ads, du suivi des conversions et de l'automatisation avec n8n. Je travaille depuis Hammamet (Tunisie), pour des entreprises en France, au Québec et en Tunisie. Les prix vont de 300 à 2 000 DT hors taxes. Le plus simple : un diagnostic de 30 minutes, puis un audit sur le sujet qui vous préoccupe le plus.",
    "sections": [
      {
        "id": "services",
        "h2": "Mes services, ce qu'ils comprennent et ce qu'ils coûtent",
        "blocks": [
          {
            "type": "p",
            "text": "Chaque service a sa page. Les prix sont fixés en dinars tunisiens (DT), hors taxes. La facture pour la France est en euros."
          },
          {
            "type": "table",
            "head": [
              "Service",
              "Ce que c'est",
              "Prix (DT, hors taxes)"
            ],
            "rows": [
              [
                "Audit SEO",
                "État des lieux du référencement de votre site sur Google, rendu en 1 semaine",
                "500 à 1 500"
              ],
              [
                "Accompagnement SEO",
                "Suivi mensuel : technique, contenu, structure, liens",
                "600 à 2 000 par mois"
              ],
              [
                "Audit de visibilité IA (GEO)",
                "Ce que ChatGPT, Gemini et Perplexity disent de votre entreprise, ou taisent",
                "450 à 1 500"
              ],
              [
                "Audit de compte Google Ads",
                "Où part le budget d'un compte existant",
                "400 à 500"
              ],
              [
                "Gestion Google Ads",
                "Pilotage mensuel des campagnes, au forfait",
                "400 à 1 500 par mois"
              ],
              [
                "Gestion Meta Ads",
                "Campagnes Facebook et Instagram pour obtenir des demandes",
                "400 à 1 500 par mois"
              ],
              [
                "Suivi des conversions",
                "Mise en place de la mesure : ce qui compte comme une vraie demande",
                "500 à 1 200"
              ],
              [
                "Automatisation n8n",
                "n8n relie vos applications entre elles. Je l'utilise pour le reporting et le transfert de demandes",
                "300 à 1 500 par workflow"
              ],
              [
                "Formation SEO",
                "10 h en ligne, 3 personnes maximum, attestation et suivi",
                "800"
              ]
            ]
          },
          {
            "type": "link",
            "text": "SEO",
            "href": "/services/seo/"
          },
          {
            "type": "link",
            "text": "Consultant GEO : référencement IA",
            "href": "/services/geo/"
          },
          {
            "type": "link",
            "text": "Consultant Google Ads : campagnes et audit de compte",
            "href": "/services/google-ads/"
          },
          {
            "type": "link",
            "text": "Consultant Meta Ads : publicité Facebook et Instagram",
            "href": "/services/meta-ads/"
          },
          {
            "type": "link",
            "text": "Suivi des conversions",
            "href": "/services/mesure-conversions/"
          },
          {
            "type": "link",
            "text": "Consultant en automatisation IA : workflows et agents IA",
            "href": "/services/automatisation-ia/"
          },
          {
            "type": "link",
            "text": "Les formations",
            "href": "/formations/"
          }
        ]
      },
      {
        "id": "par-ou-commencer",
        "h2": "Par où commencer selon votre situation",
        "blocks": [
          {
            "type": "p",
            "text": "Inutile de tout activer. Selon votre cas, une seule page suffit pour démarrer."
          },
          {
            "type": "list",
            "items": [
              "Votre site reçoit peu de demandes depuis Google : l'audit SEO.",
              "Google Ads dépense, et vous ne savez pas si cela rapporte : l'audit de compte Google Ads.",
              "Votre entreprise n'apparaît pas quand on interroge ChatGPT : l'audit de visibilité IA.",
              "Vous refaites le même rapport à la main chaque semaine : l'automatisation n8n."
            ]
          },
          {
            "type": "link",
            "text": "Audit SEO",
            "href": "/services/seo/audit-seo/"
          },
          {
            "type": "link",
            "text": "Audit de compte Google Ads",
            "href": "/services/google-ads/audit-compte/"
          },
          {
            "type": "link",
            "text": "Audit de visibilité IA",
            "href": "/services/geo/audit-geo/"
          }
        ]
      },
      {
        "id": "ordre",
        "h2": "Dans quel ordre je travaille",
        "usp": "U1",
        "blocks": [
          {
            "type": "steps",
            "items": [
              {
                "title": "Mesurer",
                "text": "Sur Google Ads, je commence par vérifier ce que le compte considère comme une demande. Un appel très court ou un clic sur un itinéraire n'est pas une demande : je compte ce qui mène à un vrai prospect."
              },
              {
                "title": "Choisir les canaux",
                "text": "Je n'active pas tous les canaux. Je choisis selon votre marché et ce que l'audit montre."
              },
              {
                "title": "Automatiser",
                "text": "Un rapport ou un transfert de demandes refait à la main chaque semaine devient un workflow n8n, une suite d'étapes qui s'exécute seule."
              }
            ]
          },
          {
            "type": "link",
            "text": "Voir ma méthode",
            "href": "/methode/"
          }
        ]
      },
      {
        "id": "tarifs",
        "h2": "Tarifs et conditions",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Les audits sont payants et rendus en 1 semaine.",
              "Les accompagnements mensuels demandent un engagement minimum de 3 mois.",
              "Je ne prends aucun pourcentage sur votre budget publicitaire. La gestion Google Ads est au forfait fixe.",
              "Pas de budget minimum, pas de taille de site minimum.",
              "Paiement par virement bancaire. France : facture en euros, sans taxe. Québec : facture sans taxe. Tunisie : TVA de 19 %.",
              "Mon taux journalier est de 500 DT hors taxes."
            ]
          },
          {
            "type": "link",
            "text": "Voir tous les tarifs",
            "href": "/tarifs/"
          }
        ]
      },
      {
        "id": "preuves",
        "h2": "Ce que j'ai publié",
        "usp": "U2",
        "blocks": [
          {
            "type": "p",
            "text": "Chaque étude de cas donne sa période et sa source."
          },
          {
            "type": "list",
            "items": [
              "SEO : pour habilitations-electrique.fr (CNFSE), les clics Google sont passés de 2 417 à 3 941 par mois en un an, et la position moyenne de 14,0 à 8,1. Source : Search Console.",
              "Intervenant au SEO CAMP Day de Lille, le 11 janvier 2019.",
              "Co-auteur du livre blanc Rocketlinks « Les secrets du netlinking révélés par 9 experts SEO »."
            ]
          },
          {
            "type": "link",
            "text": "Étude de cas SEO",
            "href": "/etudes-de-cas/seo-habilitation-electrique/"
          }
        ]
      },
      {
        "id": "qui",
        "h2": "Qui travaille sur votre dossier, et depuis où",
        "usp": "U3",
        "blocks": [
          {
            "type": "p",
            "text": "C'est moi, du premier échange au dernier rapport. Vous ne réunissez pas trois prestataires pour savoir lequel a généré une demande. Certifications affichées : Google Ads, Display & Video 360, Campaign Manager 360, Klaviyo. Outils : Google Analytics 4, Google Tag Manager, Semrush, Screaming Frog, n8n."
          },
          {
            "type": "p",
            "text": "SEO, référencement IA, Google Ads, Meta Ads, mesure et automatisation : je réalise chaque mission depuis la Tunisie, pour des entreprises en France comme en Tunisie."
          },
          {
            "type": "link",
            "text": "Mon parcours",
            "href": "/a-propos/"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Combien coûte un consultant en marketing digital comme vous ?",
        "a": "Un audit coûte de 400 à 1 500 DT hors taxes selon le service (SEO, GEO, compte Google Ads). Un accompagnement mensuel coûte de 400 à 2 000 DT par mois. Un workflow n8n coûte de 300 à 1 500 DT. Le tableau ci-dessus donne le détail."
      },
      {
        "q": "Par où commencer si je ne sais pas quel service choisir ?",
        "a": "Par un diagnostic de 30 minutes, puis un audit sur votre sujet le plus urgent. L'audit est payant et rendu en 1 semaine."
      },
      {
        "q": "Y a-t-il un engagement minimum ?",
        "a": "Oui, 3 mois minimum pour les accompagnements mensuels."
      },
      {
        "q": "Prenez-vous un pourcentage sur mon budget publicitaire ?",
        "a": "Non. La gestion Google Ads est au forfait fixe. Je n'impose ni budget minimum ni taille de site minimum."
      },
      {
        "q": "Je suis en France : comment se passent la facturation et le paiement ?",
        "a": "Les prix sont fixés en DT, la facture pour la France est en euros et sans taxe. Le paiement se fait par virement bancaire. Je travaille depuis Hammamet."
      },
      {
        "q": "Proposez-vous des formations ?",
        "a": "Oui. La formation SEO dure 10 heures en ligne, pour 3 personnes au maximum, avec une attestation et un suivi. Elle coûte 800 DT."
      }
    ],
    "cta": {
      "title": "Réserver un diagnostic de 30 minutes",
      "text": "Dites-moi où vous en êtes et ce que vous voulez obtenir. Je vous indique par quel service commencer.",
      "label": "Réserver le diagnostic"
    }
  },
  // ───────── S10 · Consultant SEO en Tunisie (seo-contentX, entités + HCU, 24/12/2026 ; remplace l'ancien contenu S10 et la page N01 supprimée) ─────────
  S10: {
    "meta": "Majed Ayari, consultant SEO indépendant en Tunisie depuis 2013, à Hammamet : audit, référencement naturel, netlinking et IA. Tarifs publiés, avis Google, un seul interlocuteur.",
    "answer": "Je suis Majed Ayari, consultant SEO indépendant en Tunisie. Je fais du référencement naturel depuis 2013. Je travaille depuis Hammamet pour des entreprises de toute la Tunisie : audit, stratégie, puis mise en œuvre. Le premier échange est un diagnostic gratuit de 30 minutes. L'audit coûte 500 à 1 500 DT, l'accompagnement 600 à 2 000 DT par mois, hors taxes. Je réponds sous 48 heures. Cette page s'adresse aux entreprises tunisiennes qui ont un site de services, un site de formation ou une boutique en ligne, et qui veulent recevoir plus de demandes de Google.",
    "sections": [
      {
        "id": "l-audit-seo-identifie-les-points-de-bloc",
        "h2": "L'audit SEO identifie les points de blocage de votre site",
        "blocks": [
          {
            "type": "p",
            "text": "L'audit débouche sur un plan d'action classé par priorité. Il est payant et rendu en une semaine. Il couvre six chantiers."
          },
          {
            "type": "table",
            "head": [
              "Chantier",
              "Ce que je regarde",
              "Ce que vous recevez"
            ],
            "rows": [
              [
                "Technique",
                "Indexation, erreurs d'exploration, vitesse de chargement, redirections",
                "Liste d'anomalies classées"
              ],
              [
                "Contenu et entités",
                "Les sujets et les termes que Google associe à chaque requête, comparés à vos pages",
                "Plan de pages et briefs de rédaction"
              ],
              [
                "Structure et maillage interne",
                "Arborescence, liens entre vos pages, pages qui se concurrencent sur la même requête",
                "Arborescence cible et règles de liens"
              ],
              [
                "Données structurées",
                "Le balisage qui décrit votre entreprise et vos services aux moteurs de recherche",
                "Balisage à poser sur les pages concernées"
              ],
              [
                "Netlinking",
                "Qui vous cite, qui cite vos concurrents, qualité des sources",
                "Liste de sources à viser"
              ],
              [
                "Mesure",
                "Search Console, GA4, positions et demandes réellement reçues (appels, WhatsApp)",
                "Tableau de bord lisible"
              ]
            ]
          },
          {
            "type": "p",
            "text": "La mesure compte autant que les autres chantiers : un site peut gagner des clics sans gagner un client."
          }
        ]
      },
      {
        "id": "une-strategie-de-referencement-batie-sur",
        "h2": "Une stratégie de référencement bâtie sur vos requêtes",
        "blocks": [
          {
            "type": "p",
            "text": "Je cible les requêtes que vos clients tapent réellement. Sur habilitations-electrique.fr, c'étaient des questions pratiques : QCM, distances, domaines de tension. La Search Console montrait que le trafic venait de ces questions, pas des pages de vente. J'ai donc renforcé les guides plutôt que de pousser les pages commerciales."
          },
          {
            "type": "p",
            "text": "L'audit débouche sur un plan de pages et des briefs de rédaction. Je traite ensuite les pages qui se concurrencent sur une même requête : fusion, différenciation ou suppression."
          }
        ]
      },
      {
        "id": "netlinking-une-liste-de-sources-sans-lie",
        "h2": "Netlinking : une liste de sources, sans liens douteux",
        "blocks": [
          {
            "type": "p",
            "text": "Le netlinking consiste à obtenir des liens d'autres sites vers le vôtre. J'ai co-écrit le livre blanc de Rocketlinks « Les secrets du netlinking révélés par 9 experts SEO », aux côtés d'Olivier Andrieu (Abondance) et d'Olivier Duffez (WebRankInfo)."
          },
          {
            "type": "p",
            "text": "Pour vos liens, je dresse une liste de sources à viser, sans achat de liens douteux. Je cible deux types de sources : vos partenaires et la presse."
          }
        ]
      },
      {
        "id": "ce-que-chatgpt-gemini-et-perplexity-dise",
        "h2": "Ce que ChatGPT, Gemini et Perplexity disent de votre entreprise",
        "blocks": [
          {
            "type": "p",
            "text": "Une partie des recherches passe désormais par ChatGPT, Gemini ou Perplexity, en plus de Google. Je regarde donc aussi ce que ces outils disent de votre entreprise, et je vous livre un rapport de visibilité."
          },
          {
            "type": "p",
            "text": "Je ne promets pas qu'une IA vous cite. L'audit GEO, distinct de l'audit SEO, coûte de 450 à 1 500 DT, hors taxes."
          },
          {
            "type": "link",
            "text": "Consultant GEO en Tunisie : le service",
            "href": "/services/geo/"
          }
        ]
      },
      {
        "id": "un-resultat-mesure-63-de-clics-en-un-an",
        "h2": "Un résultat mesuré : +63 % de clics en un an",
        "blocks": [
          {
            "type": "p",
            "text": "habilitations-electrique.fr a gagné 63 % de clics en un an. Ce site d'un organisme de formation français (CNFSE) est passé de 2 417 à 3 941 clics Google par mois entre septembre 2025 et septembre 2026. Sa position moyenne est passée de 14,0 à 8,1. La source est la Search Console du site."
          },
          {
            "type": "p",
            "text": "Ces chiffres mesurent la visibilité et les visites venues de Google, pas les inscriptions aux formations."
          },
          {
            "type": "link",
            "text": "Lire l'étude de cas complète",
            "href": "/etudes-de-cas/seo-habilitation-electrique/"
          },
          {
            "type": "p",
            "text": "Ce cas est français. Je n'ai pas encore publié d'étude de cas pour un site tunisien."
          }
        ]
      },
      {
        "id": "comment-choisir-un-consultant-seo-en-tunisie",
        "h2": "Comment choisir un consultant SEO en Tunisie",
        "blocks": [
          {
            "type": "p",
            "text": "Cinq points se vérifient avant de signer, chez moi comme chez un autre consultant ou une agence."
          },
          {
            "type": "table",
            "head": [
              "Critère",
              "Ce qu'il faut demander",
              "Ma réponse"
            ],
            "rows": [
              [
                "Un tarif publié",
                "Le prix de l'audit et du suivi mensuel, par écrit",
                "Audit de 500 à 1 500 DT, suivi de 600 à 2 000 DT par mois, hors taxes"
              ],
              [
                "Des comptes à votre nom",
                "Qui détient la Search Console, Google Analytics et le site",
                "Vos comptes restent à votre nom"
              ],
              [
                "Un résultat daté",
                "Un chiffre, sa période et sa source",
                "+63 % de clics en un an sur habilitations-electrique.fr, source Search Console"
              ],
              [
                "Des avis publics",
                "Des avis lisibles sur une plateforme tierce",
                "Deux avis sur ma fiche Google, reproduits plus bas avec leur lien"
              ],
              [
                "Un interlocuteur direct",
                "Qui fait réellement le travail",
                "Je fais moi-même l'audit et la mise en œuvre"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Aucun classement ne désigne le meilleur consultant SEO en Tunisie. Ces cinq points permettent de comparer sur pièces."
          }
        ]
      },
      {
        "id": "zone-servie",
        "h2": "Où je travaille : Hammamet, toute la Tunisie, la France et le Canada",
        "blocks": [
          {
            "type": "p",
            "text": "Mon bureau est à Hammamet, avenue de la République, dans le gouvernorat de Nabeul. Je travaille à distance pour des entreprises de toute la Tunisie, et aussi pour des entreprises en France et au Canada. Les échanges se font en visio, en français, en arabe ou en anglais."
          },
          {
            "type": "link",
            "text": "Ouvrir ma fiche Google",
            "href": GBP.mapsUrl
          }
        ]
      },
      {
        "id": "suivi-et-rapport-mensuel",
        "h2": "Suivi : un rapport et un appel chaque mois",
        "blocks": [
          {
            "type": "p",
            "text": "L'accompagnement mensuel comprend un rapport commenté et un appel. Le rapport montre les clics, les positions et les demandes reçues. Je l'écris moi-même, en langage simple. Chaque changement important y est noté avec sa raison."
          }
        ]
      },
      {
        "id": "avis-clients",
        "h2": "Avis clients sur Google",
        "blocks": [
          {
            "type": "reviews"
          },
          {
            "type": "link",
            "text": "Voir la page Avis",
            "href": "/avis/"
          }
        ]
      },
      {
        "id": "prix-d-un-consultant-seo-en-tunisie",
        "h2": "Prix d'un consultant SEO en Tunisie",
        "blocks": [
          {
            "type": "p",
            "text": "Les prix sont affichés en dinars tunisiens, hors taxes. Une entreprise en Tunisie est facturée avec la TVA de 19 %."
          },
          {
            "type": "table",
            "head": [
              "Formule",
              "Pour quoi",
              "Prix (hors taxes)",
              "Condition"
            ],
            "rows": [
              [
                "Audit SEO",
                "État des lieux et plan d'action priorisé",
                "500 à 1 500 DT",
                "Payant, rendu en une semaine"
              ],
              [
                "Accompagnement mensuel",
                "Mise en œuvre et suivi : optimisations des pages, maillage, données structurées",
                "600 à 2 000 DT par mois",
                "Engagement minimum de 3 mois"
              ],
              [
                "Mission ponctuelle",
                "Un chantier précis (migration, refonte, silo)",
                "500 DT par jour",
                "—"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Le prix dépend du nombre de pages, des langues et de la présence d'une boutique en ligne. Un devis écrit précise le périmètre avant tout engagement."
          },
          {
            "type": "link",
            "text": "Comparer les prix du SEO en Tunisie",
            "href": "/ressources/seo/prix-seo/"
          },
          {
            "type": "link",
            "text": "Voir tous les tarifs",
            "href": "/tarifs/"
          }
        ]
      },
      {
        "id": "diagnostic-gratuit-ou-audit-payant",
        "h2": "Diagnostic gratuit ou audit payant",
        "blocks": [
          {
            "type": "p",
            "text": "Le diagnostic est gratuit : un appel de 30 minutes, puis un compte rendu écrit avec trois priorités, envoyé sous 48 heures. Ce n'est pas un audit. L'audit SEO est payant, de 500 à 1 500 DT hors taxes, et rendu en une semaine avec un plan d'action complet."
          },
          {
            "type": "steps",
            "items": DIAGNOSTIC_STEPS
          },
          {
            "type": "link",
            "text": "Réserver le diagnostic gratuit",
            "href": "/contact/"
          }
        ]
      },
      {
        "id": "qui-fait-le-travail",
        "h2": "Qui fait le travail",
        "blocks": [
          {
            "type": "p",
            "text": "Je suis consultant indépendant : je fais moi-même le travail, de l'audit à la mise en œuvre. Je fais du SEO depuis 2013. Je suis intervenu au SEO CAMP Day de Lille, le 11 janvier 2019. Mes outils : Screaming Frog, Semrush, la Search Console et Google Analytics 4. Je gère aussi Google Ads et Meta Ads, depuis 2022. Je suis co-auteur du livre blanc « Les secrets du netlinking révélés par 9 experts SEO », publié par Rocketlinks."
          },
          {
            "type": "p",
            "text": "Je travaille seul, ce qui a deux limites :"
          },
          {
            "type": "list",
            "items": [
              "Vous traitez avec une seule personne : en cas d'absence, personne ne prend le relais.",
              "Vous n'avez pas d'équipe par canal : si votre projet en demande une, une agence convient mieux."
            ]
          },
          {
            "type": "link",
            "text": "Voir mon parcours",
            "href": "/a-propos/"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Qui est le meilleur consultant SEO en Tunisie ?",
        "a": "Aucun classement officiel ne le dit. Comparez sur cinq points vérifiables : un tarif publié, des comptes à votre nom, un résultat daté, des avis publics et un interlocuteur direct."
      },
      {
        "q": "Êtes-vous une agence, un consultant ou un freelance ?",
        "a": "Je suis consultant indépendant. Vous traitez avec moi, sans commercial ni chef de projet, et je fais moi-même l'audit et la mise en œuvre."
      },
      {
        "q": "Où lire des avis sur votre travail ?",
        "a": "Sur ma fiche Google, qui compte deux avis, et sur la page Avis de ce site, qui les reproduit avec leur source."
      },
      {
        "q": "Travaillez-vous en direct avec le client ?",
        "a": "Oui. Vous avez un seul interlocuteur, du premier appel au rapport mensuel."
      },
      {
        "q": "Combien coûte un consultant SEO en Tunisie ?",
        "a": "Mon audit SEO coûte 500 à 1 500 DT et mon accompagnement 600 à 2 000 DT par mois, hors taxes. Une mission ponctuelle, par exemple une migration, coûte 500 DT par jour."
      },
      {
        "q": "En combien de temps voit-on les résultats du référencement naturel ?",
        "a": "Je ne donne pas de délai de résultat : chaque site part d'un état différent. Sur habilitations-electrique.fr, la position moyenne est passée de 14,0 à 8,1 entre septembre 2025 et septembre 2026."
      },
      {
        "q": "Garantissez-vous la première position sur Google ?",
        "a": "Non, je ne garantis aucune position sur Google. Le tableau de bord montre les clics, les positions et les demandes reçues."
      },
      {
        "q": "Travaillez-vous pour des entreprises hors de Tunisie ?",
        "a": "Oui, je travaille aussi pour des entreprises en France et au Canada. Une entreprise en France ou au Québec est facturée sans taxe."
      },
      {
        "q": "Quel est votre délai de réponse ?",
        "a": "Je réponds à toute demande sous 48 heures. Vous pouvez m'écrire par le formulaire de contact ou sur WhatsApp, au +216 50 908 530."
      },
      {
        "q": "Proposez-vous une formation SEO ?",
        "a": "Oui, je propose une formation SEO de 10 heures en ligne, à 800 DT."
      }
    ],
    "cta": {
      "title": "Parlons de votre site",
      "text": "Décrivez votre site et votre objectif.",
      "label": "Demander un devis"
    }
  },
  // ───────────────────────── S11 · Audit SEO (chaîne entités → écart → rédaction → humanizer/boileau, 14/10/2026) ─────────────────────────
  S11: {
    "answer": "Un audit SEO est un diagnostic écrit de votre site : ce qui bloque Google, ce qui manque à vos pages, et dans quel ordre corriger. Je le fais moi-même, avec Screaming Frog et Google Search Console. Il coûte de 500 à 1 500 DT hors taxes et il est rendu en 1 semaine, sous forme de fiches d'action que votre développeur peut appliquer.",
    "sections": [
      {
        "id": "contenu",
        "h2": "Ce que contient mon audit SEO",
        "blocks": [
          {
            "type": "p",
            "text": "Quatre volets, du plus mécanique au plus éditorial. Un audit technique n'est que le premier : j'y ajoute le contenu, la structure et la mesure."
          },
          {
            "type": "table",
            "head": [
              "Volet",
              "Ce que je regarde",
              "Ce que vous recevez"
            ],
            "rows": [
              [
                "Technique",
                "Ce que Google peut explorer et indexer (c'est-à-dire garder dans son répertoire), les pages en erreur, les redirections, les balises de titre, et les Core Web Vitals (les mesures de vitesse et de stabilité que Google publie)",
                "Liste d'anomalies classées par impact"
              ],
              [
                "Contenu et entités",
                "Les sujets et les termes que Google attend pour chaque requête. Je compare vos pages à celles qui se positionnent sur vos requêtes",
                "Pages à créer, à fusionner ou à compléter"
              ],
              [
                "Structure et maillage interne",
                "L'arborescence, les pages qui se concurrencent pour la même requête, les liens que vos pages font entre elles (le maillage interne)",
                "Arborescence cible et règles de liens"
              ],
              [
                "Mesure",
                "Ce que Google Search Console montre : vos requêtes, vos pages, vos positions",
                "Les priorités, justifiées par vos chiffres"
              ]
            ]
          }
        ]
      },
      {
        "id": "fiche-action",
        "h2": "Le livrable : des fiches d'action, pas un score",
        "blocks": [
          {
            "type": "p",
            "text": "Un audit qui liste des centaines d'alertes ne dit pas par où commencer. Je présente mes recommandations en fiches d'action, classées par date d'exécution. Chaque fiche répond à cinq questions (modèle de présentation, pas un extrait d'audit client)."
          },
          {
            "type": "steps",
            "items": [
              {
                "title": "Quoi",
                "text": "Le problème, en une phrase, sans jargon."
              },
              {
                "title": "Où cliquer",
                "text": "L'endroit exact : la page, le réglage ou l'outil concerné."
              },
              {
                "title": "Valeur",
                "text": "Ce que la correction apporte, appuyé sur une donnée de votre site."
              },
              {
                "title": "Pourquoi",
                "text": "La raison pour laquelle Google en tient compte."
              },
              {
                "title": "Vérifier",
                "text": "Comment contrôler après coup que c'est corrigé."
              }
            ]
          }
        ]
      },
      {
        "id": "deroulement",
        "h2": "Outils et délai de l'audit",
        "blocks": [
          {
            "type": "p",
            "text": "J'explore votre site avec Screaming Frog, un logiciel qui le parcourt page par page, comme le ferait un robot de Google. J'utilise aussi Google Search Console. L'audit est rendu en 1 semaine."
          },
          {
            "type": "p",
            "text": "[À CONFIRMER : accès à fournir par le client, point de départ du délai d'une semaine, existence d'un débrief]"
          }
        ]
      },
      {
        "id": "prix",
        "h2": "Prix d'un audit SEO et ce qui le fait varier",
        "blocks": [
          {
            "type": "p",
            "text": "L'audit est payant : de 500 à 1 500 DT hors taxes. Le prix est affiché en dinars tunisiens ; les clients en France sont facturés en euros. Paiement par virement bancaire. Il n'y a ni budget minimum ni taille de site minimale."
          },
          {
            "type": "p",
            "text": "Je ne fais pas d'audit gratuit : un outil en ligne donne une première liste d'alertes, pas la priorisation. Le prix monte avec le nombre de pages, les langues et la présence d'une boutique en ligne."
          },
          {
            "type": "link",
            "text": "Voir tous mes tarifs",
            "href": "/tarifs/"
          },
          {
            "type": "link",
            "text": "Comprendre le prix du SEO",
            "href": "/ressources/seo/prix-seo/"
          }
        ]
      },
      {
        "id": "choisir",
        "h2": "Outil gratuit, agence ou freelance : quel audit choisir",
        "blocks": [
          {
            "type": "table",
            "head": [
              "Option",
              "Pour qui",
              "Limite"
            ],
            "rows": [
              [
                "Outil gratuit en ligne",
                "Un premier coup d'œil, un petit site",
                "Il liste des alertes ; la priorisation et le lien avec vos données restent à faire"
              ],
              [
                "Agence",
                "Un site très grand ou plusieurs intervenants à coordonner",
                "Dans une grande structure, demandez qui fait réellement l'analyse"
              ],
              [
                "Mon audit",
                "Une PME qui veut un plan applicable par son développeur",
                "Un seul intervenant : c'est moi, sans équipe de production derrière"
              ]
            ]
          },
          {
            "type": "link",
            "text": "Freelance ou agence SEO : comment choisir",
            "href": "/ressources/choisir/freelance-ou-agence-seo/"
          },
          {
            "type": "p",
            "text": "Le même travail existe pour la visibilité dans les moteurs d'IA et pour les sites qui visent plusieurs pays :"
          },
          {
            "type": "link",
            "text": "Audit GEO (visibilité dans les IA)",
            "href": "/services/geo/audit-geo/"
          },
          {
            "type": "link",
            "text": "SEO international",
            "href": "/services/seo/seo-international/"
          }
        ],
        "usp": "U3"
      },
      {
        "id": "preuve",
        "h2": "Un cas SEO publié : habilitations-electrique.fr",
        "usp": "U2",
        "blocks": [
          {
            "type": "p",
            "text": "Ce cas n'est pas un audit seul : c'est un accompagnement SEO d'un an sur un site de formation, mené à partir des données de la Search Console. Entre septembre 2025 et septembre 2026, les clics Google sont passés de 2 417 à 3 941 par mois, et la position moyenne de 14,0 à 8,1."
          },
          {
            "type": "p",
            "text": "Limites : ces chiffres mesurent la visibilité et les visites venues de Google, pas les inscriptions aux formations, et ils ne prouvent pas ce qu'un audit seul produirait. Source : Google Search Console du client."
          },
          {
            "type": "link",
            "text": "Lire l'étude de cas complète",
            "href": "/etudes-de-cas/seo-habilitation-electrique/"
          }
        ]
      },
      {
        "id": "apres",
        "h2": "Et après l'audit ?",
        "blocks": [
          {
            "type": "p",
            "text": "L'audit s'arrête au document : il dit quoi corriger et dans quel ordre. Les corrections peuvent être appliquées par votre développeur. Si vous voulez que je m'en occupe, c'est un accompagnement SEO mensuel (600 à 2 000 DT par mois, engagement minimum de 3 mois)."
          },
          {
            "type": "link",
            "text": "Voir l'accompagnement SEO",
            "href": "/services/seo/"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Combien coûte un audit SEO ?",
        "a": "De 500 à 1 500 DT hors taxes. Les clients en France sont facturés en euros. Pour la France et le Québec, la facture est sans taxe ; pour la Tunisie, la TVA de 19 % s'ajoute."
      },
      {
        "q": "En combien de temps recevez-vous l'audit ?",
        "a": "Il est rendu en 1 semaine."
      },
      {
        "q": "L'audit SEO est-il gratuit ?",
        "a": "Non. Des outils en ligne donnent une liste d'alertes gratuite. Mon audit est payant et rendu en 1 semaine."
      },
      {
        "q": "Que faut-il me fournir pour commencer ?",
        "a": "[À CONFIRMER : accès et informations à fournir pour démarrer l'audit]"
      },
      {
        "q": "Un audit garantit-il de meilleures positions ?",
        "a": "Non. L'audit dit quoi corriger et dans quel ordre. Les positions dépendent ensuite de ce qui est appliqué, de votre concurrence et de Google. Je ne promets aucun résultat."
      },
      {
        "q": "Un audit technique suffit-il ?",
        "a": "Il ne couvre que le premier volet : exploration, indexation, vitesse. Mon audit y ajoute le contenu, la structure et la mesure, parce qu'un site sans erreur technique peut quand même manquer de pages utiles."
      },
      {
        "q": "Faut-il un budget minimum ou un site d'une taille minimale ?",
        "a": "Non. Il n'y a ni budget minimum ni taille de site minimale."
      }
    ],
    "cta": {
      "title": "Demandez votre audit SEO",
      "text": "Dites-moi l'adresse de votre site et votre objectif. Je vous indique le prix, dans la fourchette de 500 à 1 500 DT.",
      "label": "Demander un audit"
    }
  },
  // ───────────────────────── S12 · SEO international (chaîne entités → écart → rédaction → humanizer/boileau, 14/10/2026) ─────────────────────────
  S12: {
    "answer": "Le SEO international, ou référencement international, rend un site visible dans Google de chaque pays et de chaque langue visés. Il devient utile dès qu'un même site vise plusieurs marchés, par exemple la France, le Canada et la Tunisie. Je suis Majed Ayari, consultant depuis Hammamet (Tunisie). L'audit coûte de 500 à 1 500 DT.",
    "sections": [
      {
        "id": "quand",
        "h2": "Quand le SEO international devient nécessaire",
        "blocks": [
          {
            "type": "p",
            "text": "Un site qui vise un seul pays n'a pas besoin de SEO international. Le sujet se pose quand un même site doit être trouvé dans plusieurs marchés : une boutique qui livre en France et au Canada, un exportateur tunisien qui vend en Europe, une entreprise qui garde une version française et une version anglaise."
          },
          {
            "type": "list",
            "items": [
              "Vos pages françaises s'affichent au Canada alors que vous avez une version pour le Québec.",
              "Deux versions de la même page se font concurrence dans Google.",
              "Votre site est traduit, mais vos ventes à l'étranger ne suivent pas.",
              "Vous préparez une ouverture sur un nouveau marché et vous devez choisir la structure du site avant de publier."
            ]
          },
          {
            "type": "p",
            "text": "Multilingue ou international : un site multilingue propose plusieurs langues. Un site international cible aussi des pays, avec parfois la même langue dans deux pays (le français de France et le français du Canada). Le deuxième cas est le plus délicat à gérer. Dans les deux cas, la stratégie commence par une question : quel marché apporte quelles demandes ? Une boutique en ligne (e-commerce) ajoute des questions de devises et de livraison, que le site doit afficher clairement par pays."
          }
        ]
      },
      {
        "id": "structure",
        "h2": "Domaine, sous-domaine ou sous-répertoire : comment choisir",
        "blocks": [
          {
            "type": "p",
            "text": "C'est la première décision, et la plus difficile à défaire. Voici comment je compare les trois options. Cette grille n'est pas une règle : l'audit tranche pour votre site."
          },
          {
            "type": "table",
            "head": [
              "Structure",
              "Exemple",
              "Plus",
              "Moins"
            ],
            "rows": [
              [
                "Domaine par pays (ccTLD)",
                "monsite.fr, monsite.ca, monsite.tn",
                "Signal de pays très clair pour Google et pour vos visiteurs",
                "Un site à construire, héberger et faire connaître par pays"
              ],
              [
                "Sous-domaine",
                "ca.monsite.com",
                "Hébergement séparé possible, mise en place rapide",
                "Selon les cas, Google peut le traiter comme un site distinct du site principal"
              ],
              [
                "Sous-répertoire",
                "monsite.com/fr-ca/",
                "Un seul site à faire grandir, maintenance simple",
                "Moins de séparation technique entre les pays"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Le choix dépend de votre budget, du nombre de pays et du contenu local que vous pouvez publier. Je recommande la structure la plus simple que vous pouvez tenir dans la durée."
          },
          {
            "type": "link",
            "text": "Voir l'audit SEO",
            "href": "/services/seo/audit-seo/"
          }
        ]
      },
      {
        "id": "hreflang",
        "h2": "Hreflang : à quoi il sert et les erreurs que je vérifie",
        "blocks": [
          {
            "type": "p",
            "text": "Hreflang est une annotation (balise dans la page, en-tête HTTP ou sitemap) qui indique à Google quelle version d'une page correspond à quelle langue et à quel pays. Elle aide Google à montrer la bonne version à chaque visiteur. Elle ne remplace ni la traduction ni le contenu local."
          },
          {
            "type": "p",
            "text": "Exemples de codes : fr-FR pour le français de France, fr-CA pour le français du Canada, fr-TN pour le français de Tunisie. Chaque code associe une langue et, si besoin, un pays. Chaque page doit aussi se citer elle-même dans la liste, et une version « x-default » peut servir de page de repli pour les visiteurs hors des pays prévus."
          },
          {
            "type": "p",
            "text": "Les erreurs que je cherche en premier dans un audit :"
          },
          {
            "type": "list",
            "items": [
              "Les liens ne sont pas réciproques : la page A pointe vers B, mais B ne pointe pas vers A.",
              "Le code de langue ou de pays est faux (par exemple « en-UK » au lieu de « en-GB »).",
              "Une version pointe vers une page redirigée ou en erreur.",
              "Les versions sont presque identiques : Google peut les regrouper comme du contenu dupliqué.",
              "L'annotation est présente sur certaines pages seulement."
            ]
          },
          {
            "type": "p",
            "text": "Ces points se contrôlent avec un crawl Screaming Frog et la lecture du code des pages. La Search Console sert ensuite à mesurer les impressions par pays, pas à valider le hreflang."
          }
        ]
      },
      {
        "id": "contenu",
        "h2": "Mots-clés et contenu : un marché, un vocabulaire",
        "blocks": [
          {
            "type": "p",
            "text": "Traduire un texte ne suffit pas. Un même service ne se cherche pas avec les mêmes mots en France, au Québec et en Tunisie, et la concurrence n'est pas la même. Je pars donc des requêtes de chaque marché, avec les données de Google Search Console et Semrush. Le référencement naturel de chaque version se juge sur ses propres requêtes."
          },
          {
            "type": "p",
            "text": "Pour mes campagnes Google Ads, je construis les mots-clés en français et en arabe. En SEO, la traduction elle-même reste à confier à un traducteur qui connaît le marché : je ne fais pas de traduction, je vérifie que le contenu final vise les bonnes requêtes."
          },
          {
            "type": "link",
            "text": "Lire : visibilité IA en arabe",
            "href": "/ressources/geo/geo-en-arabe/"
          }
        ]
      },
      {
        "id": "versions",
        "h2": "Google France, Google Canada, Google Tunisie : pas les mêmes résultats",
        "blocks": [
          {
            "type": "p",
            "text": "Une même requête ne donne pas la même page de résultats selon le pays et la langue du visiteur. Votre concurrent n'est donc pas le même sur Google France et sur Google Canada, et une page bien placée dans un pays peut rester invisible dans l'autre."
          },
          {
            "type": "p",
            "text": "Pour le savoir, il faut comparer les résultats de chaque marché. La Search Console, filtrée par pays, montre où le site est déjà visible et où il ne l'est pas du tout. Voici ce que je propose de regarder :"
          },
          {
            "type": "list",
            "items": [
              "Quelles requêtes vous amènent déjà des visiteurs dans chaque pays.",
              "Quelles pages s'affichent dans le mauvais pays.",
              "Quels concurrents locaux dominent chaque marché."
            ]
          }
        ]
      },
      {
        "id": "moteurs",
        "h2": "Les autres moteurs et les IA",
        "blocks": [
          {
            "type": "p",
            "text": "Selon le pays, Google n'est pas seul. Bing existe partout, mais ce sont surtout Yandex (Russie) et Baidu (Chine) qui demandent un travail à part, avec leurs propres règles. Pour la France, le Canada et la Tunisie, on commence par Google, le moteur de recherche dominant sur ces marchés."
          },
          {
            "type": "p",
            "text": "Les assistants comme ChatGPT, Gemini ou Perplexity répondent aussi dans la langue du visiteur. Un site clair et structuré par pays est plus facile à citer. C'est l'objet du service GEO."
          },
          {
            "type": "link",
            "text": "Consultant GEO : le service",
            "href": "/services/geo/"
          }
        ]
      },
      {
        "id": "pratique",
        "h2": "Travailler depuis la Tunisie pour la France, le Canada et la Tunisie",
        "blocks": [
          {
            "type": "p",
            "text": "Je travaille depuis Hammamet (Tunisie), pour des entreprises en France, au Canada et en Tunisie. Le hreflang, les versions de pays et la concurrence locale font partie de mon quotidien."
          },
          {
            "type": "p",
            "text": "Pour le suivi, je compte les demandes réellement reçues, marché par marché. Pour CNFSE (habilitations-electrique.fr, un site visant la France), les clics Google sont passés de 2 417 à 3 941 par mois en un an (Search Console, septembre 2025 → septembre 2026). Ce cas montre ma méthode de mesure, pas un projet multi-pays."
          },
          {
            "type": "p",
            "text": "[À COMPLÉTER : un site multi-pays piloté par Majed (secteur, marchés, période), publiable avec l'accord du client]"
          },
          {
            "type": "link",
            "text": "Lire l'étude de cas SEO",
            "href": "/etudes-de-cas/seo-habilitation-electrique/"
          },
          {
            "type": "link",
            "text": "Vous exportez depuis la Tunisie ? Voir la page exportateurs",
            "href": "/pour/exportateurs/"
          }
        ]
      },
      {
        "id": "methode",
        "h2": "Comment je procède",
        "blocks": [
          {
            "type": "steps",
            "items": [
              {
                "title": "Marchés",
                "text": "Quels pays, quelles langues, quelles requêtes, quels concurrents locaux."
              },
              {
                "title": "Structure",
                "text": "Domaine, sous-domaine ou sous-répertoire, avec la raison du choix."
              },
              {
                "title": "Technique",
                "text": "Hreflang, indexation, contenu dupliqué entre versions, vitesse."
              },
              {
                "title": "Contenu",
                "text": "Une page cible par requête et par marché."
              },
              {
                "title": "Mesure",
                "text": "Un point régulier chiffré, marché par marché."
              }
            ]
          },
          {
            "type": "p",
            "text": "Je ne promets ni une position précise ni un délai. Je rends compte de ce qui se mesure."
          }
        ]
      },
      {
        "id": "tarifs",
        "h2": "Tarifs",
        "blocks": [
          {
            "type": "table",
            "head": [
              "Formule",
              "Pour quoi",
              "Prix"
            ],
            "rows": [
              [
                "Audit SEO",
                "État des lieux du site et plan d'action. Rendu en 1 semaine.",
                "500 à 1 500 DT"
              ],
              [
                "Accompagnement mensuel",
                "Mise en œuvre et suivi. Engagement minimum de 3 mois.",
                "600 à 2 000 DT par mois"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Prix en dinars tunisiens, hors taxes. Pour la France, la facturation se fait en euros et sans taxe. Pour la Tunisie, la TVA est de 19 %. Le paiement se fait par virement bancaire."
          },
          {
            "type": "link",
            "text": "Voir tous les tarifs",
            "href": "/tarifs/"
          },
          {
            "type": "link",
            "text": "Prix du SEO en Tunisie en 2027",
            "href": "/ressources/seo/prix-seo/"
          },
          {
            "type": "link",
            "text": "Retour au consultant SEO",
            "href": "/services/seo/"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Qu'est-ce que le SEO international ?",
        "a": "C'est l'ensemble des actions qui permettent à un site d'être trouvé dans plusieurs pays ou plusieurs langues : structure du site, hreflang, contenu local et suivi par marché."
      },
      {
        "q": "Quelle différence entre SEO local et SEO international ?",
        "a": "Le SEO local vise une zone proche, souvent une ville, avec des fiches comme Google Business Profile. Le SEO international vise plusieurs pays ou langues, avec des versions de site et des signaux de pays."
      },
      {
        "q": "Quel nom de domaine choisir pour plusieurs pays ?",
        "a": "Un domaine par pays donne le signal le plus clair mais coûte plus cher à faire vivre. Un sous-répertoire est plus simple à gérer. Le choix dépend de votre budget et du nombre de pays : voir le tableau plus haut."
      },
      {
        "q": "À quoi sert la balise hreflang ?",
        "a": "Elle indique à Google quelle version d'une page correspond à quelle langue et à quel pays, pour montrer la bonne version à chaque visiteur. Les liens entre versions doivent être réciproques."
      },
      {
        "q": "Faut-il une version pour le Québec distincte de la version France ?",
        "a": "Pas toujours. Si le vocabulaire, les prix, la livraison ou la concurrence diffèrent, une version fr-CA se justifie. Sinon, une seule version française peut suffire. L'audit tranche selon vos données."
      },
      {
        "q": "Combien coûte un accompagnement en SEO international ?",
        "a": "Un audit coûte de 500 à 1 500 DT et l'accompagnement mensuel de 600 à 2 000 DT par mois, hors taxes, avec un engagement minimum de 3 mois. La France est facturée en euros."
      },
      {
        "q": "Faites-vous la traduction du site ?",
        "a": "Non. Je vérifie que les contenus traduits visent les bonnes requêtes et que la technique est correcte. La traduction est confiée à un traducteur qui connaît le marché."
      }
    ],
    "cta": {
      "title": "Parlons de vos marchés",
      "text": "Dites-moi quels pays vous visez et où en est votre site. Je vous dis si j'ai quelque chose à vous apporter.",
      "label": "Réserver un diagnostic"
    }
  },
  // ───────── S20 · Consultant GEO en Tunisie (seo-contentX, entités + HCU, 24/12/2026 ; remplace le brouillon S20) ─────────
  S20: {
    "meta": "Consultant GEO en Tunisie : je mesure ce que les IA répondent sur votre marque (ChatGPT, Gemini, Perplexity, AI Overviews). Audit GEO de 450 à 1 500 DT.",
    "answer": "Je suis Majed Ayari, consultant GEO en Tunisie. Je travaille depuis Hammamet. Je mesure ce que ChatGPT, Gemini, Perplexity et les AI Overviews de Google répondent à vos clients, puis je vous livre un rapport de visibilité. L'audit GEO coûte 450 à 1 500 DT hors taxes. Le GEO (Generative Engine Optimization), parfois appelé AEO (Answer Engine Optimization), est le travail qui amène une IA à citer votre entreprise dans ses réponses. Cette page s'adresse aux entreprises tunisiennes dont les clients interrogent une IA avant de choisir un prestataire. Je réponds sous 48 heures.",
    "sections": [
      {
        "id": "ce-que-fait-un-consultant-geo",
        "h2": "Ce que fait un consultant GEO",
        "blocks": [
          {
            "type": "p",
            "text": "Une IA comme ChatGPT rédige une réponse à partir de ce qu'elle a appris. Quand elle cherche sur le web, elle cite les pages qu'elle a lues. Elle cite quelques entreprises, parfois aucune. Le consultant GEO mesure les réponses des IA aux questions de vos clients, puis il cherche pourquoi votre marque n'apparaît pas dans la réponse."
          },
          {
            "type": "p",
            "text": "Je mesure les réponses de quatre IA."
          },
          {
            "type": "table",
            "head": [
              "IA",
              "Ce qu'elle montre à votre client"
            ],
            "rows": [
              [
                "ChatGPT",
                "Une réponse rédigée, avec des noms d'entreprises et des liens quand il cherche sur le web"
              ],
              [
                "Gemini",
                "La réponse de l'IA de Google, dans son application"
              ],
              [
                "Perplexity",
                "Une réponse avec ses sources, en liens numérotés"
              ],
              [
                "AI Overviews de Google",
                "Une synthèse, le plus souvent placée au-dessus des résultats classiques"
              ]
            ]
          }
        ]
      },
      {
        "id": "comment-se-passe-l-audit-geo",
        "h2": "Comment se passe l'audit GEO",
        "blocks": [
          {
            "type": "p",
            "text": "J'interroge les quatre IA avec un outil de relevé, sur les questions que vos clients posent. Exemple de question : « Quelle agence de voyages choisir à Hammamet ? »"
          },
          {
            "type": "p",
            "text": "L'audit part d'une dizaine de questions. Leur nombre augmente ensuite selon votre concurrence et votre site."
          },
          {
            "type": "p",
            "text": "J'analyse ensuite vos concurrents et je détermine l'écart à combler. Perplexity affiche ses sources : j'y lis quels sites parlent d'eux."
          },
          {
            "type": "p",
            "text": "Je vous remets le rapport de visibilité sous 3 jours. Il contient les corrections à faire, classées par priorité. Deux exemples de corrections : ajouter des données structurées (JSON-LD), revoir le maillage entre vos pages. Mon accompagnement SEO mensuel couvre leur mise en œuvre."
          }
        ]
      },
      {
        "id": "prix-d-un-consultant-geo-en-tunisie",
        "h2": "Prix d'un consultant GEO en Tunisie",
        "blocks": [
          {
            "type": "p",
            "text": "Le prix de l'audit GEO dépend du nombre de questions posées aux IA et du nombre de requêtes ciblées. Un devis écrit précise le périmètre avant tout engagement."
          },
          {
            "type": "table",
            "head": [
              "Formule",
              "Ce que vous recevez",
              "Prix (hors taxes)",
              "Condition"
            ],
            "rows": [
              [
                "Audit GEO",
                "Mesure des réponses des quatre IA, analyse des concurrents, rapport de visibilité avec corrections classées par priorité",
                "450 à 1 500 DT",
                "Devis écrit avant de commencer, rapport remis sous 3 jours"
              ],
              [
                "Accompagnement SEO mensuel",
                "Mise en œuvre des corrections, optimisation de la visibilité IA comprise",
                "600 à 2 000 DT par mois",
                "Engagement minimum de 3 mois"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Je ne vends pas d'abonnement GEO séparé. Le paiement se fait par virement bancaire. Une entreprise en Tunisie paie la TVA de 19 %."
          },
          {
            "type": "link",
            "text": "Tous les tarifs, SEO et GEO",
            "href": "/tarifs/"
          }
        ]
      },
      {
        "id": "ce-que-je-ne-promets-pas",
        "h2": "Ce que je ne promets pas",
        "blocks": [
          {
            "type": "p",
            "text": "Je ne promets pas qu'une IA citera votre marque. Une IA change de réponse d'un jour à l'autre, et d'une formulation à l'autre. Aucun prestataire ne contrôle les sources qu'elle choisit."
          },
          {
            "type": "p",
            "text": "Je mesure ce que les IA répondent aujourd'hui."
          }
        ]
      },
      {
        "id": "le-referencement-naturel-soutient-le-geo",
        "h2": "Le référencement naturel soutient le GEO",
        "blocks": [
          {
            "type": "p",
            "text": "Une IA qui cherche sur le web lit des pages que les moteurs de recherche ont déjà indexées. Une page absente de l'index de Google ne sert pas de source aux AI Overviews, et Gemini, quand il cherche sur le web, passe par la recherche Google."
          },
          {
            "type": "table",
            "head": [
              "",
              "SEO",
              "GEO"
            ],
            "rows": [
              [
                "Objectif",
                "La place de vos pages dans Google",
                "La présence de votre marque dans les réponses des IA"
              ],
              [
                "Ce que je mesure",
                "Clics et positions, dans la Search Console",
                "Entreprises citées et sources, dans chaque réponse"
              ]
            ]
          },
          {
            "type": "link",
            "text": "Consultant SEO en Tunisie : le service",
            "href": "/services/seo/"
          }
        ]
      },
      {
        "id": "pas-encore-de-resultat-geo-publie",
        "h2": "Pas encore de résultat GEO publié",
        "blocks": [
          {
            "type": "p",
            "text": "Je publierai des résultats de clients, anonymisés, avec des captures d'écran. Aucun n'est encore en ligne."
          },
          {
            "type": "p",
            "text": "Je peux déjà montrer ma façon de mesurer, sur un cas de référencement naturel. Le site habilitations-electrique.fr est passé de 2 417 à 3 941 clics Google par mois entre septembre 2025 et septembre 2026, d'après la Search Console. Ce chiffre mesure des visites venues de Google ; il ne dit rien des réponses des IA."
          },
          {
            "type": "link",
            "text": "Étude de cas SEO : habilitations-electrique.fr",
            "href": "/etudes-de-cas/seo-habilitation-electrique/"
          }
        ]
      },
      {
        "id": "qui-fait-le-travail",
        "h2": "Qui fait le travail",
        "blocks": [
          {
            "type": "p",
            "text": "Du choix des questions au rapport, je fais moi-même le travail. Je fais du SEO depuis 2013 et je suis intervenu au SEO CAMP Day de Lille, le 11 janvier 2019. Google Ads et Meta Ads font aussi partie de mes services."
          },
          {
            "type": "p",
            "text": "Je travaille seul, et cela a des limites :"
          },
          {
            "type": "list",
            "items": [
              "En cas d'absence, personne ne prend le relais.",
              "Vous n'avez pas d'équipe par canal : si votre projet en demande une, une agence GEO convient mieux."
            ]
          },
          {
            "type": "link",
            "text": "Parcours de Majed Ayari",
            "href": "/a-propos/"
          },
          {
            "type": "link",
            "text": "Consultant Google Ads : le service",
            "href": "/services/google-ads/"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Qu'est-ce qu'un consultant GEO ?",
        "a": "Un consultant GEO est un prestataire qui travaille pour que les IA citent une entreprise dans leurs réponses. Il mesure ces réponses, les compare à celles obtenues par les concurrents, puis indique les corrections à faire."
      },
      {
        "q": "Combien coûte un audit GEO en Tunisie ?",
        "a": "Mon audit GEO coûte 450 à 1 500 DT hors taxes. Une entreprise en Tunisie paie en plus la TVA de 19 %."
      },
      {
        "q": "En combien de temps recevez-vous le rapport d'audit GEO ?",
        "a": "Vous recevez le rapport de visibilité sous 3 jours. Il contient les corrections à faire, classées par priorité."
      },
      {
        "q": "Proposez-vous un abonnement GEO ?",
        "a": "Non, en GEO je vends l'audit seul, sans abonnement. La mise en œuvre passe par l'accompagnement SEO mensuel, avec un engagement minimum de 3 mois."
      },
      {
        "q": "Pouvez-vous garantir que ChatGPT citera mon entreprise ?",
        "a": "Non, je ne garantis aucune citation dans ChatGPT ni dans une autre IA. Je mesure les réponses et je vous livre un rapport de visibilité."
      },
      {
        "q": "Quelle différence entre le GEO et le SEO ?",
        "a": "Le SEO vise la place de vos pages dans Google ; le GEO vise la présence de votre marque dans les réponses des IA. Les deux partent d'un site indexé."
      },
      {
        "q": "Les AI Overviews s'affichent-ils en Tunisie ?",
        "a": "Oui, les AI Overviews de Google s'affichent pour des recherches faites depuis la Tunisie. Je les inclus dans l'audit."
      },
      {
        "q": "Travaillez-vous pour des entreprises hors de Tunisie ?",
        "a": "Oui, je travaille aussi pour des entreprises en France et au Québec. Elles sont facturées sans taxe."
      }
    ],
    "cta": {
      "title": "Parlons de votre visibilité dans les IA",
      "text": "Décrivez votre entreprise et les questions que vos clients posent.",
      "label": "Demander un devis"
    }
  },
  // ───────────────────────── S21 · Audit GEO (chaîne entités → écart → rédaction → humanizer/boileau, 14/10/2026) ─────────────────────────
  S21: {
    "answer": "Un audit GEO mesure ce que ChatGPT, Gemini et Perplexity répondent à vos clients, et dit si votre marque y est citée et comment. Je suis Majed Ayari. Je pose les questions aux IA dans la langue et le pays de vos clients, je note les citations, puis je vous remets un plan d'action écrit. L'audit est payant : de 450 à 1 500 DT hors taxes, rendu en 1 semaine.",
    "sections": [
      {
        "id": "mesure",
        "h2": "Ce que mesure un audit GEO",
        "blocks": [
          {
            "type": "p",
            "text": "GEO veut dire Generative Engine Optimization : travailler pour que les IA qui rédigent des réponses (les LLM, grands modèles de langage) citent votre entreprise. L'audit sert de point de départ. Il répond à une question : quand un client potentiel interroge une IA sur votre métier, que lit-il à votre sujet ?"
          },
          {
            "type": "p",
            "text": "Je calcule quatre indicateurs. Tous se lisent sur le même ensemble de questions posées aux IA, donc cette liste compte beaucoup (voir plus bas)."
          },
          {
            "type": "table",
            "head": [
              "Indicateur",
              "Comment il se calcule",
              "Ce qu'il dit"
            ],
            "rows": [
              [
                "Taux de mention",
                "Réponses où votre marque est nommée, divisées par le nombre de réponses relevées",
                "Les IA vous connaissent-elles ?"
              ],
              [
                "Taux de citation",
                "Réponses où votre site est donné comme source, divisées par le nombre de réponses relevées",
                "Les IA envoient-elles vers vous ?"
              ],
              [
                "Part de voix IA",
                "Vos mentions comparées à celles de vos concurrents sur les mêmes questions",
                "Qui l'IA recommande à votre place ?"
              ],
              [
                "Couverture thématique",
                "Sujets de votre métier où vous apparaissez, rapportés à ceux de la liste",
                "Où êtes-vous absent ?"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Une mention n'est pas une citation : l'IA peut parler de vous sans renvoyer vers votre site. Je compte les deux séparément, car elles ne se corrigent pas de la même façon."
          }
        ]
      },
      {
        "id": "volets",
        "usp": "U3",
        "h2": "Les trois volets de l'audit",
        "blocks": [
          {
            "type": "steps",
            "items": [
              {
                "title": "Mesure : ce que répondent les IA",
                "text": "Je pars d'une banque de prompts, c'est-à-dire une liste de questions que vos clients posent à une IA avant de choisir. Je la pose à ChatGPT, Gemini et Perplexity avec l'outil ZeroRank et je relève chaque réponse avec sa date. [À CONFIRMER : nombre de prompts inclus dans un audit à 450 DT, et dans un audit à 1 500 DT]"
              },
              {
                "title": "Votre site vu par les IA",
                "text": "Ce volet s'appelle « onsite » : il porte sur votre propre site. Les robots des IA peuvent-ils lire vos pages (fichier robots.txt, affichage sans JavaScript) ? Vos réponses tiennent-elles en passages courts, faciles à reprendre ? Vos données structurées (un balisage qui décrit votre entreprise aux machines) et vos signes de confiance (auteur, expérience, sources, ce que Google appelle E-E-A-T) sont-ils en place ?"
              },
              {
                "title": "Ce que les autres sites disent de vous",
                "text": "Ce volet s'appelle « offsite » : il porte sur le reste du web. Les IA s'appuient sur d'autres sites que le vôtre. Je relève quelles sources sont citées à votre place (annuaires, forums comme Reddit, Wikipédia et Wikidata, presse, avis) et où votre marque est absente."
              }
            ]
          },
          {
            "type": "link",
            "text": "SEO ou GEO : en quoi les deux se complètent",
            "href": "/ressources/geo/seo-vs-geo/"
          },
          {
            "type": "link",
            "text": "Comment apparaître dans ChatGPT",
            "href": "/ressources/geo/apparaitre-dans-chatgpt/"
          }
        ]
      },
      {
        "id": "seo-geo",
        "h2": "Audit SEO ou audit GEO ?",
        "blocks": [
          {
            "type": "table",
            "head": [
              "",
              "Audit SEO",
              "Audit GEO"
            ],
            "rows": [
              [
                "Question posée",
                "Où êtes-vous classé sur Google ?",
                "Êtes-vous cité dans la réponse d'une IA ?"
              ],
              [
                "Ce qu'on compte",
                "Positions, clics, pages indexées",
                "Mentions, citations, sources"
              ],
              [
                "Outil de relevé",
                "Google Search Console, Screaming Frog",
                "Relevé des réponses des IA (ZeroRank)"
              ],
              [
                "Point commun",
                "Un site lisible, un contenu utile, des sources qui parlent de vous",
                "Même socle : le GEO s'appuie sur le SEO"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Si votre site n'a jamais été audité, commencez par là. Un site mal indexé a peu de chances d'être repris par les IA."
          },
          {
            "type": "link",
            "text": "Voir l'audit SEO",
            "href": "/services/seo/audit-seo/"
          }
        ]
      },
      {
        "id": "questions",
        "h2": "Choisir les bonnes questions à poser aux IA",
        "blocks": [
          {
            "type": "p",
            "text": "Tout l'audit repose sur la liste de questions. Trop large, elle noie le résultat. Trop proche de votre nom de marque, elle flatte le score. Je la construis avec vous à partir de ce que vos clients demandent avant d'acheter : comparer des prestataires, demander un prix, chercher un avis."
          },
          {
            "type": "list",
            "items": [
              "Des questions sans votre nom (« quel prestataire choisir pour… »), pour voir si l'IA vous propose.",
              "Des questions avec votre nom, pour voir ce qu'elle dit de vous.",
              "Des questions sur vos concurrents principaux, pour calculer la part de voix."
            ]
          },
          {
            "type": "p",
            "text": "Chaque question est posée dans la langue et le pays de vos clients : France, Québec ou Tunisie, en français ou en arabe. Une même question peut recevoir une réponse différente selon le pays."
          },
          {
            "type": "p",
            "text": "Les réponses d'une IA changent d'une fois sur l'autre. Je compare donc plusieurs relevés par question avant de conclure, et je date chacun. [À CONFIRMER : nombre de passages et règle de lecture, par exemple « une citation compte si elle apparaît dans au moins 2 passages sur 3 »]"
          },
          {
            "type": "p",
            "text": "Limite à connaître : mon outil de relevé n'interroge pas les IA comme le ferait un navigateur situé dans le pays de vos clients. Les chiffres donnent une tendance, pas une promesse de position."
          }
        ]
      },
      {
        "id": "livrables",
        "h2": "Ce que vous recevez, et quand",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Un rapport écrit : vos quatre indicateurs, comparés à ceux de vos concurrents suivis.",
              "Le relevé daté des réponses des IA, que vous pouvez relire question par question.",
              "La liste des problèmes de votre site (volet onsite) et des sources où vous êtes absent (volet offsite).",
              "Un plan d'action classé par ordre de priorité : ce qui se corrige en premier, par qui, et comment vérifier que c'est fait."
            ]
          },
          {
            "type": "p",
            "text": "Le rapport est remis en 1 semaine. [À CONFIRMER : format du rapport (document, tableur, restitution en visio)]"
          },
          {
            "type": "p",
            "text": "L'audit ne corrige rien lui-même et ne garantit aucune citation. Les corrections viennent après, faites par vous ou par moi."
          }
        ]
      },
      {
        "id": "tarif",
        "h2": "Combien coûte un audit GEO",
        "blocks": [
          {
            "type": "p",
            "text": "De 450 à 1 500 DT hors taxes. Le prix dépend du périmètre. [À CONFIRMER : ce qui fait passer de 450 à 1 500 DT (nombre de marchés, de questions, de concurrents suivis)]"
          },
          {
            "type": "p",
            "text": "L'audit est payant et sans engagement de durée. Seuls les accompagnements mensuels demandent 3 mois minimum. Paiement par virement. Les prix sont affichés en dinars ; pour la France, la facture est en euros et sans taxe. En Tunisie, la TVA de 19 % s'ajoute. [À COMPLÉTER : montant en euros pour un client en France]"
          },
          {
            "type": "link",
            "text": "Voir tous les tarifs",
            "href": "/tarifs/"
          }
        ]
      },
      {
        "id": "pour-qui",
        "h2": "Pour qui, et pour qui pas",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Fait pour : une entreprise dont les clients posent déjà leurs questions à ChatGPT ou à Perplexity avant de choisir.",
              "Fait pour : une équipe qui veut savoir ce que les IA disent d'elle avant de décider d'un accompagnement GEO.",
              "Moins adapté : un site neuf, sans contenu ni source qui parle de lui. Il n'y a presque rien à mesurer. Mon avis : publier d'abord, être cité ailleurs, mesurer ensuite."
            ]
          }
        ]
      },
      {
        "id": "preuves",
        "h2": "Aucune étude GEO publiée, un cas de mesure ailleurs",
        "blocks": [
          {
            "type": "p",
            "text": "Je n'ai pas encore publié d'étude de cas GEO. [À COMPLÉTER : un audit GEO publiable, chiffres et accord du client]"
          },
          {
            "type": "p",
            "text": "Une étude publiée montre le même réflexe que dans l'audit GEO : vérifier ce qu'on compte avant de conclure. Pour CNFSE (SEO), les clics Google sont passés de 2 417 à 3 941 par mois en un an, source Search Console."
          },
          {
            "type": "link",
            "text": "Étude de cas SEO : habilitations-electrique.fr",
            "href": "/etudes-de-cas/seo-habilitation-electrique/"
          },
          {
            "type": "link",
            "text": "Ma méthode de travail",
            "href": "/methode/"
          }
        ]
      },
      {
        "id": "apres",
        "h2": "Après l'audit",
        "blocks": [
          {
            "type": "p",
            "text": "Vous repartez avec un plan que votre équipe ou un autre prestataire peut appliquer. Si vous préférez que je m'en charge, c'est un accompagnement mensuel de 3 mois minimum. Rien d'obligatoire."
          },
          {
            "type": "link",
            "text": "Le service de consultant GEO en détail",
            "href": "/services/geo/"
          },
          {
            "type": "link",
            "text": "Apprendre à le faire vous-même : formation GEO",
            "href": "/formations/geo/"
          }
        ]
      },
      {
        "id": "tunisie",
        "h2": "Un audit GEO piloté depuis la Tunisie",
        "blocks": [
          {
            "type": "p",
            "text": "Je travaille depuis Hammamet (Tunisie). Les questions sont posées aux IA dans la langue et le pays de vos clients (France, Québec ou Tunisie) : l'audit reflète ce qu'ils voient, pas ce que je vois."
          },
          {
            "type": "link",
            "text": "Voir le référencement IA depuis la Tunisie",
            "href": "/services/geo/"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Combien coûte un audit GEO ?",
        "a": "De 450 à 1 500 DT hors taxes, selon le périmètre. L'audit est payant."
      },
      {
        "q": "Combien de temps dure un audit GEO ?",
        "a": "Le rapport est remis en 1 semaine."
      },
      {
        "q": "Quelle différence avec un audit SEO ?",
        "a": "L'audit SEO regarde votre place dans Google. L'audit GEO regarde si les IA vous citent dans leurs réponses. Le second s'appuie sur le premier."
      },
      {
        "q": "Quelles IA sont interrogées ?",
        "a": "ChatGPT, Gemini et Perplexity. [À CONFIRMER : Google AI Overviews inclus ou non]"
      },
      {
        "q": "Mon site vise plusieurs pays ou plusieurs langues : faut-il un audit par langue ?",
        "a": "Les questions sont posées dans la langue et le pays de vos clients, donc chaque marché a sa liste de questions. [À CONFIRMER : un audit multilingue est-il inclus dans le prix ou facturé par marché]"
      },
      {
        "q": "Le résultat de l'audit est-il garanti ?",
        "a": "Non. Je ne promets ni position ni citation : les IA décident. Je livre une mesure datée, un rapport écrit et un plan d'action."
      },
      {
        "q": "Que se passe-t-il après l'audit ?",
        "a": "Vous gardez le plan et le relevé. Un accompagnement mensuel est possible, sur 3 mois minimum, sans obligation."
      },
      {
        "q": "Comment me contacter pour un audit ?",
        "a": "Par le formulaire de contact : indiquez votre activité, votre pays et vos principaux concurrents."
      }
    ],
    "cta": {
      "title": "Voir ce que les IA disent de vous",
      "text": "Indiquez votre activité, votre pays et vos principaux concurrents. Je vous réponds avec le périmètre et le prix exact de l'audit.",
      "label": "Demander mon audit GEO"
    }
  },
  // ───────── S30 · Consultant Google Ads en Tunisie (seo-contentX, entités + HCU, 24/12/2026 ; remplace l.ancien contenu S30 et la page N02 supprimée) ─────────
  S30: {
    "meta": "Majed Ayari, consultant Google Ads indépendant en Tunisie, à Hammamet. Certifié Google, avis Google publics, audit et gestion de 400 à 1 500 DT par mois.",
    "answer": "Je suis Majed Ayari, consultant Google Ads indépendant en Tunisie, certifié par Google. Je travaille depuis Hammamet et je pilote des comptes Google Ads depuis 2022. Le premier échange est un diagnostic gratuit de 30 minutes. Un consultant Google Ads pilote vos campagnes de publicité sur Google : compte, mots-clés, annonces, enchères et suivi des conversions. L'audit de compte coûte 400 à 500 DT et la gestion mensuelle coûte 400 à 1 500 DT par mois, hors taxes. Je ne prends aucun pourcentage sur votre budget publicitaire. Vous restez propriétaire de votre compte Google Ads. Je réponds sous 48 heures.",
    "sections": [
      {
        "id": "ce-que-fait-un-consultant-google-ads",
        "h2": "Ce que fait un consultant Google Ads",
        "blocks": [
          {
            "type": "p",
            "text": "Sur le Réseau de recherche, Google Ads affiche vos annonces au moment où une personne cherche ce que vous vendez. Vous y payez au clic, et le prix de ce clic se décide aux enchères. Le consultant Google Ads pilote les campagnes pour que chaque dinar investi serve une demande ou une vente."
          },
          {
            "type": "table",
            "head": [
              "Activité",
              "Ce que je regarde",
              "Pourquoi"
            ],
            "rows": [
              [
                "Analyse et budget",
                "Dépense, coût par demande, part des recherches où vos annonces ne sont pas apparues faute de budget ou de classement",
                "Déplacer l'argent vers ce qui convertit"
              ],
              [
                "Mots-clés et termes de recherche",
                "Ce que les gens tapent vraiment, mots-clés négatifs à exclure, par exemple « gratuit » ou « emploi »",
                "Arrêter les clics sans intention d'achat"
              ],
              [
                "Annonces et pages de destination",
                "Titres, descriptions et page d'arrivée de votre site web",
                "Tester des angles (prix, délai, garantie), garder ce qui gagne"
              ],
              [
                "Suivi des conversions",
                "Appels, formulaires, rendez-vous, et votre CRM (le logiciel où vous suivez vos clients)",
                "Piloter sur le résultat réel"
              ],
              [
                "Reporting",
                "Chiffres du mois, décisions prises, prochaine étape",
                "Savoir ce que produit chaque dinar ou chaque euro investi"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Le métier porte plusieurs noms : consultant SEA, expert Google Ads, gestionnaire de campagnes. SEA veut dire Search Engine Advertising, le référencement payant. Je propose aussi Bing Ads, la publicité sur le moteur Bing de Microsoft."
          }
        ]
      },
      {
        "id": "l-audit-de-compte-google-ads-premiere-et",
        "h2": "L'audit de compte Google Ads, première étape",
        "blocks": [
          {
            "type": "p",
            "text": "L'audit de compte Google Ads dit où part votre budget et quoi corriger d'abord. Je le rends en une semaine, par écrit."
          },
          {
            "type": "p",
            "text": "L'audit couvre quatre points :"
          },
          {
            "type": "list",
            "items": [
              "Structure du compte : campagnes, groupes d'annonces, mots-clés.",
              "Suivi des conversions : ce qui est compté, et combien de fois.",
              "Termes de recherche : les requêtes qui ont déclenché vos annonces.",
              "Dépenses : les clics payés sans demande derrière."
            ]
          },
          {
            "type": "p",
            "text": "Je vérifie d'abord ce qui est compté comme « conversion ». Google Ads optimise vers l'objectif qu'on lui donne. Si le suivi compte des demandes qui ne sont pas de vrais prospects, le compte avance vers le mauvais but. Exemples d'erreurs : un appel compté deux fois, un formulaire sans suite, un clic sur un numéro."
          },
          {
            "type": "link",
            "text": "Audit Google Ads : le détail",
            "href": "/services/google-ads/audit-compte/"
          }
        ]
      },
      {
        "id": "quel-type-de-campagne-pour-quel-objectif",
        "h2": "Quel type de campagne pour quel objectif",
        "blocks": [
          {
            "type": "p",
            "text": "Le type de campagne dépend de ce que vous vendez et de la qualité de votre suivi."
          },
          {
            "type": "table",
            "head": [
              "Type de campagne",
              "Où vos annonces s'affichent",
              "Quand je le propose"
            ],
            "rows": [
              [
                "Réseau de recherche (Search)",
                "Dans les résultats de Google, au-dessus ou en dessous des résultats naturels",
                "Capter une demande qui existe déjà : « devis », « prix », « près de moi »"
              ],
              [
                "Performance Max",
                "Sur tous les espaces de Google à la fois : recherche, YouTube, Gmail, Maps, sites partenaires",
                "Quand le suivi des ventes ou des demandes est fiable"
              ],
              [
                "Shopping",
                "Fiches produits avec photo et prix",
                "Catalogue relié à Google Merchant Center"
              ],
              [
                "Display et YouTube",
                "Bannières sur des sites partenaires, vidéos sur YouTube",
                "Se faire connaître, relancer les visiteurs de votre site"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Une boutique en ligne utilise Google Shopping quand elle vend dans un pays où Google propose ce format. Je mets Shopping en place pour des clients qui vendent hors de Tunisie, pas pour le marché tunisien."
          },
          {
            "type": "p",
            "text": "Une PME de services commence le plus souvent par le Réseau de recherche : la personne qui tape « devis » a déjà un besoin."
          }
        ]
      },
      {
        "id": "budget-encheres-et-ia-de-google",
        "h2": "Budget, enchères et IA de Google",
        "blocks": [
          {
            "type": "p",
            "text": "Le budget se calcule à l'envers. Je pars du nombre de demandes ou de ventes visé et du coût d'acquisition que votre marge accepte. J'en déduis la dépense mensuelle, puis je la compare au coût par clic de votre secteur."
          },
          {
            "type": "p",
            "text": "Je n'impose ni budget minimum ni taille de site minimum."
          },
          {
            "type": "p",
            "text": "Deux chiffres mesurent le résultat :"
          },
          {
            "type": "table",
            "head": [
              "Indicateur",
              "Calcul",
              "Pour qui"
            ],
            "rows": [
              [
                "Coût par demande",
                "Dépense publicitaire ÷ nombre de demandes reçues",
                "Services, formation, B2B"
              ],
              [
                "ROAS",
                "Chiffre d'affaires des publicités ÷ dépense publicitaire",
                "Boutique en ligne"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Exemple de calcul, avec des chiffres inventés : 1 000 DT de dépense et 4 000 DT de ventes donnent un ROAS de 4. Le ROAS ne compte pas votre marge. Le retour sur investissement, lui, la compte : un ROAS de 4 peut perdre de l'argent si la marge est faible."
          },
          {
            "type": "p",
            "text": "Smart Bidding regroupe les enchères automatiques de Google fondées sur les conversions ; elles reposent sur l'IA. À chaque recherche, les enchères automatiques calculent la probabilité de conversion et ajustent l'enchère. Ces stratégies d'enchères ont besoin de conversions fiables pour apprendre. Tant que le suivi n'est pas fiable, je préfère des enchères plus simples, que je contrôle, comme le coût par clic manuel."
          },
          {
            "type": "link",
            "text": "Prix de Google Ads : budget et coût par clic",
            "href": "/ressources/google-ads/prix-google-ads/"
          }
        ]
      },
      {
        "id": "suivi-des-conversions-appels-formulaires",
        "h2": "Suivi des conversions : appels, formulaires, WhatsApp",
        "blocks": [
          {
            "type": "p",
            "text": "Une conversion est l'action que vous attendez du visiteur : un appel, un formulaire envoyé, un rendez-vous, un achat. Chaque demande doit être comptée une seule fois."
          },
          {
            "type": "p",
            "text": "Je pose le suivi avec deux outils de Google :"
          },
          {
            "type": "list",
            "items": [
              "Google Tag Manager pose les balises de suivi sur votre site.",
              "GA4 compte les visites et les actions."
            ]
          },
          {
            "type": "p",
            "text": "Je rapproche ensuite ces chiffres de votre CRM quand vous en avez un. J'ai mis en place le suivi des appels et de WhatsApp chez des clients."
          },
          {
            "type": "link",
            "text": "Suivi des conversions : le service",
            "href": "/services/mesure-conversions/"
          },
          {
            "type": "link",
            "text": "Vérifier que vos conversions Google Ads sont de vrais clients",
            "href": "/ressources/mesure/conversions-ga4-google-ads/"
          }
        ]
      },
      {
        "id": "ma-methode-en-cinq-etapes",
        "h2": "Ma méthode en cinq étapes",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Audit du compte : structure, suivi, dépenses inutiles, termes de recherche.",
              "Correction du suivi : appels, formulaires et rendez-vous comptés une seule fois.",
              "Restructuration : campagnes regroupées par objectif, mots-clés négatifs, budgets déplacés vers ce qui convertit.",
              "Annonces : nouvelles variantes testées par angle, pages de destination alignées avec l'annonce.",
              "Pilotage : arbitrages réguliers et rapport mensuel commenté."
            ]
          },
          {
            "type": "link",
            "text": "Pourquoi votre Google Ads dépense sans convertir",
            "href": "/ressources/google-ads/zero-conversion/"
          }
        ]
      },
      {
        "id": "tarifs-d-un-consultant-google-ads-en-tun",
        "h2": "Tarifs d'un consultant Google Ads en Tunisie",
        "blocks": [
          {
            "type": "p",
            "text": "Un devis écrit précise le périmètre avant tout engagement."
          },
          {
            "type": "table",
            "head": [
              "Formule",
              "Ce que vous recevez",
              "Prix (hors taxes)",
              "Condition"
            ],
            "rows": [
              [
                "Audit de compte",
                "Où part le budget, quoi corriger d'abord",
                "400 à 500 DT",
                "Payant, rendu en une semaine"
              ],
              [
                "Gestion mensuelle",
                "Pilotage continu des campagnes, rapport mensuel commenté",
                "400 à 1 500 DT par mois, forfait fixe",
                "Engagement minimum de 3 mois"
              ],
              [
                "Mission ponctuelle",
                "Intervention ponctuelle sur le compte",
                "500 DT par jour",
                "Sur devis"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Mon forfait ne change pas si vous dépensez davantage. Le budget publicitaire, payé à Google, s'ajoute à ces prix."
          },
          {
            "type": "p",
            "text": "Une entreprise en Tunisie paie la TVA de 19 %. Une entreprise en France ou au Québec est facturée sans taxe."
          },
          {
            "type": "link",
            "text": "Tous les tarifs",
            "href": "/tarifs/"
          }
        ]
      },
      {
        "id": "google-ads-en-tunisie-langues-et-paiemen",
        "h2": "Google Ads en Tunisie : langues et paiement",
        "blocks": [
          {
            "type": "p",
            "text": "Vos clients tapent leurs recherches en français, en arabe ou dans un mélange des deux. Je construis les listes de mots-clés dans les deux langues, et les annonces suivent la langue de la recherche."
          },
          {
            "type": "p",
            "text": "Votre compte Google Ads n'a pas à être ouvert en Tunisie. Vous gardez la main sur le compte et sur son moyen de paiement."
          },
          {
            "type": "link",
            "text": "Payer Google Ads depuis la Tunisie",
            "href": "/ressources/google-ads/payer-google-ads-depuis-la-tunisie/"
          }
        ]
      },
      {
        "id": "resultats-sur-deux-comptes-google-ads",
        "h2": "Résultats sur trois comptes Google Ads",
        "blocks": [
          {
            "type": "p",
            "text": "Ces trois relevés viennent de comptes que je pilote. Les clients restent anonymes. Les deux premiers graphiques sont établis à partir des données des comptes."
          },
          {
            "type": "p",
            "text": "Sur le compte d'une boutique en ligne de cosmétiques, j'ai plafonné les enchères et réduit les budgets quotidiens entre le 19 et le 31 août 2026. D'une période de 30 jours à la suivante, la dépense est passée de 3 377 à 2 040 dollars, soit 40 % de moins. Les clics sont passés de 6 286 à 7 259, et le coût par clic de 0,54 à 0,28 dollar. Je ne cite pas les ventes : le suivi des ventes était trop récent sur la première période pour comparer."
          },
          {
            "type": "figure",
            "src": "/preuves/google-ads-boutique-en-ligne-avant-apres.svg",
            "alt": "Graphique : dépense, clics et coût par clic d'une boutique en ligne de cosmétiques, deux périodes de 30 jours avant et après le 26 août 2026",
            "width": 960,
            "height": 440,
            "caption": "Données Google Ads du compte, extraites le 24 décembre 2026. Client anonymisé. Avant : du 27 juillet au 25 août 2026. Après : du 26 août au 24 septembre 2026."
          },
          {
            "type": "p",
            "text": "Sur le compte d'un fabricant de vitrines et de présentoirs de magasin, qui vend à des entreprises, j'ai posé un plafond de coût par clic. En 22 jours, les clics sont passés de 99 à 216 et le coût par clic de 3,69 à 1,97 dollar, pour une dépense de 366 puis 425 dollars. Le compte a compté 0 puis 2 demandes sur ces deux périodes : ce nombre est trop faible pour conclure sur le coût par demande."
          },
          {
            "type": "figure",
            "src": "/preuves/google-ads-fabricant-b2b-avant-apres.svg",
            "alt": "Graphique : dépense, clics et coût par clic d'un fabricant de vitrines et de présentoirs, 22 jours avant et après le plafond de coût par clic",
            "width": 960,
            "height": 440,
            "caption": "Données Google Ads du compte, extraites le 24 décembre 2026. Client anonymisé. Avant : du 12 juillet au 2 août 2026. Après : du 4 au 25 août 2026."
          },
          {
            "type": "p",
            "text": "Pour une agence de voyage en Tunisie, en 2025, j'ai mis en place le suivi des conversions, optimisé les pages d'atterrissage et géré les campagnes. Entre 2024 et 2025, le coût par demande (CPA) a baissé de 60 % et le coût par clic (CPC) de 30 %."
          },
          {
            "type": "figure",
            "src": "/preuves/google-ads-agence-voyage-tunisie-2024-2025.svg",
            "alt": "Graphique : coût par demande et coût par clic d'une agence de voyage en Tunisie, en indice base 100 en 2024, comparés à 2025",
            "width": 960,
            "height": 440,
            "caption": "Client anonymisé. Indice base 100 en 2024 : le graphique montre les deux baisses, pas les montants."
          },
          {
            "type": "p",
            "text": "Ces chiffres décrivent trois comptes, pas le vôtre. Un clic à 0,28 dollar ne vaut que s'il amène une demande ou une vente."
          }
        ]
      },
      {
        "id": "ce-que-je-ne-promets-pas",
        "h2": "Ce que je ne promets pas",
        "blocks": [
          {
            "type": "p",
            "text": "Je ne promets ni ROAS, ni coût par demande, ni délai de résultat. Une stratégie d'enchères automatiques passe par une phase d'apprentissage, et une tendance se juge sur des données propres."
          },
          {
            "type": "p",
            "text": "Je vous montre les chiffres au fil du pilotage, avec la décision prise et sa raison."
          }
        ]
      },
      {
        "id": "google-ads-et-referencement-naturel-seo",
        "h2": "Google Ads et référencement naturel (SEO)",
        "blocks": [
          {
            "type": "p",
            "text": "Le référencement naturel complète Google Ads : les deux placent votre site sur la même page de résultats, par deux chemins."
          },
          {
            "type": "table",
            "head": [
              "",
              "Google Ads",
              "Référencement naturel (SEO)"
            ],
            "rows": [
              [
                "Ce que vous payez",
                "Chaque clic sur le Réseau de recherche",
                "Le travail sur le site, pas le clic"
              ],
              [
                "Délai d'apparition",
                "Dès que Google approuve les annonces",
                "Après indexation et classement des pages"
              ],
              [
                "Quand vous arrêtez",
                "Les annonces disparaissent",
                "Les pages restent en ligne ; leur classement peut évoluer"
              ],
              [
                "Ce que je mesure",
                "Demandes et coût par demande",
                "Clics et positions, dans la Search Console"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Les deux canaux s'échangent des données. Les termes de recherche de Google Ads montrent quelles requêtes amènent des demandes : ces requêtes méritent une page travaillée en SEO. Une page bien classée en SEO permet ensuite de tester une enchère plus basse sur la même requête, en vérifiant le total des demandes."
          },
          {
            "type": "p",
            "text": "Je fais du SEO depuis 2013, et je peux piloter les deux canaux pour le même client."
          },
          {
            "type": "link",
            "text": "Consultant SEO en Tunisie : le service",
            "href": "/services/seo/"
          },
          {
            "type": "p",
            "text": "Une partie des recherches passe aussi par les IA comme ChatGPT. Être cité par ces IA relève d'un autre travail, le GEO."
          },
          {
            "type": "link",
            "text": "Consultant GEO en Tunisie : le service",
            "href": "/services/geo/"
          }
        ]
      },
      {
        "id": "google-ads-et-publicite-sur-les-reseaux-",
        "h2": "Google Ads et publicité sur les réseaux sociaux",
        "blocks": [
          {
            "type": "p",
            "text": "Sur le Réseau de recherche, Google Ads répond à une recherche. La publicité sur les réseaux sociaux, Facebook et Instagram, montre une offre à une personne qui ne cherchait pas. Ces deux formes de publicité en ligne comptent chacune la même demande : le rapprochement avec le CRM évite le double compte."
          },
          {
            "type": "link",
            "text": "Google Ads ou Facebook Ads : lequel choisir",
            "href": "/ressources/google-ads/google-ads-ou-facebook-ads/"
          },
          {
            "type": "link",
            "text": "Consultant Facebook Ads : le service",
            "href": "/services/meta-ads/"
          }
        ]
      },
      {
        "id": "consultant-google-ads-ou-agence-google-a",
        "h2": "Consultant Google Ads ou agence Google Ads",
        "blocks": [
          {
            "type": "p",
            "text": "Posez ces questions à un consultant comme à une agence."
          },
          {
            "type": "table",
            "head": [
              "Question à poser",
              "Consultant",
              "Agence"
            ],
            "rows": [
              [
                "Qui pilote votre compte ?",
                "Moi, la personne à qui vous avez parlé",
                "À demander : une équipe, avec parfois un chef de projet entre vous et le compte"
              ],
              [
                "Plusieurs canaux en parallèle",
                "Limités à une personne",
                "Équipes par canal possibles"
              ],
              [
                "Continuité en cas d'absence",
                "Point faible d'un consultant seul",
                "Point fort habituel d'une équipe"
              ],
              [
                "Rémunération",
                "Forfait fixe, sans pourcentage du budget",
                "À demander : forfait ou pourcentage du budget"
              ]
            ]
          },
          {
            "type": "link",
            "text": "Consultant ou agence : comment choisir",
            "href": "/ressources/choisir/freelance-ou-agence-seo/"
          }
        ]
      },
      {
        "id": "comment-choisir-un-consultant-google-ads-en-tunisie",
        "h2": "Comment choisir un consultant Google Ads en Tunisie",
        "blocks": [
          {
            "type": "p",
            "text": "Cinq points se vérifient avant de confier un compte, chez moi comme chez un autre consultant ou une agence."
          },
          {
            "type": "table",
            "head": [
              "Critère",
              "Ce qu'il faut demander",
              "Ma réponse"
            ],
            "rows": [
              [
                "Des avis publics",
                "Des avis lisibles sur une plateforme tierce, avec leur lien",
                "Deux avis sur ma fiche Google, reproduits plus bas"
              ],
              [
                "Une certification vérifiable",
                "Le lien vers le certificat chez Google",
                "Trois certificats Google en cours de validité, liens plus bas"
              ],
              [
                "Un compte à votre nom",
                "Qui est propriétaire du compte Google Ads",
                "Vous. Je travaille avec les accès que vous me donnez"
              ],
              [
                "Une rémunération claire",
                "Forfait fixe ou pourcentage du budget",
                "Forfait fixe de 400 à 1 500 DT par mois, sans pourcentage"
              ],
              [
                "Un résultat daté",
                "Un chiffre, sa période et sa source",
                "Trois comptes présentés plus haut, dont une agence de voyage en Tunisie"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Aucun classement ne désigne le meilleur consultant Google Ads en Tunisie. Ces cinq points permettent de comparer sur pièces."
          }
        ]
      },
      {
        "id": "avis-clients",
        "h2": "Avis clients sur Google",
        "blocks": [
          {
            "type": "reviews"
          },
          {
            "type": "link",
            "text": "Voir la page Avis",
            "href": "/avis/"
          }
        ]
      },
      {
        "id": "diagnostic-gratuit-ou-audit-payant",
        "h2": "Diagnostic gratuit ou audit de compte payant",
        "blocks": [
          {
            "type": "p",
            "text": "Le diagnostic est gratuit : un appel de 30 minutes, puis un compte rendu écrit avec trois priorités, envoyé sous 48 heures. Ce n'est pas un audit. L'audit de compte est payant, de 400 à 500 DT hors taxes, et rendu par écrit."
          },
          {
            "type": "steps",
            "items": DIAGNOSTIC_STEPS
          },
          {
            "type": "link",
            "text": "Réserver le diagnostic gratuit",
            "href": "/contact/"
          }
        ]
      },
      {
        "id": "qui-pilote-votre-compte",
        "h2": "Qui pilote votre compte",
        "blocks": [
          {
            "type": "p",
            "text": "Je suis consultant indépendant : je pilote moi-même votre compte, de l'audit au rapport mensuel. Je pilote des comptes Google Ads depuis 2022 : une cinquantaine de comptes, pour des budgets publicitaires de 1 000 à 5 000 DT par mois. Je suis consultant en marketing digital : SEO, GEO, Google Ads et Meta Ads. Je règle aussi le suivi des conversions avec Google Analytics 4 et Google Tag Manager. Je travaille en français, en arabe et en anglais."
          },
          {
            "type": "p",
            "text": "J'ai obtenu la certification Google Ads sur le Réseau de Recherche. Je détiens la certification Google Ads pour le Réseau Display. Je détiens aussi deux certifications Google Marketing Platform, obtenues le 18 février 2026 : Display & Video 360 et Campaign Manager 360."
          },
          {
            "type": "link",
            "text": "Vérifier le certificat Google Ads Display",
            "href": "https://skillshop.credential.net/518f8469-f11d-4036-80ab-ec151e70d591"
          },
          {
            "type": "link",
            "text": "Vérifier le certificat Display & Video 360",
            "href": "https://skillshop.credential.net/791c02af-8507-425e-a99a-2133da6f6e00"
          },
          {
            "type": "link",
            "text": "Vérifier le certificat Campaign Manager 360",
            "href": "https://skillshop.credential.net/2ed04b11-b8fc-4494-a401-bbd0c73e247b"
          },
          {
            "type": "link",
            "text": "Parcours de Majed Ayari",
            "href": "/a-propos/"
          },
          {
            "type": "link",
            "text": "Formation Google Ads",
            "href": "/formations/google-ads/"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Êtes-vous Google Partner ?",
        "a": "Non, je n'ai pas le badge Google Partner. Mes certifications Google sont individuelles, et chacune renvoie à sa page de vérification chez Google."
      },
      {
        "q": "Qui est le meilleur consultant Google Ads en Tunisie ?",
        "a": "Aucun classement officiel ne le dit. Comparez sur cinq points vérifiables : des avis publics, une certification avec son lien, un compte à votre nom, une rémunération claire et un résultat daté."
      },
      {
        "q": "Êtes-vous une agence, un consultant ou un freelance ?",
        "a": "Je suis consultant indépendant. Vous traitez avec moi, sans commercial ni chef de projet, et je pilote moi-même votre compte."
      },
      {
        "q": "Où lire des avis sur votre travail ?",
        "a": "Sur ma fiche Google, qui compte deux avis, et sur la page Avis de ce site, qui les reproduit avec leur source."
      },
      {
        "q": "Vos certifications Google Ads sont-elles vérifiables ?",
        "a": "Oui. Chaque certificat renvoie à sa page chez Google, dans la section « Qui pilote votre compte »."
      },
      {
        "q": "Quel est le tarif d'un consultant Google Ads en Tunisie ?",
        "a": "Mon audit de compte coûte 400 à 500 DT et ma gestion mensuelle 400 à 1 500 DT par mois, hors taxes. Le budget publicitaire payé à Google s'ajoute."
      },
      {
        "q": "Quel budget Google Ads faut-il pour démarrer ?",
        "a": "Je n'impose aucun budget minimum pour démarrer une campagne Google Ads. Le budget part du nombre de demandes visé et du coût que votre marge accepte."
      },
      {
        "q": "Qui est propriétaire du compte Google Ads ?",
        "a": "Vous êtes propriétaire du compte Google Ads. Je travaille avec les accès que vous me donnez."
      },
      {
        "q": "L'audit de compte Google Ads est-il payant ?",
        "a": "Oui, l'audit de compte est payant. Son prix figure dans le tableau des tarifs, et je le rends par écrit."
      },
      {
        "q": "Quelle différence entre un consultant et un expert Google Ads ?",
        "a": "Consultant Google Ads et expert Google Ads désignent le même métier. Demandez plutôt qui pilotera votre compte, et sur quel chiffre la personne sera jugée."
      },
      {
        "q": "Combien de temps avant de voir des résultats sur Google Ads ?",
        "a": "Je ne donne aucun délai ferme de résultat sur Google Ads. Les annonces peuvent s'afficher dès que Google les approuve, mais une tendance se juge après la phase d'apprentissage."
      },
      {
        "q": "Y a-t-il un engagement de durée ?",
        "a": "Oui, la gestion mensuelle demande un engagement minimum de 3 mois. L'audit de compte est ponctuel."
      },
      {
        "q": "Faut-il choisir entre Google Ads et le SEO ?",
        "a": "Non, Google Ads et le SEO se complètent. Google Ads peut amener des demandes pendant que les pages gagnent leur place en référencement naturel."
      },
      {
        "q": "Travaillez-vous pour des entreprises hors de Tunisie ?",
        "a": "Oui, je travaille aussi pour des entreprises en France et au Québec. Elles sont facturées sans taxe."
      }
    ],
    "cta": {
      "title": "Parlons de votre compte Google Ads",
      "text": "Décrivez votre activité et ce que vous attendez de vos campagnes, par le formulaire ou par WhatsApp au +216 50 908 530.",
      "label": "Demander un audit de compte"
    }
  },
  // ───────────────────────── S31 · Audit de compte Google Ads (chaîne entités → écart → rédaction → humanizer/boileau, 14/10/2026) ─────────────────────────
  S31: {
    "answer": "Un audit de compte Google Ads montre où part votre budget : ce que le compte compte comme conversion, quelles recherches déclenchent vos annonces, où dépensent vos campagnes, Performance Max comprise. Je le fais en lecture seule, sans rien modifier dans votre compte. Il est payant, de 400 à 500 DT hors taxes, et rendu en une semaine.",
    "sections": [
      {
        "id": "livrable",
        "h2": "Ce que vous recevez",
        "blocks": [
          {
            "type": "p",
            "text": "Un audit rendu en une semaine, avec une restitution en visio, aux heures françaises si vous êtes en France."
          },
          {
            "type": "table",
            "head": [
              "Point",
              "Détail"
            ],
            "rows": [
              [
                "Prix",
                "De 400 à 500 DT hors taxes"
              ],
              [
                "Délai",
                "Rendu en 1 semaine"
              ],
              [
                "Accès au compte",
                "Lecture seule : je ne modifie rien"
              ],
              [
                "Restitution",
                "En visio"
              ],
              [
                "Document remis",
                "[À COMPLÉTER : format et contenu du document remis après l'audit]"
              ]
            ]
          }
        ]
      },
      {
        "id": "perimetre",
        "h2": "Ce que couvre l'audit",
        "blocks": [
          {
            "type": "p",
            "text": "L'audit couvre au moins quatre sujets."
          },
          {
            "type": "steps",
            "items": [
              {
                "title": "Les conversions",
                "text": "Ce que le compte déclare comme conversion, et ce qui correspond à une vraie demande chez vous. Je regarde ce point en premier : si ce chiffre est faux, tout le reste l'est aussi."
              },
              {
                "title": "Les termes de recherche",
                "text": "Les recherches réelles qui ont déclenché vos annonces, y compris celles qui n'ont aucun rapport avec votre offre."
              },
              {
                "title": "Les recherches à exclure",
                "text": "Celles que le compte exclut déjà, et celles qu'il devrait exclure."
              },
              {
                "title": "Performance Max",
                "text": "Où ces campagnes automatisées de Google diffusent, et ce qu'elles déclarent comme résultat."
              }
            ]
          },
          {
            "type": "p",
            "text": "[À COMPLÉTER : liste complète des autres points de contrôle de l'audit (structure, enchères, annonces, pages d'arrivée), à confirmer par Majed]"
          }
        ]
      },
      {
        "id": "pas-de-conversion",
        "h2": "Pourquoi Google Ads ne convertit pas : trois chiffres à sortir avant l'audit",
        "blocks": [
          {
            "type": "p",
            "text": "Avant de chercher une cause, comparez ce que Google Ads déclare à ce qui arrive vraiment chez vous. Prenez trois chiffres sur la même période."
          },
          {
            "type": "list",
            "items": [
              "Ce que vous avez dépensé dans Google Ads.",
              "Le nombre de conversions que Google Ads déclare.",
              "Le nombre de vraies demandes reçues (appels, formulaires, messages), compté dans votre propre outil de suivi ou votre CRM, le fichier où vous gardez vos contacts."
            ]
          },
          {
            "type": "p",
            "text": "Divisez la dépense par le nombre de conversions déclarées, puis par le nombre de vraies demandes."
          },
          {
            "type": "link",
            "text": "Google Ads sans conversion : le guide",
            "href": "/ressources/google-ads/zero-conversion/"
          },
          {
            "type": "link",
            "text": "Vérifier et fiabiliser le suivi des conversions",
            "href": "/services/mesure-conversions/"
          }
        ]
      },
      {
        "id": "audit-ou-accompagnement",
        "h2": "Audit seul ou accompagnement mensuel",
        "blocks": [
          {
            "type": "p",
            "text": "L'audit est une photo du compte à un moment donné. Si vous voulez ensuite que je pilote le compte, la gestion Google Ads se fait au forfait fixe de 400 à 1 500 DT par mois, sans pourcentage sur votre budget publicitaire. L'engagement minimum de 3 mois ne concerne que les accompagnements mensuels, pas l'audit."
          },
          {
            "type": "link",
            "text": "Consultant Google Ads : la gestion mensuelle",
            "href": "/services/google-ads/"
          }
        ]
      },
      {
        "id": "pour-qui",
        "h2": "Pour qui est cet audit",
        "blocks": [
          {
            "type": "p",
            "text": "Pour une entreprise qui a déjà un compte Google Ads et doute de ce qu'il rapporte. Il n'y a ni budget minimum ni taille de site minimum. Sans compte existant, il n'y a rien à auditer : la gestion Google Ads est alors le bon point de départ."
          },
          {
            "type": "link",
            "text": "Comment un consultant Google Ads pilote un compte",
            "href": "/services/google-ads/"
          }
        ]
      },
      {
        "id": "prix",
        "h2": "Combien coûte un audit Google Ads",
        "blocks": [
          {
            "type": "table",
            "head": [
              "Élément",
              "Détail"
            ],
            "rows": [
              [
                "Audit de compte Google Ads",
                "De 400 à 500 DT hors taxes"
              ],
              [
                "Taxes",
                "Tunisie : TVA de 19 %. France et Québec : facture sans taxe"
              ],
              [
                "Devise",
                "Prix affichés en DT. Une entreprise en France est facturée en euros"
              ],
              [
                "Paiement",
                "Virement bancaire"
              ]
            ]
          },
          {
            "type": "link",
            "text": "Voir tous les tarifs",
            "href": "/tarifs/"
          }
        ]
      },
      {
        "id": "tunisie",
        "h2": "Faire auditer son compte Google Ads par un consultant en Tunisie",
        "blocks": [
          {
            "type": "p",
            "text": "Un accès en lecture suffit : j'audite votre compte depuis la Tunisie sans rien modifier, et la restitution se fait en visio aux heures françaises."
          },
          {
            "type": "link",
            "text": "Consultant Google Ads en Tunisie : le service",
            "href": "/services/google-ads/"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Votre audit Google Ads est-il gratuit ?",
        "a": "Non. Il coûte de 400 à 500 DT hors taxes et il est rendu en une semaine."
      },
      {
        "q": "Quels accès dois-je vous donner ?",
        "a": "Un accès en lecture au compte Google Ads suffit. Je ne modifie rien dans le compte."
      },
      {
        "q": "Combien de temps prend un audit Google Ads ?",
        "a": "Une semaine."
      },
      {
        "q": "Que contient le rendu de l'audit ?",
        "a": "Une restitution en visio. [À COMPLÉTER : format et contenu du document remis]"
      },
      {
        "q": "Un audit Google Ads, est-ce la même chose qu'un audit SEO ?",
        "a": "Non. L'audit Google Ads porte sur la publicité payante (SEA). L'audit SEO, qui porte sur le référencement naturel, est un autre service, de 500 à 1 500 DT hors taxes."
      },
      {
        "q": "Y a-t-il un budget minimum pour demander un audit ?",
        "a": "Non. Il n'y a ni budget publicitaire minimum ni taille de site minimum. Il faut un compte Google Ads existant."
      },
      {
        "q": "Faut-il s'engager pour plusieurs mois ?",
        "a": "Pas pour l'audit. L'engagement minimum de 3 mois ne concerne que les accompagnements mensuels."
      }
    ],
    "cta": {
      "title": "Faire auditer votre compte Google Ads",
      "text": "Décrivez-moi votre compte et ce que vous en attendez.",
      "label": "Demander un audit"
    }
  },
  // ───────── S40 · Consultant Meta Ads en Tunisie (seo-contentX, entités + HCU, 24/12/2026 ; remplace l.ancien contenu S40 et la page N03 supprimée) ─────────
  S40: {
    "meta": "Majed Ayari, consultant Meta Ads indépendant en Tunisie, à Hammamet : publicité Facebook et Instagram. Diagnostic gratuit, gestion de 400 à 1 500 DT par mois.",
    "answer": "Je suis Majed Ayari, consultant Meta Ads indépendant en Tunisie. Je travaille depuis Hammamet et je gère des comptes Meta Ads depuis 2022. Le premier échange est un diagnostic gratuit de 30 minutes. Un consultant Meta Ads pilote vos campagnes de publicité sur Facebook et Instagram : objectif, ciblage, annonces et suivi des demandes. La gestion mensuelle coûte 400 à 1 500 DT par mois, hors taxes, au forfait fixe. Je ne prends aucun pourcentage sur votre budget publicitaire. Le compte publicitaire reste à votre nom. Je réponds sous 48 heures.",
    "sections": [
      {
        "id": "ce-que-fait-un-consultant-meta-ads",
        "h2": "Ce que fait un consultant Meta Ads",
        "blocks": [
          {
            "type": "p",
            "text": "Meta Ads est la régie publicitaire de Meta, le groupe qui possède Facebook, Instagram, Messenger et WhatsApp. Vos annonces s'affichent dans le fil, les stories et les Reels de personnes qui ne cherchaient pas votre offre."
          },
          {
            "type": "table",
            "head": [
              "Activité",
              "Ce que je regarde",
              "Pourquoi"
            ],
            "rows": [
              [
                "Objectif de campagne",
                "Ce que Meta doit obtenir : visites, demandes ou ventes",
                "Meta optimise vers l'objectif choisi"
              ],
              [
                "Ciblage",
                "À qui l'annonce est montrée : zone, âge, audiences",
                "Éviter de payer pour des personnes hors cible"
              ],
              [
                "Annonces",
                "Images, vidéos, textes et page de destination",
                "Tester des messages (prix, délai, garantie), garder ce qui marche"
              ],
              [
                "Suivi des conversions",
                "Formulaires, appels, messages et achats",
                "Piloter sur le résultat réel"
              ],
              [
                "Reporting",
                "Chiffres du mois, décisions prises, prochaine étape",
                "Savoir ce que produit le budget"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Facebook Ads est l'ancien nom de Meta Ads : le groupe s'appelle Meta depuis 2021."
          }
        ]
      },
      {
        "id": "l-audit-du-compte-publicitaire-premiere-",
        "h2": "L'audit du compte publicitaire, première étape",
        "blocks": [
          {
            "type": "p",
            "text": "L'audit dit où part votre budget et quoi corriger d'abord. Je ne le vends pas à part : il ouvre la gestion mensuelle, et je le rends en une semaine, par écrit."
          },
          {
            "type": "p",
            "text": "L'audit répond à quatre questions :"
          },
          {
            "type": "list",
            "items": [
              "Objectif : que demande-t-on à Meta d'obtenir ?",
              "Suivi : que compte le compte comme résultat, et combien de fois ?",
              "Demandes : d'où viennent-elles, et lesquelles deviennent des clients ?",
              "Dépense : quelles campagnes dépensent sans demande derrière ?"
            ]
          },
          {
            "type": "p",
            "text": "Je vérifie le comptage avant de toucher aux campagnes. Meta optimise sur ce qu'on lui signale : un suivi faux lui apprend à chercher les mauvaises personnes."
          }
        ]
      },
      {
        "id": "quel-objectif-de-campagne-choisir",
        "h2": "Quel objectif de campagne choisir",
        "blocks": [
          {
            "type": "p",
            "text": "L'objectif de campagne dit à Meta quelle action chercher. C'est le premier réglage que je contrôle."
          },
          {
            "type": "table",
            "head": [
              "Objectif dans Meta Ads",
              "Ce que Meta cherche",
              "Quand je le propose"
            ],
            "rows": [
              [
                "Notoriété",
                "Montrer l'annonce au plus grand nombre",
                "Lancement d'une marque, événement local"
              ],
              [
                "Trafic",
                "Des clics vers votre site web",
                "Rarement seul : un clic n'est pas une demande"
              ],
              [
                "Interactions",
                "Mentions J'aime, commentaires, messages",
                "Ouvrir des conversations sur Messenger ou WhatsApp"
              ],
              [
                "Prospects",
                "Des formulaires remplis, des messages ou des appels",
                "Services, formation, vente aux entreprises (B2B)"
              ],
              [
                "Ventes",
                "Des achats sur votre boutique en ligne",
                "Boutique dont le suivi des achats fonctionne"
              ],
              [
                "Promotion de l'application",
                "Des installations d'application",
                "Si vous avez une application mobile"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Une campagne à l'objectif Trafic est optimisée pour le clic. Meta y cherche les personnes qui cliquent, sans regarder si elles achètent."
          }
        ]
      },
      {
        "id": "ciblage-annonces-et-fatigue-creative",
        "h2": "Ciblage, annonces et fatigue créative",
        "blocks": [
          {
            "type": "p",
            "text": "Le ciblage dit à qui l'annonce est montrée. Sur Meta, il se règle à quatre niveaux :"
          },
          {
            "type": "list",
            "items": [
              "Zone et profil : ville, pays, âge, langue.",
              "Centres d'intérêt : Meta les déduit de l'activité des personnes, et les traite de plus en plus comme des suggestions.",
              "Listes de clients et audiences similaires : vos clients actuels, ou des personnes qui leur ressemblent.",
              "Retargeting : personnes qui ont déjà visité votre site ou votre page."
            ]
          },
          {
            "type": "p",
            "text": "Le retargeting relance les visiteurs qui sont partis sans demander ni acheter. Il a besoin d'un suivi qui fonctionne pour reconnaître ces visiteurs."
          },
          {
            "type": "p",
            "text": "Plusieurs messages sont testés en parallèle, puis comparés sur les demandes obtenues."
          },
          {
            "type": "p",
            "text": "La fatigue créative arrive quand les mêmes personnes voient la même annonce trop souvent : le taux de clic baisse et le coût monte. La répétition, nombre moyen de fois où une personne a vu l'annonce, indique quand remplacer un visuel."
          }
        ]
      },
      {
        "id": "suivi-des-conversions-pixel-meta-api-con",
        "h2": "Suivi des conversions : Pixel Meta, API Conversions, WhatsApp",
        "blocks": [
          {
            "type": "p",
            "text": "Le Pixel Meta est un petit code installé sur votre site. Le Pixel signale à Meta qu'un visiteur a rempli un formulaire ou payé une commande."
          },
          {
            "type": "p",
            "text": "L'API Conversions envoie la même information depuis votre serveur, sans passer par le navigateur du visiteur. Les deux se complètent : des navigateurs comme Safari et Firefox limitent ce que le Pixel enregistre. Le refus du visiteur dans le bandeau de cookies s'applique au Pixel comme à l'API Conversions."
          },
          {
            "type": "p",
            "text": "J'ai mis en place le suivi des appels et de WhatsApp chez des clients. Si vos prospects vous écrivent plutôt que de remplir un formulaire, ce suivi compte autant que le Pixel."
          },
          {
            "type": "link",
            "text": "Suivi des conversions : le service",
            "href": "/services/mesure-conversions/"
          }
        ]
      },
      {
        "id": "formulaire-instantane-page-de-destinatio",
        "h2": "Formulaire instantané, page de destination ou WhatsApp",
        "blocks": [
          {
            "type": "p",
            "text": "La génération de leads sur Meta passe par trois chemins. Un lead est une demande laissée par un prospect : un formulaire, un appel ou un message."
          },
          {
            "type": "table",
            "head": [
              "Format",
              "Comment ça marche",
              "À vérifier avant de choisir"
            ],
            "rows": [
              [
                "Formulaire instantané (Lead Ad)",
                "Un formulaire s'ouvre dans Facebook ou Instagram, sans quitter l'application",
                "Les demandes sont-elles assez sérieuses pour que votre équipe les rappelle ?"
              ],
              [
                "Page de destination",
                "La personne arrive sur une page de votre site et remplit le formulaire",
                "Votre page est-elle claire et rapide sur téléphone ?"
              ],
              [
                "WhatsApp ou Messenger",
                "La personne ouvre une conversation avec vous",
                "Quelqu'un peut-il répondre dans la journée ?"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Le bon chemin dépend de la façon dont vos clients vous contactent aujourd'hui, et de ce que votre équipe sait traiter."
          },
          {
            "type": "link",
            "text": "Envoyer les leads Meta sur WhatsApp",
            "href": "/ressources/meta-ads/leads-meta-whatsapp/"
          }
        ]
      },
      {
        "id": "ma-methode-en-quatre-etapes",
        "h2": "Ma méthode en quatre étapes",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Audit : état des lieux du compte publicitaire, rendu en une semaine.",
              "Mesure : chaque demande comptée une fois, au bon endroit (formulaire, appel, message WhatsApp).",
              "Pilotage : le critère est le coût d'une demande utile.",
              "Transfert : je vous explique ce que je fais, pour que vous puissiez reprendre la main."
            ]
          },
          {
            "type": "link",
            "text": "Ma méthode de travail",
            "href": "/methode/"
          }
        ]
      },
      {
        "id": "tarifs-d-un-consultant-meta-ads-en-tunis",
        "h2": "Tarifs d'un consultant Meta Ads en Tunisie",
        "blocks": [
          {
            "type": "p",
            "text": "Un devis écrit précise le périmètre avant tout engagement."
          },
          {
            "type": "table",
            "head": [
              "Formule",
              "Ce que vous recevez",
              "Prix (hors taxes)",
              "Condition"
            ],
            "rows": [
              [
                "Gestion mensuelle",
                "Pilotage continu des campagnes Facebook et Instagram",
                "400 à 1 500 DT par mois, forfait fixe",
                "Engagement minimum de 3 mois"
              ],
              [
                "Mise en place du suivi des conversions",
                "Mesure des formulaires, appels et messages",
                "500 à 1 200 DT",
                "Ponctuel"
              ],
              [
                "Mission à la journée",
                "Intervention ponctuelle sur le compte",
                "500 DT par jour",
                "Sur devis"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Mon forfait ne change pas si votre investissement publicitaire augmente. Le budget des annonces, payé à Meta, s'ajoute à ces prix. Je n'impose aucun budget minimum."
          },
          {
            "type": "p",
            "text": "Une entreprise en Tunisie paie la TVA de 19 %. Une entreprise en France ou au Québec est facturée sans taxe."
          },
          {
            "type": "link",
            "text": "Tous les tarifs",
            "href": "/tarifs/"
          }
        ]
      },
      {
        "id": "sponsoring-facebook-en-tunisie-booster-o",
        "h2": "Sponsoring Facebook en Tunisie : booster ou lancer une campagne",
        "blocks": [
          {
            "type": "p",
            "text": "En Tunisie, on dit « sponsoring Facebook » pour parler de publicité Meta. Le mot recouvre deux gestes différents."
          },
          {
            "type": "table",
            "head": [
              "",
              "Bouton « Booster la publication »",
              "Campagne dans le Gestionnaire de publicités"
            ],
            "rows": [
              [
                "Où ça se règle",
                "Depuis la page Facebook ou le compte Instagram",
                "Dans l'outil publicitaire de Meta"
              ],
              [
                "Objectif",
                "Surtout des mentions J'aime, des vues et des messages",
                "Au choix : prospects, ventes, trafic, notoriété"
              ],
              [
                "Ciblage",
                "Zone, âge et centres d'intérêt",
                "Tous les réglages, dont le retargeting"
              ],
              [
                "Annonces",
                "Une publication existante",
                "Plusieurs annonces testées en parallèle"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Booster une publication suffit pour faire voir une annonce d'événement à vos abonnés. Pour obtenir des demandes ou des ventes, je passe par une campagne dans le Gestionnaire de publicités, avec un objectif choisi et un suivi par le Pixel."
          },
          {
            "type": "p",
            "text": "Vos clients tunisiens écrivent en français, en arabe ou dans un mélange des deux. L'annonce reprend la langue de la personne visée."
          }
        ]
      },
      {
        "id": "exemple-en-e-commerce-un-compte-meta-ads",
        "h2": "Exemple en e-commerce : un compte Meta Ads",
        "blocks": [
          {
            "type": "p",
            "text": "Ce relevé vient du compte Meta Ads d'un de mes clients, une boutique en ligne de cosmétiques. Le client reste anonyme, et le graphique est établi à partir des données du compte."
          },
          {
            "type": "p",
            "text": "En juin 2026, 77 % du budget tournait sur des campagnes à l'objectif Trafic. En accord avec le client, j'ai décidé de passer le compte à l'objectif Ventes : les premières campagnes Ventes ont démarré à la mi-juin, et les dernières campagnes Trafic se sont arrêtées début août. En juin puis en octobre 2026, la dépense est proche : 6 234 puis 6 472 dollars. Les clics vers le site sont passés de 16 051 à 13 980. Les achats que Meta attribue aux annonces sont passés de 38 à 606."
          },
          {
            "type": "figure",
            "src": "/preuves/meta-ads-boutique-cosmetiques-juin-octobre.svg",
            "alt": "Graphique : dépense, clics vers le site et achats attribués d'une boutique en ligne de cosmétiques, juin et octobre 2026",
            "width": 960,
            "height": 440,
            "caption": "Données Meta Ads du compte, relevé du 24 décembre 2026. Client anonymisé. Achats attribués par Meta à ses annonces, selon sa propre mesure."
          },
          {
            "type": "p",
            "text": "Cet écart ne vient pas du seul changement d'objectif. Voici les limites de la comparaison :"
          },
          {
            "type": "list",
            "items": [
              "Attribution : ces achats sont ceux que Meta s'attribue. Ils ne se comparent pas ligne à ligne avec les commandes de la boutique.",
              "Point de départ : en juin, 22 des 38 achats venaient déjà des campagnes Trafic.",
              "Progression : la hausse a continué après le changement, avec 148 achats en août puis 350 en septembre.",
              "Structure : de nouvelles campagnes Ventes ont été lancées fin juillet, dont une campagne de retargeting qui a pris le relais de celle à l'objectif Trafic.",
              "Promotions : une campagne de rabais hebdomadaires tournait en octobre.",
              "Saison : juin et octobre ne sont pas la même période de vente."
            ]
          },
          {
            "type": "p",
            "text": "Ces chiffres décrivent ce compte ; ils ne prédisent rien pour le vôtre."
          }
        ]
      },
      {
        "id": "exemple-en-generation-de-leads-un-compte",
        "h2": "Exemple en génération de leads : un compte Meta Ads",
        "blocks": [
          {
            "type": "p",
            "text": "Je travaille aussi en génération de leads. Ce second relevé vient du compte Meta Ads d'un de mes clients, une entreprise de traitement de l'eau. Le client reste anonyme. Ici, le résultat compté est un lead : une demande envoyée par formulaire."
          },
          {
            "type": "p",
            "text": "En accord avec le client, j'ai restructuré le compte à la mi-avril 2026. De janvier à mars, le compte a reçu 58 leads pour 1 767 dollars, soit 30 dollars par lead. De mai à juillet, il a reçu 228 leads pour 3 234 dollars, soit 14 dollars par lead."
          },
          {
            "type": "figure",
            "src": "/preuves/meta-ads-traitement-eau-leads-avant-apres.svg",
            "alt": "Graphique : dépense, leads et coût par lead d'une entreprise de traitement de l'eau sur Meta Ads, janvier à mars puis mai à juillet 2026",
            "width": 960,
            "height": 440,
            "caption": "Données Meta Ads du compte, relevé du 24 décembre 2026. Client anonymisé. Leads comptés par Meta. Avant : du 1er janvier au 31 mars 2026. Après : du 1er mai au 31 juillet 2026."
          },
          {
            "type": "p",
            "text": "Sur l'année, de janvier à novembre 2026, le compte a reçu 629 leads pour 10 625 dollars, soit 17 dollars par lead."
          },
          {
            "type": "p",
            "text": "Quatre limites :"
          },
          {
            "type": "list",
            "items": [
              "Comptage : ces leads sont ceux que Meta compte. Leur qualification se vérifie chez le client.",
              "Budget : la dépense a presque doublé entre les deux périodes.",
              "Promotions : l'équipe du client lance aussi ses propres campagnes, dont une promotion en avril et en mai.",
              "Variations : le coût par lead est remonté à 26 dollars en novembre."
            ]
          }
        ]
      },
      {
        "id": "exemple-en-tunisie-une-agence-de-voyage",
        "h2": "Exemple en Tunisie : une agence de voyage",
        "blocks": [
          {
            "type": "p",
            "text": "Pour une agence de voyage en Tunisie, j'ai créé une campagne de prospection et une campagne de remarketing, installé le Pixel Meta et le suivi des conversions, et défini la stratégie des visuels publicitaires. Ces deux campagnes de formulaires ont amené 42 demandes en 30 jours, du 25 novembre au 24 décembre 2026. La dépense est de 1 111 dinars, soit 26,46 dinars par demande."
          },
          {
            "type": "table",
            "head": [
              "Campagne",
              "Demandes",
              "Coût par demande",
              "Dépense"
            ],
            "rows": [
              [
                "Prospection",
                "37",
                "22,08 dinars",
                "816,83 dinars"
              ],
              [
                "Remarketing",
                "5",
                "58,92 dinars",
                "294,61 dinars"
              ]
            ]
          },
          {
            "type": "figure",
            "src": "/preuves/capture-meta-ads-agence-voyage.webp",
            "alt": "Capture du gestionnaire de publicités Meta : résultats, coût par résultat, montant dépensé, impressions et couverture de deux campagnes, du 25 novembre au 24 décembre 2026",
            "width": 1600,
            "height": 250,
            "caption": "Capture du gestionnaire de publicités Meta, 30 derniers jours au 24 décembre 2026. Client anonymisé : les noms des campagnes sont floutés."
          },
          {
            "type": "p",
            "text": "Ces chiffres comptent des formulaires remplis, pas des réservations. Ils décrivent un compte, pas le vôtre."
          }
        ]
      },
      {
        "id": "quand-meta-ads-ne-passe-pas-en-premier",
        "h2": "Quand Meta Ads ne passe pas en premier",
        "blocks": [
          {
            "type": "p",
            "text": "Je ne promets ni nombre de leads, ni coût par lead, ni délai de résultat. Certaines situations demandent d'abord autre chose :"
          },
          {
            "type": "list",
            "items": [
              "Personne ne peut répondre aux demandes dans la journée : une demande qui attend refroidit.",
              "Aucune annonce ni aucun visuel n'est disponible, et personne ne peut en produire.",
              "L'offre n'est pas claire : mieux vaut la préciser avant de payer pour la montrer.",
              "Vos clients cherchent déjà votre service sur Google : Google Ads passe alors en premier."
            ]
          }
        ]
      },
      {
        "id": "meta-ads-et-google-ads",
        "h2": "Meta Ads et Google Ads",
        "blocks": [
          {
            "type": "p",
            "text": "Google capte une demande qui existe déjà : la personne tape ce qu'elle cherche. Meta crée la demande : votre annonce apparaît dans le fil de quelqu'un qui n'y pensait pas encore."
          },
          {
            "type": "table",
            "head": [
              "",
              "Google Ads",
              "Meta Ads (Facebook et Instagram)"
            ],
            "rows": [
              [
                "Point de départ",
                "Une recherche tapée par la personne",
                "Une personne qui fait défiler son fil"
              ],
              [
                "Ce qu'il faut soigner en premier",
                "Les mots-clés et la page de destination",
                "L'image, le message et les données renvoyées à Meta"
              ],
              [
                "Question à se poser",
                "Les gens cherchent-ils déjà mon service ?",
                "Dois-je faire connaître mon offre, ou relancer des visiteurs ?"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Je pilote les deux canaux. Si Google suffit à votre besoin, je vous le dis plutôt que d'ouvrir un second canal."
          },
          {
            "type": "link",
            "text": "Google Ads ou Facebook Ads : lequel choisir",
            "href": "/ressources/google-ads/google-ads-ou-facebook-ads/"
          },
          {
            "type": "link",
            "text": "Consultant Google Ads en Tunisie : le service",
            "href": "/services/google-ads/"
          }
        ]
      },
      {
        "id": "meta-ads-et-referencement-naturel-seo",
        "h2": "Meta Ads et référencement naturel (SEO)",
        "blocks": [
          {
            "type": "p",
            "text": "Le référencement naturel complète la publicité Meta : une personne qui a vu votre annonce peut ensuite taper votre nom dans Google avant de vous contacter."
          },
          {
            "type": "table",
            "head": [
              "",
              "Meta Ads",
              "Référencement naturel (SEO)"
            ],
            "rows": [
              [
                "Ce que vous payez",
                "La diffusion des annonces",
                "Le travail sur le site, pas le clic"
              ],
              [
                "Délai d'apparition",
                "Dès que Meta approuve les annonces",
                "Après indexation et classement des pages"
              ],
              [
                "Quand vous arrêtez",
                "Les annonces disparaissent",
                "Les pages restent en ligne ; leur classement peut évoluer"
              ],
              [
                "Ce que la personne fait",
                "Elle découvre votre offre",
                "Elle cherche déjà une réponse"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Les deux canaux s'échangent des données. Les messages d'annonce qui amènent des demandes donnent des sujets de pages. Les pages les plus visitées du site donnent des audiences de retargeting."
          },
          {
            "type": "p",
            "text": "Je fais du SEO depuis 2013, et je peux piloter les deux canaux pour le même client, dans une seule stratégie."
          },
          {
            "type": "link",
            "text": "Consultant SEO en Tunisie : le service",
            "href": "/services/seo/"
          }
        ]
      },
      {
        "id": "consultant-meta-ads-ou-agence",
        "h2": "Consultant Meta Ads ou agence",
        "blocks": [
          {
            "type": "p",
            "text": "Posez ces questions à un consultant comme à une agence."
          },
          {
            "type": "table",
            "head": [
              "Question à poser",
              "Consultant",
              "Agence"
            ],
            "rows": [
              [
                "Qui pilote votre compte ?",
                "Moi, la personne à qui vous avez parlé",
                "À demander : une équipe, avec parfois un chef de projet entre vous et le compte"
              ],
              [
                "Qui produit les visuels ?",
                "Vous ou votre prestataire, à préciser au devis",
                "À demander : certaines agences ont un studio"
              ],
              [
                "Plusieurs réseaux sociaux en parallèle",
                "Limités à une personne",
                "Équipes par canal possibles"
              ],
              [
                "Rémunération",
                "Forfait fixe, sans pourcentage du budget",
                "À demander : forfait ou pourcentage du budget"
              ]
            ]
          },
          {
            "type": "link",
            "text": "Consultant ou agence : comment choisir",
            "href": "/ressources/choisir/freelance-ou-agence-seo/"
          }
        ]
      },
      {
        "id": "comment-choisir-un-consultant-meta-ads-en-tunisie",
        "h2": "Comment choisir un consultant Meta Ads en Tunisie",
        "blocks": [
          {
            "type": "p",
            "text": "Quatre points se vérifient avant de confier un compte publicitaire, chez moi comme chez un autre consultant ou une agence."
          },
          {
            "type": "table",
            "head": [
              "Critère",
              "Ce qu'il faut demander",
              "Ma réponse"
            ],
            "rows": [
              [
                "Des avis publics",
                "Des avis lisibles sur une plateforme tierce, avec leur lien",
                "Deux avis sur ma fiche Google, reproduits plus bas"
              ],
              [
                "Un compte à votre nom",
                "Qui est propriétaire du compte publicitaire et du Pixel",
                "Vous. Le compte publicitaire reste à votre nom"
              ],
              [
                "Une rémunération claire",
                "Forfait fixe ou pourcentage du budget",
                "Diagnostic gratuit, puis forfait fixe de 400 à 1 500 DT par mois, sans pourcentage"
              ],
              [
                "Un résultat daté",
                "Un chiffre, sa période et sa source",
                "Trois comptes présentés plus haut, dont une agence de voyage en Tunisie"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Aucun classement ne désigne le meilleur consultant Meta Ads en Tunisie. Ces quatre points permettent de comparer sur pièces."
          }
        ]
      },
      {
        "id": "zone-servie",
        "h2": "Où je travaille : Hammamet et toute la Tunisie",
        "blocks": [
          {
            "type": "p",
            "text": "Je travaille depuis Hammamet, pour des entreprises de toute la Tunisie. Le travail se fait à distance, et les points d'étape en visio, en français, en arabe ou en anglais."
          },
          {
            "type": "link",
            "text": "Voir ma fiche Google à Hammamet",
            "href": GBP.mapsUrl
          }
        ]
      },
      {
        "id": "avis-clients",
        "h2": "Avis clients sur Google",
        "blocks": [
          {
            "type": "reviews"
          },
          {
            "type": "link",
            "text": "Voir la page Avis",
            "href": "/avis/"
          }
        ]
      },
      {
        "id": "diagnostic-gratuit",
        "h2": "Premier pas : un diagnostic gratuit de 30 minutes",
        "blocks": [
          {
            "type": "p",
            "text": "Le diagnostic est gratuit : un appel de 30 minutes, puis un compte rendu écrit avec trois priorités, envoyé sous 48 heures. Ce n'est pas un audit du compte publicitaire."
          },
          {
            "type": "steps",
            "items": DIAGNOSTIC_STEPS
          },
          {
            "type": "link",
            "text": "Réserver le diagnostic gratuit",
            "href": "/contact/"
          }
        ]
      },
      {
        "id": "qui-pilote-votre-compte",
        "h2": "Qui pilote votre compte",
        "blocks": [
          {
            "type": "p",
            "text": "Je suis consultant indépendant : je pilote moi-même votre compte, de l'audit au rapport mensuel. Je suis consultant en marketing digital : SEO, GEO, Google Ads et Meta Ads. Je gère des comptes Meta Ads depuis 2022 : une quarantaine de comptes, pour des budgets publicitaires de 500 à 1 000 DT par mois. Je règle aussi Google Analytics 4 et Google Tag Manager, qui servent au suivi des conversions. Ma règle est la même sur chaque canal : mesurer avant de dépenser."
          },
          {
            "type": "link",
            "text": "Parcours de Majed Ayari",
            "href": "/a-propos/"
          },
          {
            "type": "link",
            "text": "Formation Meta Ads",
            "href": "/formations/meta-ads/"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Qui est le meilleur consultant Meta Ads en Tunisie ?",
        "a": "Aucun classement officiel ne le dit. Comparez sur quatre points vérifiables : des avis publics, un compte à votre nom, une rémunération claire et un résultat daté."
      },
      {
        "q": "Êtes-vous une agence, un freelance ou un media buyer ?",
        "a": "Je suis consultant indépendant. L'achat média sur Meta fait partie de mon travail : je règle moi-même les campagnes, le ciblage et les budgets. Vous traitez avec moi, sans commercial ni chef de projet."
      },
      {
        "q": "Où lire des avis sur votre travail ?",
        "a": "Sur ma fiche Google, qui compte deux avis, et sur la page Avis de ce site, qui les reproduit avec leur source."
      },
      {
        "q": "Quelle est la différence entre Facebook Ads et Meta Ads ?",
        "a": "Facebook Ads et Meta Ads désignent le même outil publicitaire. Meta est le nom du groupe qui possède Facebook et Instagram, et une même campagne peut s'afficher sur les deux. Un consultant Facebook Ads et un consultant Meta Ads font donc le même métier."
      },
      {
        "q": "Combien coûte un consultant Meta Ads en Tunisie ?",
        "a": "Le diagnostic de 30 minutes est gratuit. Ma gestion mensuelle coûte 400 à 1 500 DT par mois, hors taxes, au forfait fixe. Le budget des annonces payé à Meta s'ajoute."
      },
      {
        "q": "Faut-il un budget publicitaire minimum ?",
        "a": "Non, je n'impose aucun budget publicitaire minimum. Nous fixons ensemble le budget qui a du sens pour votre offre et votre équipe."
      },
      {
        "q": "Le compte publicitaire est-il à mon nom ?",
        "a": "Oui, le compte publicitaire reste à votre nom. Vous m'ajoutez comme utilisateur et vous pouvez retirer mes accès à tout moment."
      },
      {
        "q": "Quelle différence entre sponsoring et publicité Facebook ?",
        "a": "Le sponsoring est le mot courant en Tunisie pour la publicité Facebook. Il désigne souvent le bouton « Booster la publication », alors qu'une campagne complète se règle dans le Gestionnaire de publicités."
      },
      {
        "q": "Pouvez-vous envoyer mes leads sur WhatsApp ?",
        "a": "Oui, une campagne Meta peut ouvrir une conversation WhatsApp. Votre équipe doit pouvoir y répondre dans la journée."
      },
      {
        "q": "Combien de temps dure l'engagement ?",
        "a": "La gestion mensuelle demande un engagement minimum de 3 mois. La mise en place du suivi est ponctuelle."
      },
      {
        "q": "Travaillez-vous pour des entreprises hors de Tunisie ?",
        "a": "Oui, je travaille aussi pour des entreprises en France et au Québec. Elles sont facturées sans taxe."
      },
      {
        "q": "Promettez-vous un nombre de leads ou un coût par lead ?",
        "a": "Non, je ne promets aucun résultat chiffré. Cette page décrit ce que je fais, pas ce que vous obtiendrez."
      }
    ],
    "cta": {
      "title": "Parlons de vos campagnes Meta",
      "text": "Un diagnostic de 30 minutes pour voir si Meta Ads est le bon canal pour vous, et par où commencer.",
      "label": "Réserver un diagnostic"
    }
  },
  // ───────── S50 · Suivi des conversions (seo-contentX, 31/12/2026 ; remplace le brouillon du 14/10/2026) ─────────
  S50: {
    "meta": "Suivi des conversions en Tunisie : GA4, Google Tag Manager, Google Ads, Meta et CRM réglés pour compter vos vraies demandes. De 500 à 1 200 DT, devis écrit.",
    "answer": "Je suis Majed Ayari, consultant en marketing digital à Hammamet. Je mets en place le suivi des conversions : je règle GA4, Google Ads et Meta Ads pour compter vos formulaires, appels et achats, puis je compare leurs chiffres à vos demandes reçues. La mise en place coûte 500 à 1 200 DT hors taxes.",
    "sections": [
      {
        "id": "que-comprend-la-mise-en-place-du-suivi",
        "h2": "Que comprend la mise en place du suivi ?",
        "blocks": [
          {
            "type": "p",
            "text": "La mise en place va de l'audit de votre suivi actuel jusqu'au lien avec votre CRM, le logiciel où vous suivez vos clients. Le devis retient les éléments utiles à votre site."
          },
          {
            "type": "table",
            "head": [
              "Élément",
              "Ce que je fais"
            ],
            "rows": [
              [
                "Audit du suivi",
                "Je relève ce que chaque outil compte aujourd'hui, les doublons et les actions oubliées"
              ],
              [
                "Google Tag Manager",
                "J'installe ou je nettoie le conteneur, l'outil qui déclenche les balises de mesure sur votre site"
              ],
              [
                "GA4",
                "Je règle les événements clés, c'est-à-dire les actions importantes à compter"
              ],
              [
                "Google Ads",
                "Je pose les balises de conversion et je choisis celles qui servent à régler les enchères"
              ],
              [
                "Meta Ads",
                "Pour vos publicités sur Facebook et Instagram, je règle le pixel, la balise de Meta, et l'API Conversions, qui envoie les mêmes actions à Meta depuis un serveur"
              ],
              [
                "Consentement",
                "Je relie les balises Google au choix fait dans votre bandeau de cookies, avec Consent Mode"
              ],
              [
                "CRM",
                "Je renvoie à Google Ads ce que deviennent vos demandes, si votre CRM le permet"
              ],
              [
                "Suivi côté serveur",
                "J'installe un conteneur Google Tag Manager sur un serveur, si votre cas le justifie"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Les appels et WhatsApp en font partie : j'ai déjà mis en place leur suivi chez des clients. Un clic sur un numéro ou sur un bouton WhatsApp reste un clic. Je le compte à part, pour ne pas le confondre avec une demande reçue."
          }
        ]
      },
      {
        "id": "combien-coute-le-suivi-des-conversions",
        "h2": "Combien coûte le suivi des conversions ?",
        "blocks": [
          {
            "type": "p",
            "text": "Le prix va de 500 à 1 200 DT hors taxes, payé une fois. Il dépend du nombre d'actions à suivre, du nombre d'outils à relier et de la présence d'un serveur."
          },
          {
            "type": "table",
            "head": [
              "Poste",
              "Prix hors taxes",
              "À qui le payer"
            ],
            "rows": [
              [
                "Mise en place du suivi",
                "500 à 1 200 DT, une fois",
                "À moi, sur devis écrit"
              ],
              [
                "Hébergement du suivi côté serveur, si vous en avez besoin",
                "30 à 50 dollars américains par serveur et par mois, selon l'estimation de Google pour son propre cloud",
                "À votre hébergeur"
              ]
            ]
          },
          {
            "type": "p",
            "text": "En Tunisie, la TVA de 19 % s'ajoute. Une entreprise en France ou au Québec est facturée sans taxe. Les formules mensuelles Demandes et Pilotage complet comprennent déjà le suivi des conversions, y compris côté serveur. L'hébergement du serveur reste à payer à l'hébergeur."
          },
          {
            "type": "link",
            "text": "Tous les tarifs",
            "href": "/tarifs/"
          }
        ]
      },
      {
        "id": "comment-savoir-si-votre-suivi-est-faux",
        "h2": "Comment savoir si votre suivi est faux ?",
        "blocks": [
          {
            "type": "p",
            "text": "Votre suivi est probablement faux si l'écart entre vos conversions et vos demandes reçues ne s'explique pas, ou s'il change d'un coup. Pour le savoir, comptez vos demandes sur un mois, puis comparez avec Google Ads et GA4."
          },
          {
            "type": "p",
            "text": "J'ai fait cette comparaison sur le compte d'une entreprise de services, client anonymisé. En octobre 2026, son CRM a reçu 303 formulaires. GA4 en affichait 208, soit 95 de moins. Pour les seules annonces Google, le CRM en comptait 183 et Google Ads 199. Le mois suivant, il en manquait encore 81 sur 223 dans GA4 : l'écart reste du même ordre. Un écart stable et expliqué se surveille. Un écart qui change d'un coup se corrige."
          },
          {
            "type": "link",
            "text": "Conversions GA4 et Google Ads : le détail de cette comparaison",
            "href": "/ressources/mesure/conversions-ga4-google-ads/"
          },
          {
            "type": "p",
            "text": "Trois signes doivent vous alerter :"
          },
          {
            "type": "list",
            "items": [
              "Google Ads affiche beaucoup plus de conversions que vous ne recevez de demandes.",
              "Le même formulaire est compté par deux actions principales, celles qui servent à régler les enchères.",
              "Un clic sur un bouton ou une visite de page est compté comme une demande."
            ]
          },
          {
            "type": "p",
            "text": "Le troisième cas coûte de l'argent. Les enchères automatiques cherchent ce que vous leur donnez à compter. Si un clic sur un bouton est réglé en action principale, elles cherchent des clics, pas des clients."
          },
          {
            "type": "link",
            "text": "Autre exemple, avec des visites en magasin estimées : 301 conversions affichées, 34 formulaires",
            "href": "/etudes-de-cas/conversions-faussees-google-ads/"
          }
        ]
      },
      {
        "id": "avez-vous-besoin-du-suivi-cote-serveur",
        "h2": "Avez-vous besoin du suivi côté serveur ?",
        "blocks": [
          {
            "type": "p",
            "text": "Le suivi côté serveur n'est pas toujours utile, et il ajoute un coût mensuel. Aussi appelé tracking server side, il place un serveur entre votre site et les outils publicitaires. Le navigateur du visiteur envoie ses données à ce serveur, qui les transmet ensuite à GA4, Google Ads ou Meta."
          },
          {
            "type": "figure",
            "src": "/preuves/suivi-conversions-classique-cote-serveur.svg",
            "alt": "Schéma : avec le suivi classique, le navigateur envoie les données à GA4, Google Ads et Meta ; avec le suivi côté serveur, il les envoie à votre serveur, qui les transmet",
            "width": 960,
            "height": 470,
            "caption": "Schéma de principe des deux suivis. Le choix de consentement du visiteur s'applique dans les deux cas."
          },
          {
            "type": "table",
            "head": [
              "Votre situation",
              "Mon conseil"
            ],
            "rows": [
              [
                "Vos conversions sont mal définies ou comptées deux fois",
                "Corrigez d'abord les réglages : un serveur transmettrait les mêmes erreurs"
              ],
              [
                "Vous recevez peu de demandes et votre suivi est juste",
                "Gardez le suivi classique"
              ],
              [
                "Il vous manque des ventes ou des formulaires dans Meta et Google Ads, réglages vérifiés",
                "Le suivi côté serveur mérite un essai, à mesurer sur un mois"
              ],
              [
                "Vous voulez choisir les données transmises à chaque outil",
                "Le suivi côté serveur convient à ce besoin"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Regardez aussi le coût dans la durée. Pour un test à faible trafic, un seul serveur est gratuit dans la plupart des cas, selon Google. En service réel, Google recommande au moins trois serveurs pour éviter une perte de données en cas de panne. À ce tarif, trois serveurs coûtent de 90 à 150 dollars américains par mois. Sur un petit budget publicitaire, je préfère mettre cette somme dans les annonces."
          },
          {
            "type": "link",
            "text": "Google : présentation et coût du suivi côté serveur (en anglais)",
            "href": "https://developers.google.com/tag-platform/tag-manager/server-side/overview"
          },
          {
            "type": "p",
            "text": "J'ai déjà mis en place l'envoi de conversions depuis un serveur pour un client. Je ne promets pas pour autant un pourcentage de données récupérées. Je compare vos chiffres avant et après, et vous décidez si le serveur vaut son prix."
          }
        ]
      },
      {
        "id": "pixel-meta-et-api-conversions-comment-ev",
        "h2": "Pixel Meta et API Conversions : comment éviter les doublons ?",
        "blocks": [
          {
            "type": "p",
            "text": "Le pixel et l'API Conversions doivent envoyer le même nom d'événement et le même identifiant pour une même action. Meta reconnaît alors qu'il s'agit d'un seul achat et ne le compte qu'une fois, si les deux envois arrivent à moins de 48 heures d'écart."
          },
          {
            "type": "p",
            "text": "Le pixel envoie l'action depuis le navigateur, l'API depuis un serveur. Sans identifiant commun, un achat peut apparaître deux fois et vos résultats paraissent meilleurs qu'ils ne le sont. Je vérifie ce point dans l'outil de test de Meta avant la remise."
          },
          {
            "type": "link",
            "text": "Aide Meta : la déduplication du pixel et de l'API Conversions (en anglais)",
            "href": "https://www.facebook.com/business/help/823677331451951"
          }
        ]
      },
      {
        "id": "que-devient-le-suivi-quand-un-visiteur-r",
        "h2": "Que devient le suivi quand un visiteur refuse les cookies ?",
        "blocks": [
          {
            "type": "p",
            "text": "Consent Mode transmet le refus aux balises Google, qui adaptent alors ce qu'elles envoient. Il existe deux versions, et le choix vous revient :"
          },
          {
            "type": "list",
            "items": [
              "La version de base bloque les balises Google jusqu'à l'accord du visiteur. En cas de refus, aucune donnée ne part vers Google.",
              "La version avancée charge les balises dès l'ouverture de la page. Tant que le visiteur n'a pas accepté, elles envoient des signaux sans cookie. Google peut s'en servir pour estimer des conversions, si le volume de données suffit."
            ]
          },
          {
            "type": "p",
            "text": "Consent Mode ne remplace pas le bandeau de cookies, qui recueille le choix. Il ne règle pas non plus le pixel Meta : le refus doit aussi bloquer le pixel et l'API Conversions, par un réglage séparé que je teste avec le reste. Pour savoir quelle version convient à vos obligations, en Tunisie, en France ou au Canada, demandez à votre juriste."
          }
        ]
      },
      {
        "id": "pourquoi-relier-le-suivi-a-votre-crm",
        "h2": "Pourquoi relier le suivi à votre CRM ?",
        "blocks": [
          {
            "type": "p",
            "text": "Le CRM indique quelles demandes sont devenues des rendez-vous ou des clients. GA4 et Google Ads ne voient que le formulaire. En renvoyant la suite à Google Ads, vous comparez vos campagnes sur les clients, et pas seulement sur le nombre de formulaires."
          },
          {
            "type": "p",
            "text": "Sans CRM, un tableau suffit pour commencer : la date, la source et la suite donnée à chaque demande. Si vous voulez aussi trier les demandes automatiquement, c'est un autre service."
          },
          {
            "type": "link",
            "text": "Automatisation : vos leads publicitaires triés et envoyés dans votre CRM",
            "href": "/services/automatisation-ia/"
          }
        ]
      },
      {
        "id": "comment-se-deroule-la-mise-en-place",
        "h2": "Comment se déroule la mise en place ?",
        "blocks": [
          {
            "type": "p",
            "text": "Nous partons de vos demandes réelles, puis je règle les outils. Vous recevez un devis écrit avant tout engagement. La mise en place prend 3 jours ouvrés, une fois les accès reçus."
          },
          {
            "type": "list",
            "items": [
              "Relevé : je note ce que GA4, Google Ads et Meta comptent aujourd'hui.",
              "Choix : nous décidons ensemble quelles actions méritent d'être comptées.",
              "Réglage : j'installe les balises et les événements.",
              "Test : j'envoie des demandes d'essai, en acceptant puis en refusant les cookies.",
              "Contrôle : je compare les chiffres aux demandes que vous avez reçues."
            ]
          },
          {
            "type": "p",
            "text": "Il me faut un accès à votre site, à Google Tag Manager, à GA4 et à vos comptes publicitaires. Pour les outils Google, vous ajoutez mon compte Google comme utilisateur. Pour Meta et votre site, vous me créez un accès séparé. Vos comptes restent à votre nom, et vous pouvez retirer mes accès à tout moment."
          },
          {
            "type": "link",
            "text": "Ma méthode de travail",
            "href": "/methode/"
          }
        ]
      },
      {
        "id": "pourquoi-me-confier-votre-suivi",
        "h2": "Pourquoi me confier votre suivi ?",
        "blocks": [
          {
            "type": "p",
            "text": "Je gère aussi des campagnes Google Ads et Meta Ads. Je règle donc le suivi en pensant à son usage : quelle conversion doit guider les enchères, et laquelle doit seulement rester visible."
          },
          {
            "type": "p",
            "text": "Je travaille seul, à distance, pour des entreprises en Tunisie, en France et au Canada. Si votre site demande un développement sur mesure, par exemple un paiement codé pour vous, un développeur devra intervenir. Je vous le dis avant le devis."
          },
          {
            "type": "link",
            "text": "Consultant Google Ads en Tunisie : le service",
            "href": "/services/google-ads/"
          },
          {
            "type": "link",
            "text": "Consultant Meta Ads en Tunisie : le service",
            "href": "/services/meta-ads/"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Quelle différence entre GA4 et Google Tag Manager ?",
        "a": "GA4 est l'outil de mesure d'audience de Google : il enregistre les visites et les actions, puis les affiche dans des rapports. Google Tag Manager déclenche les balises qui envoient ces actions."
      },
      {
        "q": "Le suivi des conversions est-il compris dans la gestion Google Ads ?",
        "a": "Le suivi des conversions est compris dans deux formules mensuelles : Demandes, qui réunit Google Ads et Meta Ads, et Pilotage complet. Avec une prestation à l'unité, il figure sur une ligne séparée du devis."
      },
      {
        "q": "Peut-on suivre les demandes WhatsApp ?",
        "a": "Oui, pour le clic sur le bouton WhatsApp de votre site. Le clic ne dit pas si la personne a envoyé un message. Pour le savoir, il faut rapprocher ces clics des conversations reçues."
      },
      {
        "q": "Faut-il refaire mon site pour installer le suivi ?",
        "a": "Non, dans la plupart des cas. Google Tag Manager demande un code à placer une fois sur le site. Les réglages se font ensuite dans l'outil."
      },
      {
        "q": "Combien de temps prend la mise en place ?",
        "a": "La mise en place prend 3 jours ouvrés, une fois que j'ai les accès à votre site et à vos outils."
      }
    ],
    "cta": {
      "title": "Vos chiffres correspondent-ils à vos demandes ?",
      "text": "Le diagnostic de 30 minutes est gratuit. Nous comparons une de vos conversions aux demandes que vous avez reçues, et je vous envoie un compte rendu écrit sous 48 heures.",
      "label": "Réserver un diagnostic"
    }
  },
  // ───────── S60 · Consultant en automatisation IA en Tunisie (seo-contentX, entités + HCU, 24/12/2026 ; remplace l.ancienne page automatisation n8n) ─────────
  S60: {
    "meta": "Consultant en automatisation IA en Tunisie : vos leads Google Ads et Meta Ads arrivent triés dans votre CRM. De 300 à 1 500 DT par workflow, devis écrit.",
    "answer": "Je suis Majed Ayari, consultant en automatisation IA en Tunisie. Je relie vos publicités Google Ads et Meta Ads à votre CRM, le logiciel où vous suivez vos clients. Vos leads, c'est-à-dire vos demandes de contact, y arrivent triés selon vos critères, sans ressaisie. Un workflow coûte 300 à 1 500 DT hors taxes.",
    "sections": [
      {
        "id": "exemple-un-agent-ia-qualifie-les-leads-g",
        "h2": "Exemple : un agent IA qualifie les leads Google Ads et les envoie dans HubSpot",
        "blocks": [
          {
            "type": "p",
            "text": "Une entreprise de réparation de fondations reçoit des demandes par ses annonces Google Ads. J'ai construit le workflow qui les traite, c'est-à-dire l'enchaînement automatique entre ses outils. Il tourne sur n8n, un outil qui relie des logiciels entre eux."
          },
          {
            "type": "p",
            "text": "Un agent IA lit chaque demande et la qualifie. Le lead arrive ensuite dans HubSpot, le CRM de l'entreprise. Le workflow renvoie aussi la qualification à Google Ads."
          },
          {
            "type": "figure",
            "src": "/preuves/automatisation-ia-leads-google-ads-hubspot.svg",
            "alt": "Schéma : une demande Google Ads passe par un agent IA, arrive qualifiée dans le CRM HubSpot, puis la qualification repart vers Google Ads",
            "width": 960,
            "height": 440,
            "caption": "Schéma de principe du workflow. Client anonymisé. Je ne publie pas de chiffre de résultat sur ce projet."
          }
        ]
      },
      {
        "id": "pourquoi-renvoyer-la-qualification-a-goo",
        "h2": "Pourquoi renvoyer la qualification à Google Ads ?",
        "blocks": [
          {
            "type": "p",
            "text": "Ce renvoi permet au compte de distinguer les demandes utiles des autres. Sans lui, Google Ads voit un formulaire envoyé, bon ou mauvais. Avec lui, vous pouvez comparer vos campagnes sur les leads qualifiés, et pas seulement sur le nombre de formulaires."
          },
          {
            "type": "p",
            "text": "Google a changé la façon d'envoyer ces données. Depuis le 15 juin 2026, un nouveau lien automatique doit passer par l'API Data Manager. Certains liens plus anciens fonctionnent encore par l'API Google Ads, le temps de migrer. Si le vôtre date d'avant, faites-le vérifier."
          },
          {
            "type": "link",
            "text": "Google : changement de l'import des conversions hors connexion (en anglais)",
            "href": "https://developers.google.com/ads/blog/posts/2026/05/changes-to-offline-click-conversion"
          }
        ]
      },
      {
        "id": "que-puis-je-automatiser-autour-de-vos-pu",
        "h2": "Que puis-je automatiser autour de vos publicités ?",
        "blocks": [
          {
            "type": "p",
            "text": "Je propose deux automatisations : l'envoi des leads dans votre CRM et le reporting publicitaire. Chacune est un workflow séparé, avec son devis."
          },
          {
            "type": "table",
            "head": [
              "Offre",
              "Ce qu'elle comprend",
              "Prix hors taxes"
            ],
            "rows": [
              [
                "Leads publicitaires vers votre CRM",
                "Formulaire relié au CRM, tri par règle fixe ou par IA, alerte au commercial, alerte en cas de panne, documentation",
                "300 à 1 500 DT"
              ],
              [
                "Reporting publicitaire automatique",
                "Chiffres Google Ads et Meta Ads réunis chaque semaine dans un tableau, alerte en cas de panne, documentation",
                "300 à 1 500 DT"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Le prix dépend du nombre d'outils reliés, du volume de données et des cas particuliers. Les abonnements aux outils (n8n, modèle d'IA, serveur) sont à votre charge. En Tunisie, la TVA de 19 % s'ajoute. Le renvoi de la qualification décrit plus haut concerne Google Ads."
          },
          {
            "type": "p",
            "text": "Deux options s'ajoutent à la première offre et se chiffrent au devis :"
          },
          {
            "type": "list",
            "items": [
              "Relance : un e-mail part quand une demande reste sans réponse, après le délai que vous fixez.",
              "WhatsApp : un chatbot répond aux questions courantes et transmet la demande à votre équipe."
            ]
          },
          {
            "type": "link",
            "text": "Tous les tarifs",
            "href": "/tarifs/"
          }
        ]
      },
      {
        "id": "a-qui-s-adresse-ce-service",
        "h2": "À qui s'adresse ce service ?",
        "blocks": [
          {
            "type": "p",
            "text": "Ce service s'adresse aux PME qui font déjà de la publicité et reçoivent des demandes par formulaire, ou par WhatsApp avec l'option. Un workflow vous serait utile si vous vous reconnaissez ici :"
          },
          {
            "type": "list",
            "items": [
              "Quelqu'un recopie chaque demande dans un tableau ou dans le CRM.",
              "Vos commerciaux rappellent des demandes hors sujet avant les bonnes.",
              "Vous ne savez pas quelle campagne amène les demandes qui deviennent des clients."
            ]
          },
          {
            "type": "p",
            "text": "Si vous recevez deux demandes par semaine, gardez votre méthode actuelle. Pour le vérifier, multipliez le nombre de demandes par an par le temps passé sur chacune. Par exemple, dix demandes par jour ouvré à trois minutes chacune prennent 110 heures par an, sur 220 jours. Comparez le coût de ces heures au prix du workflow et des abonnements."
          }
        ]
      },
      {
        "id": "quand-faut-il-un-agent-ia-pour-trier-les",
        "h2": "Quand faut-il un agent IA pour trier les leads ?",
        "blocks": [
          {
            "type": "p",
            "text": "Un agent IA sert quand il faut lire un message écrit librement. Une règle fixe suffit quand la réponse tient dans un champ du formulaire, comme la ville ou le budget. Elle est plus simple à contrôler."
          },
          {
            "type": "p",
            "text": "Voici un exemple fictif, pour un installateur de climatisation :"
          },
          {
            "type": "table",
            "head": [
              "Demande reçue",
              "Règle fixe ou IA",
              "Décision"
            ],
            "rows": [
              [
                "Ville hors de la zone desservie",
                "Règle fixe",
                "Écarter, avec une réponse polie"
              ],
              [
                "« Je veux équiper trois bureaux avant l'été »",
                "IA",
                "Prévenir le commercial"
              ],
              [
                "« Vous recrutez des techniciens ? »",
                "IA",
                "Envoyer aux ressources humaines"
              ],
              [
                "« Bonjour, prix ? »",
                "IA",
                "Demander des précisions"
              ]
            ]
          },
          {
            "type": "p",
            "text": "J'écris ces critères avec vous avant de construire. Si votre équipe ne s'accorde pas sur ce qu'est un bon lead, l'IA ne tranchera pas à sa place."
          }
        ]
      },
      {
        "id": "qu-est-ce-qui-peut-mal-se-passer",
        "h2": "Qu'est-ce qui peut mal se passer ?",
        "blocks": [
          {
            "type": "p",
            "text": "Une erreur de tri, une panne et un envoi de données inutiles sont à prévoir avant la mise en service."
          },
          {
            "type": "table",
            "head": [
              "Incident",
              "Conséquence",
              "Ce que je prévois"
            ],
            "rows": [
              [
                "L'IA classe mal une demande",
                "Un bon lead est écarté",
                "Je recommande qu'une personne de votre équipe relise les cas incertains et un échantillon des autres"
              ],
              [
                "Un outil change ou un accès expire",
                "Les demandes n'arrivent plus",
                "Une alerte prévient votre équipe"
              ],
              [
                "Trop de données circulent",
                "Un nom ou un téléphone part chez un fournisseur sans raison",
                "On choisit au cadrage ce qui est transmis au modèle d'IA"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Les données de départ comptent autant. Un workflow qui reçoit de mauvaises données les envoie plus vite. Je vérifie donc d'abord le formulaire et le suivi des conversions."
          },
          {
            "type": "p",
            "text": "Avec n8n installé sur votre serveur, le workflow et son historique restent chez vous. Ce qui part vers le modèle d'IA ou le CRM va chez ces fournisseurs. Je ne donne pas d'avis juridique sur la protection des données : voyez ce point avec votre juriste."
          },
          {
            "type": "link",
            "text": "Suivi des conversions : le service",
            "href": "/services/mesure-conversions/"
          }
        ]
      },
      {
        "id": "n8n-zapier-ou-make-lequel-choisir",
        "h2": "n8n, Zapier ou Make : lequel choisir ?",
        "blocks": [
          {
            "type": "p",
            "text": "Je choisis l'outil après avoir vu votre besoin. Zapier ou Make suffisent pour relier un formulaire à un tableau, sans serveur à surveiller. n8n convient quand le workflow doit rester sur votre serveur, ou quand la logique se complique. Si vos automatisations Zapier marchent et que personne ne peut surveiller un serveur, gardez-les."
          },
          {
            "type": "link",
            "text": "Automatiser son reporting Google Ads avec n8n",
            "href": "/ressources/automatisation/n8n-reporting-google-ads/"
          }
        ]
      },
      {
        "id": "comment-se-deroule-le-projet",
        "h2": "Comment se déroule le projet ?",
        "blocks": [
          {
            "type": "p",
            "text": "Le projet part d'une demande réelle, que nous suivons ensemble de l'annonce au premier appel. Vous recevez un devis écrit avant tout engagement."
          },
          {
            "type": "list",
            "items": [
              "Cadrage : nous repérons les outils traversés, les ressaisies et les critères de tri.",
              "Mesure : je vérifie que les données de départ sont justes.",
              "Construction : je construis le workflow et je prévois les cas d'erreur.",
              "Remise : vous recevez les accès, la documentation et une alerte en cas d'échec."
            ]
          },
          {
            "type": "p",
            "text": "Un suivi après la livraison est proposé. Ses conditions figurent au devis."
          },
          {
            "type": "link",
            "text": "Ma méthode de travail",
            "href": "/methode/"
          }
        ]
      },
      {
        "id": "pourquoi-me-confier-vos-leads-publicitai",
        "h2": "Pourquoi me confier vos leads publicitaires ?",
        "blocks": [
          {
            "type": "p",
            "text": "Je gère des comptes Google Ads et Meta Ads depuis 2022, et je construis des automatisations depuis 2025. Je peux donc suivre une demande depuis la campagne qui l'a amenée jusqu'à sa fiche dans le CRM."
          },
          {
            "type": "p",
            "text": "Je travaille seul. Pendant une absence, personne ne me remplace. Je ne prends pas les projets d'ERP complet, d'application métier ou qui demandent plusieurs développeurs : une agence de développement leur convient mieux."
          },
          {
            "type": "link",
            "text": "Consultant Google Ads en Tunisie : le service",
            "href": "/services/google-ads/"
          },
          {
            "type": "link",
            "text": "Consultant Meta Ads en Tunisie : le service",
            "href": "/services/meta-ads/"
          },
          {
            "type": "link",
            "text": "Parcours de Majed Ayari",
            "href": "/a-propos/"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Combien coûte une automatisation IA en Tunisie ?",
        "a": "Un workflow coûte de 300 à 1 500 DT hors taxes, de la conception à la remise, avec ou sans agent IA. Le prix dépend du nombre d'outils à relier et des cas particuliers."
      },
      {
        "q": "Quelle différence entre un workflow et un agent IA ?",
        "a": "Un workflow suit des étapes fixes, écrites à l'avance. Un agent IA contient un modèle d'IA qui décide de la suite d'après ce qu'il lit, par exemple transmettre ou écarter une demande."
      },
      {
        "q": "Pouvez-vous relier un autre CRM que HubSpot ?",
        "a": "Oui, si votre CRM propose une API, c'est-à-dire un accès prévu pour les autres logiciels. Je le vérifie au cadrage, avant de chiffrer."
      },
      {
        "q": "Combien de temps faut-il pour mettre en place un workflow ?",
        "a": "Je donne le délai après avoir compris le besoin. Il dépend surtout des accès aux outils et du nombre de cas à prévoir."
      },
      {
        "q": "Travaillez-vous avec des entreprises hors de Tunisie ?",
        "a": "Oui, je travaille à distance depuis Hammamet. En France, la facture est sans taxe."
      }
    ],
    "cta": {
      "title": "Où se perdent vos demandes aujourd'hui ?",
      "text": "Montrez-moi le chemin d'une demande, de l'annonce au premier appel. Je vous dis si un workflow vous serait utile, puis je vous envoie un devis écrit. Réponse sous 48 heures.",
      "label": "Réserver un diagnostic"
    }
  },
  // ───────────────────────── F02 · Formation SEO ─────────────────────────
  F02: {
    answer:
      "Formation SEO animée par Majed Ayari : apprendre à auditer un site, structurer ses pages, rédiger pour les entités attendues par Google et suivre les résultats dans Search Console. Format : 10 heures en ligne, en groupe de 3 personnes maximum. Prix : 800 DT.",
    sections: [
      {
        id: "pour-qui",
        h2: "À qui s'adresse cette formation",
        blocks: [
          {
            type: "list",
            items: [
              "Responsables marketing et chargés de communication qui gèrent un site.",
              "Freelances et consultants qui veulent structurer leur méthode.",
              "Dirigeants de PME qui veulent comprendre ce que leur prestataire leur vend.",
            ],
          },
          { type: "p", text: "Aucun prérequis technique. Il faut un site à analyser (le vôtre ou un site d'exercice) et un ordinateur portable." },
        ],
      },
      {
        id: "objectifs",
        h2: "Ce que vous saurez faire à la fin",
        blocks: [
          {
            type: "list",
            items: [
              "Auditer un site avec Screaming Frog et la Search Console.",
              "Choisir une requête principale par page et éviter que deux pages se concurrencent.",
              "Construire un brief de rédaction à partir des entités attendues par Google.",
              "Planifier le maillage interne et repérer des sources de liens.",
              "Suivre vos positions, vos clics et vos demandes dans un tableau de bord simple.",
              "Préparer vos pages pour qu'elles soient citées par ChatGPT, Gemini et Perplexity.",
            ],
          },
        ],
      },
      {
        id: "programme",
        usp: "U4",
        h2: "Programme",
        blocks: [
          { type: "p", text: "Programme de 10 heures en ligne, en 8 modules." },
          {
            type: "table",
            head: ["Module", "Contenu", "Exercice"],
            rows: [
              ["1. Comprendre Google", "Comment un moteur trouve, classe et affiche une page", "Lire la page de résultats d'une requête de votre secteur"],
              ["2. Audit technique", "Indexation, erreurs, vitesse, redirections", "Crawl d'un site avec Screaming Frog"],
              ["3. Mots-clés et intentions", "Requêtes, volumes, intention de recherche", "Choisir la requête principale de 5 pages"],
              ["4. Contenu et entités", "Entités attendues, structure Hn, brief de rédaction", "Écrire un brief à partir d'un rapport d'entités"],
              ["5. Structure et maillage", "Silos, liens internes, cannibalisation", "Dessiner l'arborescence cible de votre site"],
              ["6. Liens (netlinking)", "Sources, qualité, risques", "Repérer 10 sources de liens"],
              ["7. SEO et IA (GEO)", "Être cité par ChatGPT, Gemini, Perplexity", "Tester 10 questions sur votre marque"],
              ["8. Mesure et suivi", "Search Console, GA4, tableau de bord", "Monter votre tableau de bord"],
            ],
          },
        ],
      },
      {
        id: "format",
        h2: "Format, groupe et lieu",
        blocks: [
          {
            type: "list",
            items: [
              "Durée : 10 heures de formation.",
              "Lieu : en ligne.",
              "Taille du groupe : 3 personnes maximum.",
              "Support remis : supports de formation, modèles de brief et de tableau de bord.",
            ],
          },
          { type: "link", text: "Voir les prochaines dates", href: "/formations/calendrier/" },
        ],
      },
      {
        id: "anime-par",
        usp: "U3",
        h2: "Qui anime",
        blocks: [
          { type: "p", text: "Majed Ayari, consultant SEO et Google Ads. Intervenant au SEO CAMP Day de Lille (2019), co-auteur d'un livre blanc sur le netlinking. Je fais du SEO pour des clients chaque semaine : la formation repose sur des comptes réels." },
          { type: "link", text: "Mon parcours et mes références", href: "/a-propos/" },
        ],
      },
      {
        id: "preuve",
        usp: "U2",
        h2: "Ce que la méthode a donné sur un site réel",
        blocks: [
          { type: "p", text: "Sur habilitations-electrique.fr (CNFSE), les clics Google sont passés de 2 417 à 3 941 par mois en un an, et la position moyenne de 14,0 à 8,1. C'est la méthode enseignée ici : structure, entités, suivi." },
          { type: "link", text: "Lire l'étude de cas", href: "/etudes-de-cas/seo-habilitation-electrique/" },
        ],
      },
      {
        id: "tarif",
        usp: "U7",
        h2: "Tarif et financement",
        blocks: [
          {
            type: "table",
            head: ["Formule", "Prix"],
            rows: [
              ["Inscription individuelle (10 heures)", "800 DT"],
              ["Équipe (intra-entreprise)", "Sur devis"],
            ],
          },
          { type: "link", text: "Formation sur vos propres comptes (intra-entreprise)", href: "/formations/intra-entreprise/" },
        ],
      },
    ],
    faq: [
      { q: "Quel est le prix de la formation SEO ?", a: "800 DT pour l'inscription individuelle (10 heures). Le tarif équipe se fait sur devis." },
      { q: "La formation est-elle en présentiel ou en ligne ?", a: "La formation se donne en ligne, en groupe de 3 personnes maximum." },
      { q: "Faut-il des connaissances techniques ?", a: "Non. Il faut savoir utiliser un navigateur et un tableur. Les outils sont expliqués pas à pas." },
      { q: "Parlez-vous aussi de l'intelligence artificielle ?", a: "Oui. Un module est consacré à la visibilité dans ChatGPT, Gemini et Perplexity, et à l'usage de l'IA dans la production de contenu." },
      { q: "Reçoit-on une attestation ?", a: "Oui, une attestation de formation vous est remise." },
      { q: "Peut-on suivre la formation avec son propre site ?", a: "Oui, c'est même conseillé. Les exercices portent sur votre site ou sur un site d'exercice si vous n'en avez pas encore." },
      { q: "Proposez-vous un suivi après la formation ?", a: "Oui, un suivi est prévu après la formation." },
    ],
    cta: {
      title: "Réserver votre place",
      text: "Dites-moi qui vous êtes et ce que vous voulez apprendre. Je vous réponds avec les prochaines dates.",
      label: "Demander les dates",
    },
  },
  // ───────────── L01 · Mentions légales (modèle Tunisie, rédigé le 30/12/2026) ─────────────
  // Sources : loi n° 2000-83 du 9 août 2000 (art. 25), loi organique n° 2004-63 du 27 juillet 2004 (art. 32, 40, 42, 52, 75), loi n° 94-36 du 24 février 1994
  // modifiée par la loi n° 2009-33 du 23 juin 2009, loi n° 2018-52 du 29 octobre 2018 (art. 14, RNE), o2switch.fr (pied de page et CGV, lus le 30/12/2026),
  // lib/data.ts (adresse, téléphone), lib/currency.ts, public/geo.php, components/QuoteForm.tsx, components/CurrencySwitch.tsx, app/layout.tsx (Google Tag Manager).
  // TVA de 19 % : taux déjà affiché sur le site (H04), à revoir si la forme juridique de Majed n'y est pas soumise.
  // Numéro de rue (29) fourni par Majed le 30/12/2026 : même valeur dans ce tableau, dans la FAQ et dans OFFICES (lib/data.ts).
  // Date de mise à jour dans « answer » : la remettre au jour de la publication.
  // Cookies : relevés dans un navigateur vierge le 30/12/2026 (avant choix, refus, accord, accord retiré). À refaire si une balise change.
  L01: {
    meta: "Mentions légales de majed-ayari.com : éditeur, adresse à Hammamet, matricule fiscal, hébergeur, propriété des contenus et droit tunisien applicable.",
    answer:
      "Le site majed-ayari.com est édité par Majed Ayari, depuis Hammamet, en Tunisie. Cette page dit qui répond du site, qui l'héberge et quelles règles s'appliquent à son contenu. Elle suit le droit tunisien. Dernière mise à jour : 30 décembre 2026.",
    sections: [
      {
        id: "editeur",
        h2: "Qui édite ce site",
        blocks: [
          { type: "p", text: "Majed Ayari édite ce site et dirige sa publication. Il exerce une activité de conseil en référencement naturel (SEO), en visibilité dans les IA (GEO), en publicité Google Ads et Meta Ads, en suivi des conversions, en automatisation et en formation." },
          {
            type: "table",
            head: ["Mention", "Valeur"],
            rows: [
              ["Éditeur et directeur de la publication", "Majed Ayari"],
              ["Forme juridique", "Personne physique"],
              ["Identifiant unique (matricule fiscal)", "2336984/X/A/P/000"],
              ["Adresse", "29, avenue de la République, 8050 Hammamet, gouvernorat de Nabeul, Tunisie"],
              ["Téléphone", "+216 50 908 530"],
              ["Courriel", "majedayari@gmail.com"],
            ],
          },
          { type: "p", text: "Majed Ayari est inscrit au Registre national des entreprises sous le numéro 2336984X. Ce numéro se vérifie sur registre-entreprises.tn." },
        ],
      },
      {
        id: "hebergeur",
        h2: "Qui héberge ce site",
        blocks: [
          { type: "p", text: "Le site est hébergé en France par o2switch." },
          {
            type: "table",
            head: ["Mention", "Valeur"],
            rows: [
              ["Hébergeur", "o2switch, SAS au capital de 100 000 €"],
              ["Adresse", "Chemin des Pardiaux, 63000 Clermont-Ferrand, France"],
              ["Immatriculation", "SIRET 510 909 807 00032, RCS Clermont-Ferrand"],
              ["Téléphone", "+33 4 44 44 60 40"],
              ["Site", "o2switch.fr"],
            ],
          },
        ],
      },
      {
        id: "activite",
        h2: "Ce site ne vend rien en ligne",
        blocks: [
          { type: "p", text: "Aucun contrat ne se conclut sur ce site. Il ne prend ni commande ni paiement en ligne. Il présente des services et des formations, avec leurs prix." },
          {
            type: "list",
            items: [
              "Les prix sont hors taxes.",
              "Le dinar tunisien est la monnaie de référence des prix. Dans l'Union européenne, au Royaume-Uni, en Suisse, en Norvège, au Canada et aux États-Unis, le site les montre en euros ou en dollars canadiens, à taux fixe. Ailleurs, ils restent en dinars.",
              "Une entreprise établie en Tunisie est facturée avec la TVA de 19 %, formations comprises.",
              "Un devis écrit précise le périmètre avant tout engagement.",
              "Le paiement se fait par virement bancaire.",
            ],
          },
          { type: "p", text: "La loi n° 2000-83 du 9 août 2000 (article 25) oblige celui qui vend en ligne à donner son identité, son adresse et son téléphone avant le contrat. Ce site ne vend rien en ligne. Ces trois informations figurent quand même dans le premier tableau de cette page." },
          { type: "link", text: "Voir les tarifs", href: "/tarifs/" },
        ],
      },
      {
        id: "propriete",
        h2: "À qui appartiennent les contenus",
        blocks: [
          { type: "p", text: "Les textes, les graphiques, les études de cas et le code écrit pour ce site appartiennent à Majed Ayari. Les polices, les bibliothèques logicielles, les badges de certification et les avis Google reproduits restent à leurs auteurs. La loi n° 94-36 du 24 février 1994, relative à la propriété littéraire et artistique, modifiée par la loi n° 2009-33 du 23 juin 2009, protège l'ensemble de ces contenus." },
          {
            type: "list",
            items: [
              "Citer un court extrait est permis, avec le nom de l'auteur et un lien vers la page d'origine.",
              "Copier une page entière, ou la republier, demande un accord écrit.",
              "Les marques et les logos cités, par exemple Google, Meta, Semrush ou n8n, appartiennent à leurs propriétaires.",
            ],
          },
        ],
      },
      {
        id: "donnees",
        h2: "Ce que le site fait de vos données",
        blocks: [
          { type: "p", text: "Le site ne crée aucun compte. Quatre traitements existent, décrits ci-dessous. L'hébergeur, lui, conserve des journaux de connexion pour ses obligations légales." },
          {
            type: "table",
            head: ["Traitement", "Ce qui se passe", "Ce qui est conservé"],
            rows: [
              ["Formulaire de contact", "Le formulaire ouvre votre logiciel de messagerie avec un courriel prérempli. Vous l'envoyez vous-même. Sont transmis à Google Tag Manager : la page, la devise affichée, le premier champ rempli, le type de projet, le budget, la présence ou non d'un téléphone et la longueur du message. Ni nom, ni courriel, ni numéro, ni texte.", "Le courriel reçu, dans la boîte de Majed Ayari, pendant 12 mois après le dernier échange."],
              ["Affichage des prix dans votre devise", "Le serveur lit le pays associé à votre adresse IP et renvoie un code de pays à deux lettres.", "Le code du pays, dans votre navigateur, jusqu'à la fermeture de l'onglet. L'adresse IP n'est ni stockée ni journalisée par ce script."],
              ["Appel, courriel direct ou WhatsApp", "Vous contactez Majed Ayari par le moyen de votre choix. WhatsApp est un service de Meta.", "Votre numéro ou votre adresse, et les messages échangés, pendant 12 mois après le dernier échange."],
              ["Mesure d'audience", "Le site charge Google Tag Manager, qui lance Google Analytics 4 (Google) et Microsoft Clarity (Microsoft). Le premier compte les visites. Le second enregistre les clics, le défilement et le parcours dans la page. Un bandeau vous demande votre accord. Google Analytics ne dépose ses cookies, et Clarity ne démarre, que si vous acceptez. Sans accord, Google Analytics reçoit seulement un signal sans cookie.", "Le cookie cookieyes-consent retient votre choix pendant un an. Si vous acceptez, s'ajoutent _ga et _ga_CGH75EF556 (Google Analytics, 400 jours au plus), _clck (Clarity, un an) et _clsk (Clarity, un jour). Microsoft en dépose aussi sur ses propres domaines, clarity.ms et bing.com, pour 13 mois au plus."],
            ],
          },
          { type: "p", text: "Majed Ayari est le responsable de ces traitements. La loi organique n° 2004-63 du 27 juillet 2004 protège les données personnelles en Tunisie. Elle vous permet de consulter vos données, de les faire corriger, de les faire effacer si elles sont inexactes ou traitées sans droit, et de vous opposer à leur traitement pour un motif légitime. Écrivez à majedayari@gmail.com pour exercer ces droits. En cas de refus, vous pouvez saisir l'Instance nationale de protection des données à caractère personnel (INPDP) dans le mois qui suit. Sans réponse au bout d'un mois, vous avez un mois de plus pour la saisir." },
          { type: "p", text: "Une partie de ces données sort de Tunisie : le site est hébergé en France par o2switch, et Google, Microsoft, Meta (pour WhatsApp) et CookieYes (pour votre choix sur les cookies) traitent les leurs à l'étranger. La demande d'autorisation auprès de l'INPDP est en cours." },
          { type: "link", text: "Lire la politique de confidentialité", href: "/confidentialite/" },
        ],
      },
      {
        id: "responsabilite",
        h2: "Ce dont l'éditeur répond",
        blocks: [
          { type: "p", text: "Les informations publiées ici sont vérifiées au moment de leur rédaction. Les règles de Google, de Meta et des IA changent : une page peut donc dater. Elle ne remplace pas un audit de votre propre site ou de votre propre compte." },
          { type: "p", text: "Le site renvoie vers des sites tiers. Majed Ayari ne contrôle pas leur contenu et n'en répond pas." },
          { type: "p", text: "Une erreur sur une page ? Signalez-la par courriel : elle sera corrigée." },
        ],
      },
      {
        id: "droit",
        h2: "Droit applicable",
        blocks: [
          { type: "p", text: "Le droit tunisien régit ce site et son contenu. Tout litige relève du tribunal de première instance de Grombalia." },
        ],
      },
    ],
    faq: [
      { q: "Qui est responsable du site majed-ayari.com ?", a: "Majed Ayari, éditeur et directeur de la publication. Son adresse est 29, avenue de la République, 8050 Hammamet, Tunisie, et son téléphone le +216 50 908 530." },
      { q: "Peut-on payer une prestation sur le site ?", a: "Non. Le site ne prend ni commande ni paiement. Un devis écrit précise le périmètre avant tout engagement, et la mission se règle par virement bancaire." },
      { q: "Où le site est-il hébergé ?", a: "En France, chez o2switch, Chemin des Pardiaux, 63000 Clermont-Ferrand." },
      { q: "Comment faire corriger ou supprimer mes données ?", a: "Écrivez à majedayari@gmail.com. La loi organique n° 2004-63 du 27 juillet 2004 vous permet de consulter vos données, de les faire corriger, de les faire effacer si elles sont inexactes ou traitées sans droit, et de vous opposer à leur traitement pour un motif légitime." },
    ],
    cta: { title: "Une question sur ces mentions ?", text: "Écrivez ou appelez : Majed Ayari répond lui-même.", label: "Contacter Majed Ayari" },
  },

  // ───────────── L02 · Politique de confidentialité (droit tunisien, rédigée le 30/12/2026) ─────────────
  // Sources : loi organique n° 2004-63 du 27 juillet 2004 (art. 27, 28, 30, 31, 32, 38, 40, 42, 43, 51, 52) ; learn.microsoft.com/clarity (data-retention,
  // consent-mode) ; developers.google.com (consent mode avancé) ; components/QuoteForm.tsx, components/CurrencySwitch.tsx, public/geo.php ;
  // cookies relevés dans un navigateur vierge le 30/12/2026, avant choix, après refus et après accord.
  L02: {
    meta: "Politique de confidentialité de majed-ayari.com : données reçues, cookies, durées de conservation, transferts hors de Tunisie et façon d'exercer vos droits.",
    answer:
      "Majed Ayari reçoit les données que vous lui envoyez par courriel, téléphone ou WhatsApp, et s'en sert pour vous répondre. Le site mesure aussi son audience, avec des cookies déposés seulement si vous acceptez. Vous pouvez changer d'avis à tout moment. Dernière mise à jour : 30 décembre 2026.",
    sections: [
      {
        id: "responsable",
        h2: "Qui est responsable de vos données",
        blocks: [
          { type: "p", text: "Majed Ayari, personne physique, est le responsable du traitement. Il est joignable au 29, avenue de la République, 8050 Hammamet, Tunisie, par courriel à majedayari@gmail.com et par téléphone au +216 50 908 530." },
          { type: "p", text: "Cette page applique la loi organique tunisienne n° 2004-63 du 27 juillet 2004, relative à la protection des données à caractère personnel." },
          { type: "link", text: "Voir les mentions légales", href: "/mentions-legales/" },
        ],
      },
      {
        id: "donnees",
        h2: "Quelles données sont traitées, et pourquoi",
        blocks: [
          { type: "p", text: "Tout dépend de ce que vous faites sur le site. Lire une page ne demande ni nom ni adresse." },
          {
            type: "table",
            head: ["Situation", "Données", "But", "Durée"],
            rows: [
              ["Vous écrivez avec le formulaire ou par courriel", "Nom, courriel, message, et le téléphone si vous le donnez. Le formulaire ajoute le type de projet et le budget choisis dans ses listes", "Vous répondre et préparer un devis", "12 mois après le dernier échange"],
              ["Vous appelez ou écrivez sur WhatsApp", "Numéro de téléphone, messages échangés", "Vous répondre", "12 mois après le dernier échange"],
              ["Vous acceptez la mesure d'audience", "Pages vues, clics, défilement, type d'appareil, zone géographique approximative, identifiant de cookie", "Savoir quelles pages servent et corriger celles qui gênent", "Voir la section sur les cookies, qui dit aussi ce qui part sans votre accord"],
              ["Vous arrivez sur le site", "Pays lié à votre adresse IP, sous forme d'un code à deux lettres", "Afficher les prix dans votre devise", "Jusqu'à la fermeture de l'onglet"],
              ["Vous ouvrez une page, quelle qu'elle soit", "Adresse IP, date, page demandée", "Faire fonctionner et protéger le serveur", "Durée fixée par l'hébergeur, o2switch"],
            ],
          },
          { type: "p", text: "Le formulaire n'enregistre rien sur le site : il ouvre votre logiciel de messagerie avec un courriel prérempli, que vous envoyez vous-même. Le nom, le courriel et le message y sont obligatoires, car sans eux il est impossible de vous répondre. Le téléphone est facultatif." },
          { type: "p", text: "Le site n'est pas destiné aux enfants. N'envoyez pas de donnée sensible, par exemple sur votre santé ou vos opinions : elle ne sert à rien pour un devis." },
        ],
      },
      {
        id: "cookies",
        h2: "Quels cookies le site dépose",
        blocks: [
          { type: "p", text: "Un bandeau vous demande votre accord dès la première visite. Tant que vous n'avez pas accepté, seul le cookie qui retient votre choix est déposé. Google Analytics ne dépose rien et Microsoft Clarity ne démarre pas." },
          {
            type: "table",
            head: ["Cookie", "Outil", "Rôle", "Durée au plus", "Accord demandé"],
            rows: [
              ["cookieyes-consent", "CookieYes", "Retenir votre choix", "1 an", "Non"],
              ["_ga et _ga_CGH75EF556", "Google Analytics 4", "Compter les visites", "400 jours", "Oui"],
              ["_clck", "Microsoft Clarity", "Reconnaître votre navigateur d'une visite à l'autre", "1 an", "Oui"],
              ["_clsk", "Microsoft Clarity", "Relier les pages d'une même visite", "1 jour", "Oui"],
              ["CLID, MUID, MR, SM, SRM_B, ANONCHK", "Microsoft, sur clarity.ms et bing.com", "Reconnaître un navigateur sur les sites de Microsoft et sur ceux qui utilisent Clarity", "13 mois", "Oui"],
            ],
          },
          {
            type: "list",
            items: [
              "Google Analytics compte les visites. Durée de conservation des données : 14 mois.",
              "Microsoft Clarity enregistre les clics, le défilement et le parcours dans la page, ce qui permet de revoir la visite. Ce que vous tapez dans le formulaire est masqué. Microsoft garde les enregistrements 30 jours, et 9 mois les données de clics ainsi que les sessions marquées.",
              "Le site ne charge aucune balise publicitaire de Google Ads ou de Meta. Microsoft, de son côté, peut utiliser le cookie MUID pour la publicité.",
            ],
          },
          { type: "p", text: "Avant votre choix, et si vous refusez, Google Analytics reçoit quand même un signal sans cookie : page vue, heure, type de navigateur et page d'où vous venez. Votre adresse IP est visible lors de cet envoi, comme pour toute connexion à un serveur." },
          { type: "p", text: "Pour changer d'avis, cliquez sur le bouton des cookies, en bas de l'écran : il reste affiché après votre choix. Vous pouvez aussi effacer les cookies dans votre navigateur." },
        ],
      },
      {
        id: "destinataires",
        h2: "Qui reçoit ces données, et dans quel pays",
        blocks: [
          { type: "p", text: "Majed Ayari lit vos messages lui-même. Les outils du site font intervenir cinq prestataires, tous établis hors de Tunisie." },
          {
            type: "table",
            head: ["Prestataire", "Ce qu'il traite", "Pays du prestataire"],
            rows: [
              ["o2switch", "Hébergement du site et journaux de connexion", "France"],
              ["Google", "Boîte de messagerie Gmail, Google Tag Manager, Google Analytics", "États-Unis"],
              ["Microsoft", "Mesure des clics et du défilement avec Clarity", "États-Unis"],
              ["Meta", "Messages, si vous choisissez WhatsApp", "États-Unis"],
              ["CookieYes", "Votre choix sur les cookies, avec un identifiant tiré au hasard", "Royaume-Uni"],
            ],
          },
          { type: "p", text: "La loi tunisienne n'autorise l'envoi de données vers un autre pays que s'il les protège suffisamment, et avec l'autorisation de l'INPDP (articles 51 et 52 de la loi n° 2004-63). La demande d'autorisation auprès de l'INPDP est en cours. Pour limiter ces envois, refusez la mesure d'audience et appelez au lieu d'écrire." },
          { type: "p", text: "Google Tag Manager reçoit aussi le contexte du formulaire, quel que soit votre choix sur les cookies. Dès la première saisie : page, devise affichée et premier champ rempli. À la validation : type de projet, budget, présence ou non d'un téléphone et longueur du message. Il ne reçoit ni votre nom, ni votre courriel, ni votre numéro, ni votre texte." },
        ],
      },
      {
        id: "droits",
        h2: "Quels sont vos droits",
        blocks: [
          { type: "p", text: "Écrivez à majedayari@gmail.com en précisant votre demande. C'est gratuit. Vous pouvez :" },
          {
            type: "list",
            items: [
              "consulter vos données et en obtenir une copie, dans un délai d'un mois au plus ;",
              "les faire corriger, compléter ou mettre à jour ;",
              "les faire effacer si elles sont inexactes ou traitées sans droit ;",
              "vous opposer à tout moment à leur traitement pour un motif légitime, ou à leur transmission à des tiers pour de la publicité : le traitement est suspendu aussitôt ;",
              "retirer votre accord à tout moment, sans avoir à vous justifier.",
            ],
          },
          { type: "p", text: "En cas de refus, vous avez un mois pour saisir l'Instance nationale de protection des données à caractère personnel (INPDP), à Tunis. Sans réponse au bout d'un mois, vous avez un mois de plus pour la saisir." },
        ],
      },
      {
        id: "securite",
        h2: "Comment vos données sont protégées",
        blocks: [
          { type: "p", text: "Le site collecte peu, ce qui réduit le risque. Il n'a ni compte client, ni base de données, ni paiement en ligne. Les pages sont servies en connexion chiffrée (HTTPS). Le script qui lit votre pays n'enregistre pas votre adresse IP." },
          { type: "p", text: "Vos messages sont dans la boîte Gmail et le compte WhatsApp de Majed Ayari. La boîte Gmail est protégée par une validation en deux étapes." },
          { type: "p", text: "N'envoyez jamais de mot de passe ni de numéro de carte par courriel." },
        ],
      },
      {
        id: "changements",
        h2: "Quand cette page change",
        blocks: [
          { type: "p", text: "La date en haut de page indique la dernière mise à jour. Si un nouvel outil dépose des cookies, il est ajouté au tableau ci-dessus." },
        ],
      },
    ],
    faq: [
      { q: "Comment refuser les cookies sur majed-ayari.com ?", a: "Cliquez sur le bouton de refus du bandeau. Si vous aviez accepté, rouvrez vos choix avec le bouton des cookies, en bas de l'écran." },
      { q: "Mes données sont-elles envoyées hors de Tunisie ?", a: "Oui. Le site est hébergé en France. Les courriels passent par Google, la mesure d'audience par Google et Microsoft, et WhatsApp par Meta, trois entreprises des États-Unis. Votre choix sur les cookies passe par CookieYes, au Royaume-Uni." },
      { q: "Combien de temps mes messages sont-ils conservés ?", a: "12 mois après le dernier échange, par courriel, par WhatsApp ou par téléphone." },
      { q: "Comment faire supprimer mes données ?", a: "Écrivez à majedayari@gmail.com en indiquant l'adresse ou le numéro que vous avez utilisé. En cas de refus, vous pouvez saisir l'INPDP." },
    ],
    cta: { title: "Une question sur vos données ?", text: "Écrivez ou appelez : Majed Ayari répond lui-même.", label: "Contacter Majed Ayari" },
  },

  // ───────── P07 · Entreprises françaises et canadiennes (seo-contentX, 01/01/2027) ─────────
  P07: {
    "meta": "Externaliser son marketing digital en Tunisie : SEO, Google Ads et Meta Ads avec un consultant francophone. Prix en euros et en $ CA, horaires et limites.",
    "answer": `Je suis Majed Ayari, consultant en marketing digital à Hammamet. Externaliser son marketing digital en Tunisie avec moi, c'est confier son référencement et ses publicités à un seul interlocuteur francophone. Une formule mensuelle coûte de ${formatPrice(1000, 2500, "EUR")} hors taxes, soit ${formatPrice(1000, 2500, "CAD")}, sans le budget publicitaire.`,
    "sections": [
      {
        "id": "que-pouvez-vous-confier-a-un-consultant-",
        "h2": "Que pouvez-vous confier à un consultant en Tunisie ?",
        "blocks": [
          {
            "type": "p",
            "text": "Vous pouvez me confier le référencement de votre site, vos campagnes publicitaires et la mesure de vos demandes. Tout se fait à distance, sur vos propres comptes."
          },
          {
            "type": "table",
            "head": [
              "Service",
              "Ce que je prends en charge"
            ],
            "rows": [
              [
                "Référencement naturel (SEO)",
                "L'optimisation de vos pages, la rédaction d'articles et les liens vers votre site"
              ],
              [
                "Visibilité dans les IA (GEO)",
                "Votre présence dans les réponses de ChatGPT, Gemini et Perplexity"
              ],
              [
                "Google Ads",
                "La création et la gestion des campagnes"
              ],
              [
                "Meta Ads",
                "Les publicités sur Facebook et Instagram"
              ],
              [
                "Suivi des conversions",
                "Les réglages qui comptent vos formulaires, appels et achats"
              ],
              [
                "Automatisation",
                "Le tri de vos demandes et vos rapports publicitaires, avec n8n"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Cette page s'adresse surtout à deux profils : une PME sans équipe marketing, ou un responsable marketing qui cherche un renfort sur le SEO ou la publicité. Si votre projet demande un développement sur mesure, un développeur devra s'en charger."
          },
          {
            "type": "link",
            "text": "Voir le détail de chaque service",
            "href": "/services/"
          }
        ]
      },
      {
        "id": "combien-coute-un-consultant-en-tunisie-p",
        "h2": "Combien coûte un consultant en Tunisie pour une entreprise française ou canadienne ?",
        "blocks": [
          {
            "type": "p",
            "text": `Une formule mensuelle coûte ${formatPrice(1000, 1000, "EUR")} ou ${formatPrice(2500, 2500, "EUR")} hors taxes, soit ${formatPrice(1000, 1000, "CAD")} ou ${formatPrice(2500, 2500, "CAD")}, avec un engagement de trois mois. Un service seul est aussi possible, avec le même engagement. Une mission à l'unité, comme un audit, se paie une seule fois.`
          },
          {
            "type": "table",
            "head": [
              "Prestation",
              "En €",
              "En $ CA"
            ],
            "rows": [
              [
                "Formule Visibilité : SEO et GEO",
                `${formatPrice(1000, 1000, "EUR")} par mois`,
                `${formatPrice(1000, 1000, "CAD")} par mois`
              ],
              [
                "Formule Demandes : Google Ads, Meta Ads et suivi des conversions",
                `${formatPrice(1000, 1000, "EUR")} par mois`,
                `${formatPrice(1000, 1000, "CAD")} par mois`
              ],
              [
                "Formule Pilotage complet : les deux précédentes, plus un workflow d'automatisation par trimestre",
                `${formatPrice(2500, 2500, "EUR")} par mois`,
                `${formatPrice(2500, 2500, "CAD")} par mois`
              ],
              [
                "SEO seul",
                `${formatPrice(600, 2000, "EUR")} par mois`,
                `${formatPrice(600, 2000, "CAD")} par mois`
              ],
              [
                "Google Ads seul, ou Meta Ads seul",
                `${formatPrice(400, 1500, "EUR")} par mois`,
                `${formatPrice(400, 1500, "CAD")} par mois`
              ],
              [
                "Audit SEO, rendu en une semaine",
                `${formatPrice(500, 1500, "EUR")}`,
                `${formatPrice(500, 1500, "CAD")}`
              ],
              [
                "Audit Google Ads, rendu en une semaine",
                `${formatPrice(400, 500, "EUR")}`,
                `${formatPrice(400, 500, "CAD")}`
              ]
            ]
          },
          {
            "type": "p",
            "text": "Je fixe mes prix en dinars tunisiens, puis je les convertis à un taux fixe. La grille est donc la même pour une entreprise de Lyon, de Montréal ou de Tunis. Votre budget publicitaire est à part : vous payez Google et Meta directement, et je ne prends aucun pourcentage dessus."
          },
          {
            "type": "p",
            "text": "À titre de repère, La Fabrique du Net estime un accompagnement SEO en agence française entre 800 et 1 700 € hors taxes par mois. Ce calcul date du 1er janvier 2027 et repose sur 2 917 budgets. Je n'ai pas trouvé de relevé équivalent pour le Québec."
          },
          {
            "type": "link",
            "text": "La Fabrique du Net : tarifs des agences SEO",
            "href": "https://www.lafabriquedunet.fr/agences/pages/agences-seo/tarifs"
          },
          {
            "type": "p",
            "text": "Ne comparez pas seulement les montants. Demandez à chaque prestataire le nombre de pages, d'articles et de liens compris dans son prix. Mon devis les indique."
          },
          {
            "type": "link",
            "text": "Tous les tarifs",
            "href": "/tarifs/"
          }
        ]
      },
      {
        "id": "quel-est-le-decalage-horaire-avec-la-fra",
        "h2": "Quel est le décalage horaire avec la France et le Québec ?",
        "blocks": [
          {
            "type": "p",
            "text": "La Tunisie a la même heure que Paris en hiver et une heure de moins en été. Avec le Québec, l'écart est de six heures en hiver et de cinq heures en été."
          },
          {
            "type": "table",
            "head": [
              "Chez vous",
              "Hammamet, hiver",
              "Hammamet, été"
            ],
            "rows": [
              [
                "10 h à Paris",
                "10 h",
                "9 h"
              ],
              [
                "9 h à Montréal",
                "15 h",
                "14 h"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Les points d'étape se font en visio, aux heures de bureau de votre pays. Pour le Québec, le matin convient le mieux : c'est déjà l'après-midi en Tunisie. Nous parlons français, ou anglais si votre équipe le préfère. Vous recevez un compte rendu écrit après chaque point."
          },
          {
            "type": "link",
            "text": "Ma méthode de travail",
            "href": "/methode/"
          }
        ]
      },
      {
        "id": "comment-se-passe-la-facturation",
        "h2": "Comment se passe la facturation ?",
        "blocks": [
          {
            "type": "p",
            "text": "Vous recevez un devis écrit avant tout engagement, puis une facture sans taxe, à régler par virement bancaire. Ce qui reste à faire de votre côté dépend de votre pays."
          },
          {
            "type": "p",
            "text": "Si votre entreprise est en France, la facture est en euros. Un service acheté hors de l'Union européenne a ses propres règles de déclaration de TVA. Montrez le devis à votre expert-comptable avant de signer, pour savoir quoi déclarer."
          },
          {
            "type": "p",
            "text": "Si votre entreprise est au Québec, la facture est en dollars canadiens. Vous n'avez en général ni TPS ni TVQ à payer sur un service rendu à l'extérieur du Canada. Revenu Québec pose deux conditions. Le prestataire doit être un non-résident qui n'exploite pas d'entreprise au Canada et qui n'est pas tenu de s'inscrire à ces taxes ; de mon côté, je n'ai pas d'entreprise au Canada. Le service doit aussi vous servir à 90 % ou plus dans vos activités commerciales, sinon c'est à vous de verser les taxes. Faites confirmer votre cas par votre comptable."
          },
          {
            "type": "link",
            "text": "Revenu Québec : achat de services à l'extérieur du Canada",
            "href": "https://www.revenuquebec.ca/fr/entreprises/taxes/tpstvh-et-tvq/situations-particulieres-liees-a-la-tpstvh-et-a-la-tvq/importations/achat-de-services-ou-de-biens-meubles-incorporels-a-lexterieur-du-canada/"
          }
        ]
      },
      {
        "id": "a-qui-appartiennent-les-comptes-et-les-d",
        "h2": "À qui appartiennent les comptes et les données ?",
        "blocks": [
          {
            "type": "p",
            "text": "Vous restez propriétaire de votre site et de vos comptes Google Ads, Meta Ads, Google Analytics et Search Console. Vous m'ajoutez comme utilisateur et vous retirez mes accès quand vous le voulez. Si nous arrêtons, vous gardez l'historique, les audiences et les réglages."
          },
          {
            "type": "p",
            "text": "Les données personnelles demandent plus d'attention, par exemple les noms et les courriels reçus par vos formulaires. Me donner accès à votre CRM, le logiciel où vous suivez vos clients, revient à les rendre accessibles depuis la Tunisie."
          },
          {
            "type": "list",
            "items": [
              "En France, le RGPD encadre ce transfert. La Tunisie ne figure pas dans la liste des pays que la Commission européenne juge assez protecteurs. Il faut donc une autre garantie, comme les clauses contractuelles types, un modèle de contrat publié par la Commission. La CNIL propose aussi un guide pour analyser les risques du transfert.",
              "Au Québec, la Loi 25 demande d'abord une évaluation des facteurs relatifs à la vie privée. La communication n'est possible que si cette évaluation conclut à une protection adéquate, et avec une entente écrite."
            ]
          },
          {
            "type": "p",
            "text": "Le plus simple est de limiter les accès. Un audit SEO ou Google Ads se fait avec un accès en lecture, sans ouvrir votre CRM. Si la mission demande davantage, réglez ce point avec votre juriste avant de me donner l'accès."
          },
          {
            "type": "link",
            "text": "CNIL : transférer des données hors de l'Union européenne",
            "href": "https://www.cnil.fr/fr/les-outils-de-la-conformite/transferer-des-donnees-hors-de-lue"
          },
          {
            "type": "link",
            "text": "Commission européenne : liste des pays reconnus (en anglais)",
            "href": "https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en"
          },
          {
            "type": "link",
            "text": "Commission d'accès à l'information du Québec : ce que change la Loi 25",
            "href": "https://www.cai.gouv.qc.ca/protection-renseignements-personnels/sujets-et-domaines-dinteret/principaux-changements-loi-25"
          }
        ]
      },
      {
        "id": "quels-sont-les-risques-et-quand-choisir-",
        "h2": "Quels sont les risques, et quand choisir une agence ?",
        "blocks": [
          {
            "type": "p",
            "text": "Les risques d'une externalisation en Tunisie sont l'absence de relais, un devis flou et des comptes ouverts au nom du prestataire. Le premier me concerne : je travaille seul, et je gère aussi des comptes Google Ads pour une agence numérique de Québec. Pendant une absence, personne ne me remplace. L'avantage est que la personne qui vous répond est celle qui fait le travail."
          },
          {
            "type": "table",
            "head": [
              "Votre besoin",
              "Mon conseil"
            ],
            "rows": [
              [
                "Un interlocuteur unique pour le SEO et la publicité",
                "Un consultant convient"
              ],
              [
                "Un renfort pour votre équipe marketing",
                "Un consultant convient"
              ],
              [
                "Une réponse garantie chaque jour de l'année",
                "Choisissez une agence avec une équipe de relais"
              ],
              [
                "Des réunions régulières dans vos locaux",
                "Choisissez un prestataire de votre région"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Je ne garantis ni une position sur Google ni un délai de résultat. Avant de signer avec un prestataire à distance, moi compris, vérifiez trois choses :"
          },
          {
            "type": "list",
            "items": [
              "Lisez le devis : il doit dire ce qui est livré, et en quelle quantité.",
              "Gardez les comptes publicitaires à votre nom dès le premier jour.",
              "Demandez un résultat daté, avec sa source."
            ]
          }
        ]
      },
      {
        "id": "quels-resultats-puis-je-vous-montrer",
        "h2": "Quels résultats puis-je vous montrer ?",
        "blocks": [
          {
            "type": "p",
            "text": "Le site de formation habilitations-electrique.fr est passé de 2 417 à 3 941 clics Google par mois entre septembre 2025 et septembre 2026, soit 63 % de plus. Sa position moyenne est passée de 14,0 à 8,1. Ces chiffres viennent de la Search Console, et l'étude de cas précise ce qu'ils ne prouvent pas."
          },
          {
            "type": "link",
            "text": "Étude de cas SEO : habilitations-electrique.fr",
            "href": "/etudes-de-cas/seo-habilitation-electrique/"
          },
          {
            "type": "p",
            "text": "Je fais du référencement depuis 2013 et de la publicité sur Google et Meta depuis 2022. Je suis intervenu au SEO CAMP Day de Lille en 2019 et j'ai coécrit le livre blanc de Rocketlinks sur les liens. Les sources de ces deux références sont sur ma page de présentation."
          },
          {
            "type": "link",
            "text": "Mon parcours et mes sources",
            "href": "/a-propos/"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Peut-on commencer par une petite mission ?",
        "a": "Oui, un audit SEO ou Google Ads se commande seul, sans engagement de durée. Il est rendu en une semaine."
      },
      {
        "q": "Puis-je payer en dinars tunisiens ?",
        "a": "Non, pas si votre entreprise est en France : la facture est en euros, par virement bancaire. Pour une entreprise au Québec, elle est en dollars canadiens."
      },
      {
        "q": "Travaillez-vous sur les résultats de Google en France et au Canada ?",
        "a": "Oui, je travaille sur les deux, à partir des recherches faites dans chaque pays. Un même service ne se cherche pas toujours avec les mêmes mots en France et au Québec."
      },
      {
        "q": "Que se passe-t-il si j'arrête la collaboration ?",
        "a": "Vous gardez vos comptes, leur historique et les comptes rendus écrits. Il vous suffit de retirer mes accès."
      }
    ],
    "cta": {
      "title": "Votre projet peut-il se faire à distance ?",
      "text": "Le diagnostic de 30 minutes est gratuit, en visio. Décrivez votre site et votre objectif. Vous recevez un compte rendu écrit dans les 48 heures qui suivent l'appel, avec trois priorités.",
      "label": "Réserver un diagnostic"
    }
  },

  // ───────────────────────── H03 · Ma méthode (USP U4) ─────────────────────────
  H03: {
    answer:
      "Ma méthode tient en trois règles : je mesure avant de dépenser, vos comptes restent à votre nom, et je vous transfère ce que je sais. Elle s'applique au SEO, à Google Ads, à Meta Ads et à la visibilité dans les IA. Je travaille depuis la Tunisie, en visio aux heures de bureau de votre pays.",
    sections: [
      {
        id: "mesurer",
        usp: "U1",
        h2: "Règle 1 : mesurer avant de dépenser",
        blocks: [
          { type: "p", text: "Un budget publicitaire ou un chantier SEO ne se pilote pas sur des chiffres faux. Je commence donc par vérifier ce que vos outils comptent comme une demande : appels, formulaires, rendez-vous." },
        ],
      },
      {
        id: "comptes",
        h2: "Règle 2 : vos comptes restent à votre nom",
        blocks: [
          { type: "p", text: "Google Ads, Google Analytics, Search Console et Tag Manager sont créés ou conservés à votre nom. Vous m'ajoutez comme utilisateur et vous pouvez retirer mes accès à tout moment." },
          {
            type: "list",
            items: [
              "Vous voyez toutes les dépenses et tous les résultats, sans passer par moi.",
              "Si nous arrêtons, vous gardez l'historique, les audiences et les réglages.",
              "Aucune campagne ne tourne sur un compte qui m'appartient.",
            ],
          },
        ],
      },
      {
        id: "transfert",
        h2: "Règle 3 : je vous transfère ce que je sais",
        blocks: [
          { type: "p", text: "Un bon consultant doit pouvoir s'effacer. Chaque changement important est noté avec sa raison, et le compte rendu est écrit en langage simple. Pour une équipe interne, la formation se fait sur vos propres comptes." },
          { type: "link", text: "Voir la formation intra-entreprise", href: "/formations/intra-entreprise/" },
        ],
      },
      {
        id: "entites",
        usp: "U4",
        h2: "Comment je construis la structure d'un site : par entités",
        blocks: [
          { type: "p", text: "Je ne pars pas d'une liste de mots-clés. Je pars des sujets et des termes que Google attend pour chaque requête, relevés sur les pages qui se positionnent déjà. Chaque page cible une seule requête principale. Deux pages ne se disputent pas la même." },
          { type: "p", text: "Exemple de relevé réel, sur 4 pages de concurrents tunisiens de la requête « google ads tunisie » (13 octobre 2026) :" },
          {
            type: "table",
            head: ["Entité", "Présente sur", "Où elle apparaît"],
            rows: [
              ["Google Ads", "4 pages sur 4", "Titre, méta-description, H1, H2, H3"],
              ["Tunisie", "4 pages sur 4", "Titre, méta-description, H1, H2"],
              ["Marketing digital", "4 pages sur 4", "H2, H3"],
              ["Budget", "2 pages sur 4", "Méta-description seulement"],
              ["Enchères", "2 pages sur 4", "H2, H3"],
              ["Mots-clés", "2 pages sur 4", "H2, H3"],
            ],
          },
          { type: "p", text: "Ce relevé montre ce que le marché dit déjà. Il montre aussi ce qu'il ne dit pas : sur ces 4 pages, aucune ne parle de suivi des conversions (GA4, Tag Manager) et aucune ne publie d'étude de cas chiffrée. Ces trous deviennent des sections de la page que j'écris." },
        ],
      },
      {
        id: "etapes",
        h2: "Un projet en cinq étapes",
        blocks: [
          {
            type: "steps",
            items: [
              { title: "Audit", text: "État du site ou du compte, de la concurrence et des données. Compte rendu écrit." },
              { title: "Mesure", text: "Les demandes sont comptées une seule fois, au bon endroit." },
              { title: "Structure", text: "Arborescence, pages cibles, une requête par page." },
              { title: "Production", text: "Campagnes, briefs et contenus, relus avant mise en ligne." },
              { title: "Suivi", text: "Point régulier chiffré : ce qui progresse, ce qui stagne, la prochaine action." },
            ],
          },
        ],
      },
      {
        id: "limites",
        h2: "Ce que je ne fais pas",
        blocks: [
          {
            type: "list",
            items: [
              "Je ne promets pas une position précise ni un délai garanti.",
              "Je n'achète pas de liens douteux.",
              "Je ne publie aucun chiffre sans sa source et sa période.",
            ],
          },
        ],
      },
      {
        id: "distance",
        h2: "Travailler avec un consultant en Tunisie : ce qui change pour vous",
        blocks: [
          { type: "p", text: "Rien sur la propriété de vos comptes. Je travaille depuis Hammamet. Les points d'étape se font en visio aux heures de bureau de votre pays : la Tunisie a au plus une heure de décalage avec Paris." },
          { type: "link", text: "Externaliser son marketing digital en Tunisie, depuis la France ou le Canada", href: "/pour/entreprises-francaises-canadiennes/" },
        ],
      },
    ],
    faq: [
      { q: "À qui appartient le compte Google Ads ?", a: "À vous. Je travaille dans votre compte avec les accès que vous me donnez, et vous pouvez les retirer à tout moment." },
      { q: "Que se passe-t-il si j'arrête la collaboration ?", a: "Vous gardez vos comptes, votre historique, vos audiences et un compte rendu écrit. Rien ne dépend d'un outil qui m'appartient." },
      { q: "Comment suivez-vous un projet à distance ?", a: "Par visio aux heures de bureau de votre pays, avec un compte rendu écrit après chaque point. La Tunisie a au plus une heure de décalage avec Paris." },
      { q: "Quels accès demandez-vous ?", a: "Un accès utilisateur à Google Ads, Google Analytics, Search Console et Tag Manager. L'accès à votre CRM, en lecture, n'est demandé que si la mission l'exige." },
      { q: "Combien de temps prend un audit ?", a: "Une semaine." },
      { q: "Utilisez-vous l'intelligence artificielle ?", a: "Oui, pour comparer vos pages aux attentes de Google, préparer des briefs et automatiser des rapports. Chaque chiffre et chaque texte est relu avant d'être livré." },
    ],
    cta: {
      title: "Voir si la méthode s'applique à votre cas",
      text: "Un diagnostic de 30 minutes suffit pour savoir par où commencer.",
      label: "Réserver un diagnostic",
    },
  },

  // ───────────────────────── H04 · Tarifs (USP U7) ─────────────────────────
  H04: {
    answer:
      "Mes tarifs dépendent du périmètre, pas du nombre d'heures passées. Ils sont affichés en dinars ; la France est facturée en euros. Le contenu de la mission est le même. Les prix de la grille sont en dinars.",
    sections: [
      {
        id: "formules",
        h2: "Trois formules mensuelles, par besoin",
        blocks: [
          { type: "p", text: "Chaque formule regroupe plusieurs canaux autour d'un besoin. Prix hors taxes, engagement de trois mois." },
          {
            type: "table",
            head: ["Formule", "Pour qui", "Ce qu'elle regroupe", "Prix (DT)"],
            rows: [
              ["Visibilité", "On ne vous trouve ni sur Google ni dans les IA", "SEO et GEO", "1 000 DT par mois"],
              ["Demandes", "Vous voulez des appels et des formulaires dès ce mois", "Google Ads, Meta Ads et suivi des conversions, mise en place incluse", "1 000 DT par mois"],
              ["Pilotage complet", "Vous voulez un seul interlocuteur pour tout", "SEO, GEO, Google Ads, Meta Ads, suivi des conversions et un workflow d'automatisation par trimestre", "2 500 DT par mois"],
            ],
          },
          { type: "p", text: "Le budget publicitaire n'est pas compris : vous le payez directement aux régies. Je ne prends aucun pourcentage dessus." },
        ],
      },
      {
        id: "grille",
        usp: "U7",
        h2: "Grille tarifaire 2026, prestation par prestation",
        blocks: [
          { type: "p", text: "Prix hors taxes. Un devis écrit précise le périmètre avant tout engagement." },
          {
            type: "table",
            head: ["Prestation", "Prix (DT)"],
            rows: [
              ["Audit SEO", "500 à 1 500 DT"],
              ["Audit de compte Google Ads", "400 à 500 DT"],
              ["Audit de visibilité IA (GEO)", "450 à 1 500 DT"],
              ["Accompagnement SEO mensuel", "600 à 2 000 DT par mois"],
              ["Gestion Google Ads mensuelle", "400 à 1 500 DT par mois"],
              ["Gestion Meta Ads mensuelle", "400 à 1 500 DT par mois"],
              ["Suivi des conversions (mise en place)", "500 à 1 200 DT"],
              ["Automatisation IA (par workflow)", "300 à 1 500 DT"],
              ["Mission ponctuelle (taux journalier)", "500 DT par jour"],
            ],
          },
          { type: "link", text: "Comparer avec les prix du SEO en Tunisie", href: "/ressources/seo/prix-seo/" },
        ],
      },
      {
        id: "formations",
        h2: "Formations",
        blocks: [
          {
            type: "table",
            head: ["Formule", "Prix (DT)"],
            rows: [
              ["Formation SEO, inscription individuelle (10 heures, en ligne)", "800 DT"],
              ["Formation d'équipe (intra-entreprise)", "Sur devis"],
            ],
          },
          { type: "link", text: "Voir les formations", href: "/formations/" },
        ],
      },
      {
        id: "fixation",
        h2: "Comment je fixe un prix",
        blocks: [
          {
            type: "list",
            items: [
              "Au périmètre : nombre de pages, de campagnes, de comptes à traiter.",
              "À la valeur : un chantier qui doit rapporter des demandes se chiffre sur ce qu'il peut rapporter.",
              "Sans surprise : tout ce qui sort du devis est discuté avant d'être fait.",
            ],
          },
          { type: "p", text: "Les dépenses publicitaires sont réglées directement à Google ou à Meta, depuis votre compte. Je ne perçois aucun pourcentage sur le budget publicitaire." },
        ],
      },
      {
        id: "paiement",
        h2: "Facturation, TVA et paiement",
        blocks: [
          {
            type: "list",
            items: [
              "Tunisie : facture en dinars avec TVA à 19 %. Pas de retenue à la source.",
              "France et Québec : facture sans taxe, en euros pour la France et en dollars canadiens pour le Québec.",
              "Moyen de paiement : virement bancaire.",
              "Engagement minimum : 3 mois pour les accompagnements mensuels.",
            ],
          },
          { type: "link", text: "Externaliser son marketing digital en Tunisie, depuis la France ou le Canada", href: "/pour/entreprises-francaises-canadiennes/" },
        ],
      },
    ],
    faq: [
      { q: "Quel est le prix d'un consultant Google Ads ?", a: "Il dépend du budget publicitaire géré et du nombre de campagnes. La gestion mensuelle coûte de 400 à 1 500 DT par mois, au forfait fixe." },
      { q: "Quel est le prix d'un consultant SEO en Tunisie ?", a: "Il dépend de la taille du site et du travail demandé : audit seul, accompagnement mensuel ou mission ponctuelle. L'audit coûte de 500 à 1 500 DT et l'accompagnement mensuel de 600 à 2 000 DT par mois." },
      { q: "L'audit est-il gratuit ?", a: "Non, l'audit est payant. Le prix dépend du type d'audit : voir la grille. Il est rendu en une semaine." },
      { q: "Les dépenses publicitaires sont-elles comprises ?", a: "Non. Elles sont payées directement à Google ou à Meta, depuis votre compte. Mes honoraires s'y ajoutent." },
      { q: "Travaillez-vous au forfait ou au pourcentage ?", a: "Au forfait fixe. Je ne prends aucun pourcentage sur le budget publicitaire." },
      { q: "Puis-je payer en dinars si mon entreprise est en France ?", a: "Non. Une entreprise en France est facturée en euros, par virement bancaire." },
    ],
    cta: {
      title: "Demander un devis",
      text: "Décrivez-moi votre situation. Je vous réponds avec un périmètre et un prix écrits.",
      label: "Demander un devis",
    },
  },

  // ───────────── H05 · Contact : diagnostic gratuit de 30 minutes (confirmé par Majed le 24/12/2026) ─────────────
  H05: {
    meta: "Diagnostic gratuit de 30 minutes en visio avec Majed Ayari, consultant en Tunisie. Compte rendu écrit avec trois priorités, envoyé sous 48 heures.",
    answer:
      "Le diagnostic est un appel gratuit de 30 minutes, en visio, sans engagement. Vous recevez sous 48 heures un compte rendu écrit avec trois priorités. Il sert à savoir par où commencer : SEO, publicité, mesure ou automatisation.",
    sections: [
      {
        id: "deroule",
        h2: "Comment se passe le diagnostic",
        blocks: [
          {
            type: "steps",
            items: DIAGNOSTIC_STEPS,
          },
        ],
      },
      {
        id: "pour-qui",
        h2: "À qui s'adresse le diagnostic",
        blocks: [{ type: "list", items: ICPS.map((i) => `${i.label}. ${i.who}`) }],
      },
      {
        id: "limites",
        h2: "Ce que le diagnostic n'est pas",
        blocks: [
          { type: "p", text: "Ce n'est pas un audit. Un audit prend une semaine et se termine par un document complet. Le diagnostic donne un ordre de priorité, en trois points." },
          { type: "link", text: "Voir ma méthode", href: "/methode/" },
        ],
      },
      {
        id: "suite",
        h2: "Et après le diagnostic",
        blocks: [
          { type: "p", text: "Le compte rendu vous appartient. Vous pouvez appliquer les trois priorités avec votre équipe. Si vous préférez que je m'en charge, trois formules mensuelles existent, avec un engagement de trois mois." },
          { type: "table", head: ["Formule", "Pour qui", "Ce qu'elle regroupe", "Prix"], rows: FORMULES.map((f) => [f.name, f.forWho, f.scope, `${f.price} par mois`]) },
          { type: "link", text: "Voir tous les tarifs", href: "/tarifs/" },
        ],
      },
    ],
    faq: [
      { q: "Le diagnostic est-il vraiment gratuit ?", a: "Oui. L'appel de 30 minutes et le compte rendu écrit sont gratuits, sans engagement." },
      { q: "Que faut-il préparer avant l'appel ?", a: "Rien d'obligatoire. Plus votre message est précis, plus l'appel est utile : l'adresse de votre site, votre objectif et votre budget suffisent." },
      { q: "Sous quel délai répondez-vous ?", a: "Je réponds à votre demande sous 48 heures. Le compte rendu part sous 48 heures après l'appel." },
      { q: "Travaillez-vous avec des entreprises hors de Tunisie ?", a: "Oui. Je travaille depuis Hammamet pour des entreprises en Tunisie, en France et au Canada." },
      { q: "Dans quelles langues se fait l'appel ?", a: "Je parle français, arabe et anglais." },
    ],
    cta: {
      title: "Réserver votre diagnostic",
      text: "Le formulaire est en haut de cette page. Je vous réponds sous 48 heures.",
      label: "Remplir le formulaire",
    },
  },

  // ───────────── H06 · Avis : 2 avis Google relevés le 24/12/2026, sans note balisée ─────────────
  H06: {
    meta: "Les avis clients laissés sur la fiche Google de Majed Ayari, reproduits tels quels avec le lien vers la source. Les résultats chiffrés sont publiés à part.",
    answer:
      `Ma fiche Google compte ${GOOGLE_REVIEWS.length} avis au ${GBP.reviewsCheckedOn}. Je les reproduis ici tels quels, avec le lien vers la source. Les résultats chiffrés de mes clients sont publiés à part, avec leurs captures.`,
    sections: [
      {
        id: "avis-google",
        h2: "Les avis laissés sur ma fiche Google",
        blocks: [{ type: "reviews" }],
      },
      {
        id: "lecture",
        h2: "Comment lire ces avis",
        blocks: [
          { type: "p", text: "Deux avis, c'est peu, et ils datent de plusieurs années. Je préfère le dire plutôt que d'afficher une note. Un avis raconte comment la collaboration s'est passée. Il ne prouve pas un résultat." },
          { type: "p", text: "Pour les résultats, je publie des relevés datés : des captures de Google Ads, de Meta Ads et de la Search Console, avec la période mesurée." },
          { type: "link", text: "Voir les études de cas", href: "/etudes-de-cas/" },
        ],
      },
      {
        id: "laisser-un-avis",
        h2: "Vous avez travaillé avec moi",
        blocks: [
          { type: "p", text: "Vous pouvez laisser un avis sur ma fiche Google. Je ne rédige aucun avis à la place d'un client." },
          { type: "link", text: "Ouvrir ma fiche Google", href: GBP.mapsUrl },
        ],
      },
    ],
    faq: [
      { q: "Où lire les avis sur Majed Ayari ?", a: `Sur la fiche Google « ${GBP.name} », à Hammamet. Elle compte ${GOOGLE_REVIEWS.length} avis au ${GBP.reviewsCheckedOn}.` },
      { q: "Pourquoi n'affichez-vous pas de note ?", a: "Une note calculée sur deux avis ne dit rien. Le nombre d'avis et leur texte sont plus utiles pour vous décider." },
      { q: "Y a-t-il des avis de participants aux formations ?", a: "Aucun n'est publié sur cette page à ce jour. Ils seront affichés à part des avis de clients." },
    ],
    cta: {
      title: "Vous faire votre propre avis",
      text: "Un diagnostic gratuit de 30 minutes, suivi d'un compte rendu écrit sous 48 heures.",
      label: "Réserver un diagnostic",
    },
  },

};

export const getContent = (id: string) => CONTENT[id];

/** Marqueurs « [À COMPLÉTER …] » restants dans le contenu d'une page. */
export function placeholdersOf(id: string): string[] {
  const c = CONTENT[id];
  return c ? Array.from(JSON.stringify(c).matchAll(MARKER), (m) => m[0]) : [];
}

/** Bloque le build d'une page publiée tant qu'un champ reste à fournir. */
export function assertNoPlaceholders(id: string) {
  const left = placeholdersOf(id);
  if (left.length) throw new Error(`Page ${id} publiée avec ${left.length} champ(s) à fournir : ${left.slice(0, 3).join(" · ")}…`);
}
