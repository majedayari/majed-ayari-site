import { FORMULES, SITE } from "@/lib/data";
import { getContent } from "@/lib/pageContent";

/**
 * Offres balisées : tout vient de la page Tarifs (lib/pageContent.ts, H04) et de FORMULES. Aucun prix saisi ici.
 * Les prix du site sont en dinars tunisiens (TND), hors taxes.
 */
const TARIFS = `${SITE.url}/tarifs/`;

/** Ligne de la grille tarifaire → page de service qui porte l'offre. */
const ROW_TO_PAGE: Record<string, string> = {
  "Audit SEO": "S11",
  "Audit de compte Google Ads": "S31",
  "Audit de visibilité IA (GEO)": "S21",
  "Accompagnement SEO mensuel": "S10",
  "Gestion Google Ads mensuelle": "S30",
  "Gestion Meta Ads mensuelle": "S40",
  "Suivi des conversions (mise en place)": "S50",
  "Automatisation IA (par workflow)": "S60",
};

/** « 600 à 2 000 DT par mois » → { min: 600, max: 2000, unit: "MON" } ; « Sur devis » → undefined. */
function parsePrice(text: string) {
  const nums = (text.match(/\d[\d\s\u00a0\u202f]*/g) ?? []).map((n) => Number(n.replace(/\D/g, ""))).filter((n) => n > 0);
  if (!nums.length || !/DT/.test(text)) return undefined;
  const unit = /par mois/.test(text) ? { unitCode: "MON", unitText: "mois" } : /par jour/.test(text) ? { unitCode: "DAY", unitText: "jour" } : undefined;
  return { min: nums[0], max: nums[nums.length - 1], unit };
}

function offer(name: string, priceText: string, anchor: string, description?: string) {
  const p = parsePrice(priceText);
  if (!p) return undefined;
  const single = p.min === p.max;
  return {
    "@type": "Offer",
    name,
    ...(description && { description }),
    url: `${TARIFS}#${anchor}`,
    priceCurrency: "TND",
    ...(single && { price: p.min }),
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      priceCurrency: "TND",
      ...(single ? { price: p.min } : { minPrice: p.min, maxPrice: p.max }),
      ...(p.unit && { unitCode: p.unit.unitCode, unitText: p.unit.unitText }),
      valueAddedTaxIncluded: false,
    },
    seller: { "@id": `${SITE.url}/#majed-ayari` },
  };
}

const rowsOf = (sectionId: string): string[][] =>
  (getContent("H04")?.sections.find((s) => s.id === sectionId)?.blocks ?? []).flatMap((b) => (b.type === "table" ? b.rows : []));

const defined = <T,>(x: T | undefined): x is T => x !== undefined;

/** Offre(s) de la grille tarifaire rattachée(s) à une page de service. */
export function offersOfPage(pageId: string) {
  return rowsOf("grille")
    .filter((r) => ROW_TO_PAGE[r[0]] === pageId)
    .map((r) => offer(r[0], r[r.length - 1], "grille"))
    .filter(defined);
}

/** Les trois formules mensuelles (FORMULES). */
export function formuleOffers() {
  return FORMULES.map((f) => offer(`Formule ${f.name}`, `${f.price} par mois`, "formules", `${f.scope}. ${f.forWho}`)).filter(defined);
}

/** Catalogue complet de la page Tarifs : formules, grille par prestation, formations à prix affiché. */
export function offerCatalog() {
  const list = (name: string, items: object[]) => ({ "@type": "OfferCatalog", name, itemListElement: items });
  return {
    "@type": "OfferCatalog",
    "@id": `${TARIFS}#catalogue`,
    name: "Tarifs 2026",
    url: TARIFS,
    itemListElement: [
      list("Formules mensuelles", formuleOffers()),
      list("Grille tarifaire, prestation par prestation", rowsOf("grille").map((r) => offer(r[0], r[r.length - 1], "grille")).filter(defined)),
      list("Formations", rowsOf("formations").map((r) => offer(r[0], r[r.length - 1], "formations")).filter(defined)),
    ],
  };
}
