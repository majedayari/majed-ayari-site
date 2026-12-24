import { Fragment, type ReactNode } from "react";
import { CURRENCY_NOTE_RE, PRICE_RE, toNumber } from "@/lib/currency";

/** Entoure chaque montant en dinars d'un repère lu par CurrencySwitch. Le HTML servi reste en DT. */
function prices(text: string, key: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(PRICE_RE)) {
    const i = m.index ?? 0;
    if (i > last) out.push(text.slice(last, i));
    const min = toNumber(m[1]);
    out.push(
      <span key={`${key}-${i}`} data-price="" data-min={min} data-max={m[2] ? toNumber(m[2]) : min}>{m[0]}</span>,
    );
    last = i + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/**
 * Texte de contenu avec ses prix repérés. Les phrases qui annoncent « prix affichés en dinars »
 * et la mention « (DT) » des en-têtes de tableau portent data-only="TND" : masquées quand la devise change.
 */
export function Money({ text }: { text: string }) {
  const parts = text.split(/(?<=[.;]) /);
  return (
    <>
      {parts.map((s, i) => {
        const sep = i < parts.length - 1 ? " " : "";
        if (CURRENCY_NOTE_RE.test(s)) return <span key={i} data-only="TND">{prices(s, String(i))}{sep}</span>;
        const m = s.match(/^(.*?)( \((?:en )?DT\))$/);
        if (m) return <Fragment key={i}>{m[1]}<span data-only="TND">{m[2]}</span>{sep}</Fragment>;
        return <Fragment key={i}>{prices(s, String(i))}{sep}</Fragment>;
      })}
    </>
  );
}
