import { getCase } from "@/lib/cases";
import { getContent } from "@/lib/pageContent";
import type { SitePage } from "@/lib/structure";

const MAX = 160;

/** Descriptions écrites à la main pour les pages publiées sans contenu dans pageContent.ts. Faits tirés de lib/data.ts. */
const MANUAL: Record<string, string> = {
  H02: "Majed Ayari, consultant SEO et Google Ads à Hammamet : sept postes datés depuis 2009, SEO CAMP Day de Lille, livre blanc Rocketlinks et badges vérifiables.",
  C00: "Études de cas de Majed Ayari : résultats mesurés dans la Search Console et Google Ads, avec la période, les sources et les limites de chaque cas.",
};

/** Coupe à la dernière phrase entière qui tient dans la limite, sinon au dernier mot, avec des points de suspension. */
export function clip(text: string, max = MAX): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const head = t.slice(0, max + 1);
  const stop = Math.max(head.lastIndexOf(". "), head.lastIndexOf(" ? "), head.lastIndexOf(" ! "));
  if (stop >= 70) return head.slice(0, stop + 1).trim();
  return head.slice(0, head.lastIndexOf(" ", max - 1)).replace(/[ ,;:]+$/, "") + "…";
}

/** Méta description propre à chaque page : champ `meta`, sinon réponse directe, résumé du cas, texte manuel, puis H1. */
export function metaDescription(page: SitePage): string {
  const content = getContent(page.id);
  if (content?.meta) return clip(content.meta);
  if (content?.answer) return clip(content.answer);
  const cs = getCase(page.id);
  if (cs?.summary) return clip(cs.summary);
  return clip(MANUAL[page.id] ?? page.h1);
}
