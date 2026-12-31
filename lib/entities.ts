/**
 * Entités reliées à Wikidata et à Wikipédia, pour les propriétés about, mentions, knowsAbout et areaServed.
 * Identifiants et titres de pages vérifiés un par un dans l'API Wikidata le 24/12/2026.
 * Une entité absente de cette table est balisée par son nom seul, sans lien : ne jamais deviner un identifiant.
 */
type Entity = { name: string; q: string; fr?: string; en?: string; aliases?: string[] };

const LIST: Entity[] = [
  { name: "Optimisation pour les moteurs de recherche (SEO)", q: "Q180711", fr: "Optimisation pour les moteurs de recherche", aliases: ["seo", "search engine optimization"] },
  { name: "Optimisation pour les moteurs génératifs (GEO)", q: "Q134083964", fr: "Optimisation pour les moteurs génératifs", aliases: ["geo", "generative engine optimization"] },
  { name: "Google Ads", q: "Q271982", fr: "Google Ads" },
  { name: "Google Shopping", q: "Q1433417", fr: "Google Shopping" },
  { name: "Microsoft Advertising", q: "Q3050191", fr: "Microsoft Advertising", aliases: ["bing ads"] },
  { name: "Publicité en ligne", q: "Q624902", fr: "Publicité en ligne" },
  { name: "Marketing numérique", q: "Q1323528", fr: "Marketing numérique", aliases: ["marketing digital"] },
  { name: "Suivi des conversions", q: "Q1129450", en: "Conversion tracking", aliases: ["conversion tracking"] },
  { name: "Netlinking", q: "Q1569371", fr: "Netlinking" },
  { name: "Génération de leads", q: "Q1583910", fr: "Génération de leads" },
  { name: "Marketing automation", q: "Q17103526", fr: "Marketing automation" },
  { name: "Workflow", q: "Q627335", fr: "Workflow" },
  { name: "Intelligence artificielle", q: "Q11660", fr: "Intelligence artificielle" },
  { name: "Intelligence artificielle générative", q: "Q117246174", fr: "Intelligence artificielle générative" },
  { name: "Grand modèle de langage", q: "Q115305900", fr: "Grand modèle de langage" },
  { name: "ChatGPT", q: "Q115564437", fr: "ChatGPT" },
  { name: "Perplexity AI", q: "Q124333951", fr: "Perplexity AI", aliases: ["perplexity"] },
  { name: "Microsoft Copilot", q: "Q116793893", fr: "Microsoft Copilot" },
  { name: "Aperçus IA de Google (AI Overviews)", q: "Q131861047", fr: "Aperçus IA", aliases: ["google ai overviews", "ai overviews"] },
  { name: "Mode IA de Google (AI Mode)", q: "Q135474941", fr: "Mode IA", aliases: ["google ai mode", "ai mode"] },
  { name: "llms.txt", q: "Q133958690", en: "Llms.txt" },
  { name: "n8n", q: "Q130305687", fr: "N8n" },
  { name: "Zapier", q: "Q27150165", fr: "Zapier" },
  { name: "HubSpot", q: "Q5926631", fr: "HubSpot" },
  { name: "WhatsApp", q: "Q1049511", fr: "WhatsApp" },
  { name: "Google Analytics", q: "Q220577", fr: "Google Analytics", aliases: ["google analytics 4", "ga4"] },
  { name: "Google Tag Manager", q: "Q11775280", fr: "Google Tag Manager" },
  { name: "Google Search Console", q: "Q328216", fr: "Google Search Console" },
  { name: "Shopify", q: "Q7501150", fr: "Shopify" },
  { name: "Klaviyo", q: "Q106631196", fr: "Klaviyo" },
  { name: "Semrush", q: "Q48818116", fr: "Semrush" },
  { name: "Google", q: "Q95", fr: "Google" },
  { name: "Tunisie", q: "Q948", fr: "Tunisie" },
  { name: "France", q: "Q142", fr: "France" },
  { name: "Canada", q: "Q16", fr: "Canada" },
  { name: "Québec", q: "Q176", fr: "Québec" },
  { name: "Hammamet", q: "Q339535", fr: "Hammamet" },
];

/** Entités sans fiche Wikidata vérifiée : site officiel, contrôlé le 31/12/2026. SEO CAMP est devenu la FePSeM en décembre 2023 (fepsem.org/manifeste/). */
const OFFICIAL: Record<string, string> = {
  "seo camp": "https://fepsem.org/",
  rocketlinks: "https://www.rocketlinks.com/",
  satoripop: "https://www.satoripop.com/",
  "google skillshop": "https://skillshop.withgoogle.com/",
  "display & video 360": "https://marketingplatform.google.com/about/display-video-360/",
};

const key = (s: string) => s.trim().toLowerCase();
const INDEX = new Map<string, Entity>();
for (const e of LIST) {
  INDEX.set(key(e.name), e);
  for (const a of e.aliases ?? []) INDEX.set(key(a), e);
  if (e.fr) INDEX.set(key(e.fr), e);
}

const wiki = (lang: "fr" | "en", title: string) => `https://${lang}.wikipedia.org/wiki/${encodeURI(title.replace(/ /g, "_"))}`;

/** Liens sameAs d'une entité connue : Wikidata puis Wikipédia (français si la page existe, sinon anglais). */
export function sameAsOf(label: string): string[] | undefined {
  const e = INDEX.get(key(label.replace(/\s*\(Q\d+\)\s*$/, "")));
  if (!e) {
    const site = OFFICIAL[key(label)];
    return site ? [site] : undefined;
  }
  return [`https://www.wikidata.org/wiki/${e.q}`, ...(e.fr ? [wiki("fr", e.fr)] : e.en ? [wiki("en", e.en)] : [])];
}

/** Nœud schema.org d'une entité : avec sameAs si elle est dans la table, par son nom seul sinon. */
export function thing(label: string, type = "Thing") {
  const clean = label.replace(/\s*\(Q\d+\)\s*$/, "").trim();
  const e = INDEX.get(key(clean));
  const sameAs = sameAsOf(clean);
  return { "@type": type, name: e?.name ?? clean, ...(sameAs && { sameAs }) };
}
