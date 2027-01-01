/**
 * Devise affichée selon le pays du visiteur. Les prix du site sont saisis en dinars (DT) ;
 * les montants en euros et en dollars canadiens ne viennent que de convert(), jamais d'une saisie.
 * Taux fixes validés par Majed le 24/12/2026 (1 000 DT = 300 € ; 1 000 DT = 500 $ CA), arrondi à la dizaine.
 */
export type Currency = "TND" | "EUR" | "CAD";

export const RATES: Record<Exclude<Currency, "TND">, number> = { EUR: 0.3, CAD: 0.5 };

/** Europe : Union européenne, AELE, Royaume-Uni et micro-États. */
const EUROPE = "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE GB CH NO IS LI MC AD SM VA".split(" ");
const NORTH_AMERICA = ["CA", "US"];

/** Tout pays hors Europe, Canada et États-Unis garde le dinar, comme un échec de détection. */
export function currencyOf(country: string | null | undefined): Currency {
  const c = (country ?? "").toUpperCase();
  if (EUROPE.includes(c)) return "EUR";
  if (NORTH_AMERICA.includes(c)) return "CAD";
  return "TND";
}

export function convert(dt: number, cur: Exclude<Currency, "TND">): number {
  return Math.round((dt * RATES[cur]) / 10) * 10;
}

const SYMBOL: Record<Exclude<Currency, "TND">, string> = { EUR: "€", CAD: "$ CA" };
const nf = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");

/** « 180 à 600 € », « 500 $ CA ». */
export function formatPrice(min: number, max: number, cur: Exclude<Currency, "TND">): string {
  const a = convert(min, cur);
  const b = convert(max, cur);
  return `${a === b ? nf(a) : `${nf(a)} à ${nf(b)}`}\u00a0${SYMBOL[cur]}`;
}

/** Un montant en dinars dans un texte : « 600 à 2 000 DT », « 500 DT ». Groupes : minimum, maximum éventuel. Un montant à virgule (« 3,15 DT ») n'est pas un prix : jamais converti. */
export const PRICE_RE = /(?<![\d,.])(\d{1,3}(?:[ \u00a0\u202f]\d{3})*|\d+)(?:[ \u00a0\u202f]à[ \u00a0\u202f](\d{1,3}(?:[ \u00a0\u202f]\d{3})*|\d+))?[ \u00a0\u202f]DT\b/g;

/** Phrase qui annonce la devise d'affichage : vraie seulement quand les prix sont montrés en dinars. */
export const CURRENCY_NOTE_RE = /(?:affich|fix)[^ ]* en (?:dinars|DT)|sont en dinars/;

export const toNumber = (s: string) => Number(s.replace(/\D/g, ""));
