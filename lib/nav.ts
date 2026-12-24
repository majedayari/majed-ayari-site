// Menu principal (LinkGroup « Menu principal » du XLSX). Fichier sans dépendance : importé par le Header client.
export const NAV = [
  { label: "Services", url: "/services/" },
  { label: "Formations", url: "/formations/" },
  { label: "Pour qui", url: "/pour/" },
  { label: "Études de cas", url: "/etudes-de-cas/" },
  { label: "Tunisie", url: "/tunisie/" },
  { label: "Ressources", url: "/ressources/" },
  { label: "Tarifs", url: "/tarifs/" },
  { label: "À propos", url: "/a-propos/" },
];

/** Icône du menu : nom d'un pictogramme lucide, résolu dans components/Header.tsx. */
export type MenuIcon = "home" | "briefcase" | "star" | "pencil" | "school" | "user";
export type MenuItem = { label: string; url: string; icon: MenuIcon; children?: { label: string; url: string }[] };

/** Barre de navigation : six entrées à icône. Les huit liens de NAV restent tous accessibles (en entrée ou en sous-menu). */
export const MENU: MenuItem[] = [
  { label: "Accueil", url: "/", icon: "home" },
  {
    label: "Services", url: "/services/", icon: "briefcase",
    children: [
      { label: "Tous les services", url: "/services/" },
      { label: "SEO", url: "/services/seo/" },
      { label: "Référencement IA (GEO)", url: "/services/geo/" },
      { label: "Google Ads", url: "/services/google-ads/" },
      { label: "Meta Ads", url: "/services/meta-ads/" },
      { label: "Mesure des conversions", url: "/services/mesure-conversions/" },
      { label: "Automatisation n8n + IA", url: "/services/automatisation-n8n/" },
      { label: "Pour qui", url: "/pour/" },
      { label: "Tarifs", url: "/tarifs/" },
    ],
  },
  { label: "Études de cas", url: "/etudes-de-cas/", icon: "star" },
  {
    label: "Ressources", url: "/ressources/", icon: "pencil",
    children: [
      { label: "Toutes les ressources", url: "/ressources/" },
      { label: "Guide GEO", url: "/ressources/geo/" },
      { label: "Guide Google Ads", url: "/ressources/google-ads/" },
      { label: "Modèles gratuits", url: "/outils/modeles/" },
      { label: "Diagnostic visibilité IA", url: "/outils/diagnostic-visibilite-ia/" },
    ],
  },
  { label: "Formations", url: "/formations/", icon: "school" },
  {
    label: "À propos", url: "/a-propos/", icon: "user",
    children: [
      { label: "Mon parcours", url: "/a-propos/" },
      { label: "Ma méthode", url: "/methode/" },
      { label: "Tunisie", url: "/tunisie/" },
      { label: "Avis", url: "/avis/" },
    ],
  },
];
