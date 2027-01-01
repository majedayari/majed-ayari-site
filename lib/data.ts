import {
  Search,
  MousePointerClick,
  Megaphone,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

export const SITE = {
  photo: "/majed-ayari.jpg", // portrait fourni le 06/10/2026 (400 × 400), même photo que la fiche Google
  name: "Majed Ayari",
  role: "Consultant SEO, GEO, Google Ads & Meta Ads",
  email: "majedayari@gmail.com",
  phone: "+216 50 908 530",
  phoneE164: "+21650908530",
  url: "https://majed-ayari.com",
  /** Désambiguïsation (JSON-LD, toutes les pages) : faits déjà affichés sur le site, puis absence de lien avec les homonymes, déclarée par Majed le 01/01/2027. */
  disambiguation:
    "Majed Ayari, consultant en marketing digital établi à Hammamet, en Tunisie : SEO depuis 2013, Google Ads et Meta Ads depuis 2022. Intervenant au SEO CAMP Day de Lille en 2019 et co-auteur du livre blanc Rocketlinks sur le netlinking. Aucun lien avec Yassine Ayari (blogueur et homme politique), Chedly Ayari (économiste et homme politique), Sayed Ayari (handballeur) et Michaël Béchir Ayari (analyste à l'International Crisis Group), ni avec les autres personnalités de la politique, de l'analyse et du sport qui portent ce nom : ce sont des personnes différentes.",
  tagline: "Arrêtez de choisir entre visibilité et rentabilité.",
  zones: "Basé en Tunisie · Clients en France et au Canada",
  /** Phrase de positionnement géographique, reprise dans le pied de page et le contact. */
  workFrom: "Je travaille depuis la Tunisie (Hammamet), pour des entreprises en France, au Canada et en Tunisie.",
  calendly: "/contact/",
};

/** Homonymes de nom à distinguer (owl:differentFrom). Identités vérifiées le 01/01/2027 : Wikidata, ou page officielle si aucune fiche Wikidata. */
export const NAMESAKES: { name: string; description: string; wikidata?: string; url: string }[] = [
  { name: "Yassine Ayari", description: "Blogueur et homme politique tunisien", wikidata: "Q12251558", url: "https://fr.wikipedia.org/wiki/Yassine_Ayari" },
  { name: "Chedly Ayari", description: "Économiste et homme politique tunisien", wikidata: "Q2961945", url: "https://fr.wikipedia.org/wiki/Chedly_Ayari" },
  { name: "Sayed Ayari", description: "Handballeur tunisien", wikidata: "Q19951776", url: "https://fr.wikipedia.org/wiki/Sayed_Ayari" },
  { name: "Michaël Béchir Ayari", description: "Analyste à l'International Crisis Group", url: "https://www.crisisgroup.org/who-we-are/people/michael-bechir-ayari" },
];

export type Office = {
  label: string;
  street?: string; // rue et numéro : à compléter (laisser vide plutôt qu'inventer)
  postalCode?: string;
  locality: string;
  region: string;
  country: string;
  countryCode: "TN" | "CA";
  /** Numéro affiché et numéro au format E.164 (lien tel:). */
  phone: string;
  phoneE164: string;
  /** Le numéro répond sur WhatsApp : affiche un lien wa.me. */
  whatsapp?: boolean;
};

/** Une seule adresse : Hammamet. L'adresse au Canada a été retirée le 30/12/2026 (le Canada reste une zone desservie). */
export const OFFICES: Office[] = [
  { label: "Tunisie", street: "29, avenue de la République", postalCode: "8050", locality: "Hammamet", region: "Nabeul", country: "Tunisie", countryCode: "TN", phone: "+216 50 908 530", phoneE164: "+21650908530", whatsapp: true },
];

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Synergie", href: "#synergie" },
  { label: "Études de cas", href: "#etudes-de-cas" },
  { label: "À propos", href: "#a-propos" },
  { label: "Tarifs", href: "#tarifs" },
  { label: "Blog", href: "#blog" },
];

export type Pain = { title: string; description: string };

export const PAINS: Pain[] = [
  {
    title: "Des chiffres qu'on ne peut pas croire",
    description:
      "Un appel très court ou un formulaire sans suite sont comptés comme des demandes. Vous décidez alors sur des résultats gonflés.",
  },
  {
    title: "Des canaux qui s'ignorent",
    description:
      "Le référencement avance d'un côté, la publicité de l'autre. Aucun message commun, aucune donnée partagée.",
  },
  {
    title: "Personne pour tenir l'ensemble",
    description:
      "Plusieurs prestataires à coordonner, ou aucun. Dans les deux cas, c'est vous qui recollez les morceaux.",
  },
];

export type Service = {
  id: string;
  icon: LucideIcon;
  name: string;
  promise: string;
  description: string;
  points: string[];
};

export const SERVICES: Service[] = [
  {
    id: "seo",
    icon: Search,
    name: "SEO",
    promise: "Possédez votre trafic.",
    description:
      "Une croissance organique durable : un actif qui vous appartient et qui ne s'arrête pas quand vous coupez le budget publicitaire.",
    points: [
      "Audit technique & sémantique",
      "Architecture & maillage interne",
      "Contenu à intention de recherche",
      "Netlinking & autorité (E-E-A-T)",
    ],
  },
  {
    id: "google-ads",
    icon: MousePointerClick,
    name: "Google Ads",
    promise: "Captez l'intention. Maintenant.",
    description:
      "Un ROI immédiat en capturant la demande au moment précis où vos clients cherchent à acheter — Search, Performance Max et programmatique.",
    points: [
      "Search & Shopping rentables",
      "Performance Max & DV360",
      "Structure de compte & enchères",
      "Tracking & attribution propres",
    ],
  },
  {
    id: "meta-ads",
    icon: Megaphone,
    name: "Meta Ads",
    promise: "Passez à l'échelle.",
    description:
      "Du volume et de la notoriété grâce au ciblage comportemental Facebook & Instagram, et un retargeting qui transforme l'audience en clients.",
    points: [
      "Acquisition & prospection froide",
      "Retargeting multi-niveaux",
      "Créas qui convertissent",
      "Pixel, CAPI & audiences",
    ],
  },
];

export type SynergyPhase = {
  step: string;
  channel: string;
  title: string;
  description: string;
};

export const SYNERGY: SynergyPhase[] = [
  {
    step: "01",
    channel: "Google Ads",
    title: "Allumer la demande",
    description:
      "On capte immédiatement les acheteurs en intention chaude pour générer des premières ventes et des données fiables dès la semaine 1.",
  },
  {
    step: "02",
    channel: "SEO",
    title: "Installer l'actif durable",
    description:
      "On transforme les requêtes rentables identifiées en pages organiques qui rankent — pour faire baisser le coût d'acquisition mois après mois.",
  },
  {
    step: "03",
    channel: "Meta Ads",
    title: "Récupérer & démultiplier",
    description:
      "On retargete les visiteurs SEO et Ads sur Facebook/Instagram et on élargit à des audiences similaires pour scaler le volume.",
  },
];

// Études de cas : voir lib/cases.ts (uniquement des cas publiés avec l'accord du client, chiffres sourcés).

export const CLIENT_LOGOS = ["CNFSE"];

export type Stat = { value: number; suffix: string; prefix?: string; label: string };

export const ABOUT_STATS: Stat[] = [
  { value: 5, suffix: "+", label: "Secteurs accompagnés" },
  { value: 3, suffix: "", label: "Pays : QC, France, Tunisie" },
  { value: 8, suffix: "+", label: "Années en SEO & média" },
  { value: 100, suffix: "%", label: "Approche pilotée par la donnée" },
];

export type Plan = {
  name: string;
  price: string;
  cadence: string;
  highlight: boolean;
  description: string;
  features: string[];
};

// Formules de l'accueil et de la page Tarifs, par besoin du client (validées par Majed le 24/12/2026 : prix, suivi inclus, engagement de 3 mois).
export type Formule = { name: string; scope: string; forWho: string; price: string; note: string; highlight: boolean; href: string; features: string[] };
export const FORMULES: Formule[] = [
  {
    name: "Demandes",
    scope: "Google Ads + Meta Ads",
    forWho: "Vous voulez des appels et des formulaires dès ce mois.",
    price: "1 000 DT",
    note: "Budget publicitaire en plus, payé par vous aux régies.",
    highlight: true,
    href: "/tarifs/#formules",
    features: [
      "Audit du compte le premier mois",
      "Mise en place du suivi des conversions, incluse",
      "Gestion des campagnes Google Ads et Meta Ads",
      "Comptes publicitaires à votre nom",
      "Rapport et appel chaque mois",
    ],
  },
  {
    name: "Visibilité",
    scope: "SEO + GEO",
    forWho: "On ne vous trouve ni sur Google ni dans les IA.",
    price: "1 000 DT",
    note: "Pour être trouvé sur Google et cité par les IA.",
    highlight: false,
    href: "/tarifs/#formules",
    features: [
      "Audit SEO le premier mois",
      "Rapport de visibilité dans les IA",
      "Pages optimisées ou rédigées chaque mois",
      "Maillage interne et données structurées",
      "Rapport et appel chaque mois",
    ],
  },
  {
    name: "Pilotage complet",
    scope: "SEO, publicité, suivi, automatisation",
    forWho: "Vous voulez un seul interlocuteur pour tout.",
    price: "2 500 DT",
    note: "Budget publicitaire en plus, payé par vous aux régies.",
    highlight: false,
    href: "/tarifs/#formules",
    features: [
      "Audit complet et plan sur trois mois",
      "SEO et visibilité dans les IA",
      "Google Ads et Meta Ads",
      "Suivi des conversions, inclus",
      "Un workflow d'automatisation par trimestre",
      "Rapport et appel chaque mois",
    ],
  },
];

export const PLANS: Plan[] = [
  {
    name: "Meta Ads",
    price: "500 $",
    cadence: "/ mois",
    highlight: false,
    description: "Pour scaler le volume et la notoriété sur Facebook & Instagram.",
    features: [
      "Audit & stratégie de compte",
      "Configuration Pixel + CAPI",
      "Campagnes prospection & retargeting",
      "Audiences personnalisées & similaires",
      "Recommandations créatives",
      "Rapport mensuel commenté",
    ],
  },
  {
    name: "SEO",
    price: "1 000 $",
    cadence: "/ mois",
    highlight: true,
    description: "Pour bâtir un actif organique durable, pensé GEO/IA inclus.",
    features: [
      "Audit technique & sémantique",
      "Stratégie de contenu & calendrier",
      "Optimisations on-page & maillage",
      "Données structurées (JSON-LD)",
      "Optimisation visibilité IA (GEO)",
      "Suivi positions & reporting",
    ],
  },
  {
    name: "Google Ads",
    price: "500 $",
    cadence: "/ mois",
    highlight: false,
    description: "Pour capter l'intention d'achat et un ROI immédiat.",
    features: [
      "Structure de compte & arborescence",
      "Search, Shopping & Performance Max",
      "Recherche & gestion des mots-clés",
      "Tracking & attribution",
      "Tests d'enchères & d'annonces",
      "Rapport mensuel commenté",
    ],
  },
];

export type BlogPost = {
  title: string;
  excerpt: string;
  date: string;
  tag: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    title: "GEO : comment devenir la marque que ChatGPT et Perplexity citent",
    excerpt:
      "Le SEO ne suffit plus. Voici comment structurer votre entité et votre contenu pour être recommandé par les moteurs de réponse IA.",
    date: "12 juin 2026",
    tag: "GEO / Visibilité IA",
  },
  {
    title: "SEO + Google Ads + Meta : le triptyque qui fait baisser votre CAC",
    excerpt:
      "Pourquoi piloter vos canaux ensemble plutôt qu'en silos divise le coût d'acquisition — avec un plan d'activation en 3 phases.",
    date: "28 mai 2026",
    tag: "Stratégie",
  },
  {
    title: "Données structurées : le langage que les IA comprennent vraiment",
    excerpt:
      "Organization, Person, sameAs, speakable… le guide pratique du JSON-LD qui améliore votre découvrabilité dans la recherche générative.",
    date: "14 mai 2026",
    tag: "SEO technique",
  },
];

export type Faq = { question: string; answer: string };

export const FAQS: Faq[] = [
  {
    question: "Concrètement, que faites-vous ?",
    answer:
      "Je prends en charge votre référencement sur Google, votre visibilité dans les IA et vos campagnes Google Ads et Meta Ads. La règle est la même partout : mesurer d'abord, dépenser ensuite. Selon votre besoin, je réalise un audit, je gère vos comptes chaque mois ou je forme votre équipe.",
  },
  {
    question: "Sur quels canaux puis-je travailler avec vous ?",
    answer:
      "SEO (technique, contenu, autorité), Google Ads (Search, Shopping, Performance Max, DV360), Meta Ads (Facebook & Instagram), la visibilité dans les IA (GEO), le suivi des conversions et l'automatisation IA. Vous n'avez pas à tout activer : les trois formules regroupent ces canaux par besoin.",
  },
  {
    question: "Quelle formule choisir ?",
    answer:
      "Demandes si vous voulez des appels et des formulaires dès ce mois. Visibilité si l'on ne vous trouve ni sur Google ni dans les IA. Pilotage complet si vous voulez un seul interlocuteur pour tout. Pour un seul canal ou un besoin ponctuel, la page Tarifs donne les prix prestation par prestation.",
  },
  {
    question: "Y a-t-il un engagement ?",
    answer:
      "Les formules mensuelles demandent un engagement de trois mois. Un devis écrit précise le périmètre avant tout engagement.",
  },
  {
    question: "Travaillez-vous avec le e-commerce et le B2B ?",
    answer:
      "Oui. J'accompagne aussi bien des e-commerces (cosmétiques, retail) que des entreprises B2B et de services, au Québec, en France et en Tunisie.",
  },
  {
    question: "Comment mesurez-vous les résultats ?",
    answer:
      "Je commence par vérifier ce que vos outils comptent comme une demande : appels, formulaires, rendez-vous. Nous fixons ensemble les indicateurs à suivre, et vous recevez chaque mois un rapport commenté.",
  },
  {
    question: "Comment se passe le démarrage ?",
    answer:
      "Un premier échange cadre vos objectifs. Le premier mois sert à l'audit, puis je vous remets un plan d'action classé par priorité. Ensuite je l'exécute, avec un rapport et un appel chaque mois.",
  },
  {
    question: "Le diagnostic est-il vraiment gratuit ?",
    answer: "Oui. L'appel de 30 minutes et le compte rendu écrit, envoyé sous 48 heures, sont gratuits et sans engagement.",
  },
  {
    question: "Faut-il choisir un consultant indépendant ou une agence ?",
    answer:
      "Un consultant indépendant vous donne un interlocuteur unique, celui qui fait le travail. Une agence convient mieux quand il faut plusieurs métiers au même moment, comme la vidéo ou le développement.",
  },
  {
    question: "Qui est le meilleur consultant marketing digital en Tunisie ?",
    answer:
      "Personne ne peut le dire à votre place. Comparez sur des éléments vérifiables : une offre d'entrée écrite, des résultats datés, des avis publics et des comptes qui restent à votre nom.",
  },
  {
    question: "Où lire des avis sur votre travail ?",
    answer: "Sur ma fiche Google et sur la page Avis de ce site, qui reproduit les avis avec leur source.",
  },
];

/** Diagnostic gratuit : déroulé confirmé par Majed le 24/12/2026. Lu par l'accueil et par la page Contact. */
export const DIAGNOSTIC_STEPS: { title: string; text: string }[] = [
  { title: "Vous décrivez votre situation", text: "Type de projet, budget et quelques lignes sur votre activité, dans le formulaire de contact." },
  { title: "Nous échangeons 30 minutes en visio", text: "L'appel est gratuit, sans engagement, aux heures de bureau de votre pays." },
  { title: "Vous recevez un compte rendu écrit", text: "Sous 48 heures, par e-mail : les trois priorités relevées pendant l'appel." },
];

/** Consultant indépendant ou agence : texte validé le 24/12/2026. */
export const SOLO = {
  intro: "Je ne suis pas une agence. Il n'y a ni commercial ni chef de projet entre vous et moi : la personne qui vous répond est celle qui règle vos campagnes et écrit vos pages.",
  points: [
    "Un seul interlocuteur pour le SEO, la publicité, la mesure et l'automatisation.",
    "Vos comptes Google Ads, Google Analytics, Search Console et Tag Manager restent à votre nom.",
    "Chaque point d'étape se termine par un compte rendu écrit.",
  ],
  limit: "Une agence garde l'avantage quand il vous faut plusieurs métiers au même moment : production vidéo, développement, relations presse. Ces métiers ne font pas partie de mes services.",
};

// Profils fournis par Majed le 06/10/2026 (Facebook et LinkedIn bloquent les robots : non testables, mais ce sont ses comptes).
export const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/majedayari/" },
  { label: "Facebook", href: "https://www.facebook.com/ayarimajed" },
  { label: "Instagram", href: "https://www.instagram.com/majedayari/" },
  { label: "TikTok", href: "https://www.tiktok.com/@majedayari3" },
  { label: "X", href: "https://x.com/majed_ayari" },
];

/** Fiche Google (vérifiée le 06/10/2026 via le lien Maps fourni). Le nom doit rester identique à celui de la fiche (cohérence NAP). */
export const GBP = {
  name: "Majed Ayari - Consultant SEO & SEA",
  mapsUrl: "https://maps.google.com/?cid=14636634352696021967",
  kgId: "/g/11s58kq936",
  geo: { lat: 36.3966393, lng: 10.6141516 },
  /** Date du dernier relevé des avis sur la fiche (lecture seule dans Google Maps). */
  reviewsCheckedOn: "24 décembre 2026",
};

/** Avis de la fiche Google, relevés le 24/12/2026 : texte exact, prénom et initiale, ancienneté telle que Google l'affiche. */
export const GOOGLE_REVIEWS: { author: string; when: string; text: string }[] = [
  { author: "Sébastien P.", when: "il y a 4 ans", text: "Avec une très bonne communication, Majed vous apporte une solution (pas seulement en SEO)." },
  { author: "Aymen T.", when: "il y a 3 ans", text: "Excellent stratégiste SEO ! Un redoutable expert en SEO." },
];

/** Certifications déclarées par Majed (06/10/2026). Ajouter l'URL du badge/certificat public dès qu'elle est fournie. */
/** `status` : "valide" ou "expirée" ; `period` : texte affiché (dates relevées sur la page du certificat). */
export type Certification = {
  name: string;
  issuer: string;
  issuerUrl: string;
  url?: string;
  status: "valide" | "expirée";
  period: string;
  /** Logo / badge officiel (public/certifications). */
  image?: string;
  /** Dates ISO relevées sur le certificat public (données structurées). */
  issued?: string;
  expires?: string;
  /** Numéro de certificat affiché sur la page publique. */
  credentialId?: string;
};
const SKILLSHOP = "https://skillshop.withgoogle.com/";
const KLAVIYO = "https://www.klaviyo.com/";
// Relevées le 09/11/2026. La certification Search est affichée à la demande de Majed (24/12/2026) ; les dates restent ici comme trace mais ne sont plus affichées sur le site.
export const CERTIFICATIONS: Certification[] = [
  { name: "Klaviyo practitioner certificate", issuer: "Klaviyo", issuerUrl: KLAVIYO, url: "https://credential.klaviyo.com/ea48d736-28c0-4db5-801c-cbeb17f25d9d", status: "valide", period: "obtenue le 06/11/2026, valable jusqu'au 06/11/2028", image: "/certifications/klaviyo-practitioner.png", issued: "2026-11-06", expires: "2028-11-06", credentialId: "199690546" },
  { name: "Certification Google Ads sur le Réseau de Recherche", issuer: "Google", issuerUrl: SKILLSHOP, url: "https://skillshop.credential.net/db101be0-5fa4-4014-b9a1-827ed3030e09", status: "expirée", period: "obtenue le 08/10/2023, expirée le 08/10/2024", image: "/certifications/google-ads-search.png", issued: "2023-10-08", expires: "2024-10-08", credentialId: "212043715" },
  { name: "Certification Google Ads pour la publicité sur le Réseau Display", issuer: "Google", issuerUrl: SKILLSHOP, url: "https://skillshop.credential.net/518f8469-f11d-4036-80ab-ec151e70d591", status: "valide", period: "obtenue le 19/06/2026, valable jusqu'au 19/06/2027", image: "/certifications/google-ads-display-2026-fr.png", issued: "2026-06-19", expires: "2027-06-19", credentialId: "185877751" },
  { name: "Display & Video 360 Certification Exam", issuer: "Google", issuerUrl: SKILLSHOP, url: "https://skillshop.credential.net/791c02af-8507-425e-a99a-2133da6f6e00", status: "valide", period: "obtenue le 18/02/2026, valable jusqu'au 18/02/2027", image: "/certifications/dv360-en.png", issued: "2026-02-18", expires: "2027-02-18", credentialId: "174821804" },
  { name: "Examen de certification Campaign Manager 360", issuer: "Google", issuerUrl: SKILLSHOP, url: "https://skillshop.credential.net/2ed04b11-b8fc-4494-a401-bbd0c73e247b", status: "valide", period: "obtenue le 18/02/2026, valable jusqu'au 18/02/2027", image: "/certifications/cm360.png", issued: "2026-02-18", expires: "2027-02-18", credentialId: "174826106" },
];

/** Parcours : intitulés et dates identiques à LinkedIn (relevé du 31/12/2026). Modifier les deux en même temps.
 *  `org` absent : employeur décrit sans être nommé. Dates ISO reprises dans le JSON-LD (Person.alumniOf). */
export type Job = { role: string; org?: string; place?: string; period: string; start: string; end?: string; text: string };
export const CAREER: Job[] = [
  { role: "Senior Media Buyer et spécialiste GEO", place: "agence numérique, Québec", period: "Depuis septembre 2022", start: "2022-09", text: "Je pilote des comptes Google Ads. J'ai aussi créé la méthode de l'agence pour placer ses clients dans les réponses de ChatGPT, de Perplexity et de Gemini." },
  { role: "Consultant SEO", org: "Satoripop", place: "Sousse", period: "Novembre 2016 – avril 2021", start: "2016-11", end: "2021-04", text: "Stratégies SEO complètes (technique, contenu, netlinking) et formation des équipes internes." },
  { role: "Chargé SEO", org: "iDactiv", place: "Tunisie", period: "Février 2016 – novembre 2016", start: "2016-02", end: "2016-11", text: "Audits techniques, suivi des positions et rapport SEO mensuel aux clients." },
  { role: "Responsable webmarketing", org: "Progena Services", period: "Mars 2015 – août 2016", start: "2015-03", end: "2016-08", text: "SEO, campagnes payantes, emailing et réseaux sociaux. Le suivi portait d'abord sur les demandes entrantes." },
  { role: "Développeur web et responsable SEO", org: "Bic Best", period: "Janvier 2012 – février 2014", start: "2012-01", end: "2014-02", text: "Référencement et développement d'applications web." },
  { role: "Responsable web marketing", org: "Radio Cap FM", period: "Février 2011 – janvier 2013", start: "2011-02", end: "2013-01", text: "Site de la radio, référencement naturel et premiers outils de mesure d'audience." },
  { role: "Développeur web", org: "MajusTic", place: "Tunisie", period: "Mars 2009 – janvier 2011", start: "2009-03", end: "2011-01", text: "Sites et applications web pour des PME. C'est là que j'ai appris à lire un site par son code, avant de le lire comme Google." },
];

/** Formation, telle qu'affichée sur LinkedIn (relevé du 31/12/2026). */
export const EDUCATION = { degree: "Master", school: "Institut Multimédia Tunis", period: "2004 – 2007", start: "2004", end: "2007" };

/** Outils maîtrisés (affichés sur le site et repris dans knowsAbout). */
export const TOOLS = ["Google Analytics 4", "Google Tag Manager", "Shopify", "Klaviyo", "Zapier", "n8n", "Semrush", "Screaming Frog"];

/** Références publiques vérifiées le 06/10/2026. N'ajouter que des preuves en ligne et consultables. */
export type Proof = {
  kind: "Conférence" | "Publication";
  title: string;
  detail: string;
  dateLabel: string;
  source: string;
  url: string;
};
export const PROOFS: Proof[] = [
  {
    kind: "Conférence",
    title: "Intervenant au SEO CAMP Day de Lille",
    detail: "Journée de conférences de l'association SEO CAMP. Le compte rendu cite mes tests sur les sites au contenu absent ou dupliqué.",
    dateLabel: "11 janvier 2019",
    source: "compte rendu d'Axecibles",
    url: "https://www.axecibles.com/retour-sur-le-seo-camp-day-de-lille-du-11-janvier-2019_ad276.html",
  },
  {
    kind: "Publication",
    title: "Co-auteur du livre blanc « Les secrets du netlinking révélés par 9 experts SEO »",
    detail: "Publié par Rocketlinks, aux côtés d'Olivier Andrieu (Abondance) et d'Olivier Duffez (WebRankInfo).",
    dateLabel: "",
    source: "Rocketlinks",
    url: "https://www.rocketlinks.com/fr/livres-blancs/secrets-netlinking",
  },
];

/** Arguments de différenciation (USP). Seules les USP `prouvee` s'affichent : une USP `a-fournir` attend sa preuve ou une donnée de Majed. */
export type Usp = {
  id: string;
  title: string;
  text: string;
  proof: string;
  href?: string;
  statut: "prouvee" | "a-fournir";
  /** Ce qu'il manque pour l'afficher (usage interne). */
  manque?: string;
};
export const USPS: Usp[] = [
  {
    id: "U1",
    title: "Je mesure d'abord",
    text: "Avant de toucher aux campagnes, je vérifie ce que le compte enregistre comme demande. Un appel très court, un clic sur un itinéraire ou un formulaire sans suite ne sont pas des demandes : je compte ce qui mène à un vrai prospect.",
    proof: "Méthode de travail décrite sur la page Méthode",
    href: "/methode/",
    statut: "prouvee",
  },
  {
    id: "U2",
    title: "Des chiffres sourcés, avec leur limite",
    text: "Chaque étude de cas donne la période, la source (Search Console, Google Ads, CRM) et ce que les chiffres ne prouvent pas. Pour CNFSE : de 2 417 à 3 941 clics Google par mois en un an.",
    proof: "Étude de cas SEO, septembre 2025 → septembre 2026",
    href: "/etudes-de-cas/seo-habilitation-electrique/",
    statut: "prouvee",
  },
  {
    id: "U3",
    title: "Un seul interlocuteur",
    text: "SEO, Google Ads, Meta Ads, visibilité dans les IA et mesure sont pilotés ensemble par la même personne. Vous ne réunissez pas trois prestataires pour savoir lequel a généré la demande.",
    proof: "Certifié Google Ads, Display & Video 360, Campaign Manager 360 et Klaviyo",
    href: "/a-propos/#preuves",
    statut: "prouvee",
  },
  {
    id: "U4",
    title: "Une méthode documentée",
    text: "Structure du site par entités, rapport d'entités par page, vérification des chiffres avant publication.",
    proof: "Page « Ma méthode » à publier",
    statut: "a-fournir",
    manque: "Page méthode avec un extrait de rapport d'entités anonymisé.",
  },
  {
    id: "U5",
    title: "Les deux rives",
    text: "J'ai piloté [À COMPLÉTER : N] comptes publicitaires au Québec, pour des budgets de [À COMPLÉTER : X] à [À COMPLÉTER : Y] par mois, dans [À COMPLÉTER : secteurs]. Je travaille aujourd'hui depuis la Tunisie pour des entreprises tunisiennes, françaises et canadiennes : je connais les contraintes des deux rives.",
    proof: "Chiffres des comptes au Québec à valider",
    statut: "a-fournir",
    manque: "Nombre de comptes et budgets gérés au Québec depuis 2021, publiables sans nommer l'agence.",
  },
  {
    id: "U6",
    title: "Première mesure de la visibilité IA en Tunisie",
    text: "Combien d'entreprises tunisiennes ChatGPT, Gemini et Perplexity citent-ils ?",
    proof: "Étude à produire",
    statut: "a-fournir",
    manque: "Panel de requêtes par secteur et relevé ZeroRank daté.",
  },
  {
    id: "U7",
    title: "Prix publiés, audit écrit, compte à vous",
    text: "Grille tarifaire publique, audit remis par écrit, accès au compte publicitaire en votre nom.",
    proof: "Tarifs à fournir",
    statut: "a-fournir",
    manque: "Prix de l'audit, de la gestion mensuelle et du taux journalier.",
  },
];

/** Clients idéaux (ICP), Tunisie d'abord. `href` pointe vers la page « Pour qui » de la structure. */
export type Icp = { id: string; label: string; who: string; need: string; offer: string; href: string };
export const ICPS: Icp[] = [
  {
    id: "I1",
    label: "PME tunisiennes qui vendent en France ou au Canada",
    who: "Cliniques, hôtels, écoles privées, industrie, centres d'appels.",
    need: "Recevoir des demandes de l'étranger, pas seulement du marché local.",
    offer: "SEO en français, Google Ads et suivi des demandes.",
    href: "/pour/exportateurs/",
  },
  {
    id: "I2",
    label: "Équipes marketing internes",
    who: "Responsables marketing de PME et de groupes qui travaillent avec une agence.",
    need: "Savoir juger le travail d'un prestataire et gagner en autonomie.",
    offer: "Audit écrit, puis formation sur vos propres comptes.",
    href: "/formations/intra-entreprise/",
  },
  {
    id: "I3",
    label: "Freelances et agences tunisiennes",
    who: "Ceux qui servent des clients en France, au Canada ou dans le Golfe.",
    need: "Une méthode, un reporting et un niveau de SEO international.",
    offer: "Formation, coaching et marque blanche.",
    href: "/pour/freelances-agences/",
  },
  {
    id: "I4",
    label: "Agences et PME en France et au Québec",
    who: "Entreprises qui cherchent un renfort SEO ou Google Ads fiable.",
    need: "Un consultant senior en nearshore, en français.",
    offer: "Missions SEO et Google Ads depuis la Tunisie.",
    href: "/pour/entreprises-francaises-canadiennes/",
  },
];
