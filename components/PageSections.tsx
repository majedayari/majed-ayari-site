import { ArrowRight } from "lucide-react";
import type { Block, PageContent } from "@/lib/pageContent";
import { USPS } from "@/lib/data";
import { Money } from "@/components/Money";
import { Reviews } from "@/components/Reviews";

const MARKER = /(\[À (?:COMPLÉTER|CONFIRMER)[^\]]*\])/g;

/** Texte avec les marqueurs « [À COMPLÉTER …] » surlignés (visibles seulement tant que la page n'est pas publiée). */
function Txt({ text }: { text: string }) {
  return (
    <>
      {text.split(MARKER).map((part, i) =>
        i % 2 === 1 ? ( // split avec groupe capturant : les indices impairs sont les marqueurs
          <mark key={i} className="bg-amber-200 px-1 text-amber-950">{part}</mark>
        ) : (
          <span key={i}><Money text={part} /></span>
        ),
      )}
    </>
  );
}

const CELL_LINK = /\[([^\]]+)\]\(((?:\/|https:\/\/)[^)\s]*)\)/;

/** Cellule de tableau : texte simple, ou texte avec un lien écrit « [texte](/url/) ». Un lien externe de tableau (prestataire cité) est en nofollow. */
function Cell({ text }: { text: string }) {
  const m = text.match(CELL_LINK);
  if (!m) return <Txt text={text} />;
  const i = m.index ?? 0;
  return <><Txt text={text.slice(0, i)} /><a href={m[2]} {...(m[2].startsWith("https://") && { rel: "nofollow noopener" })} className="font-medium text-accent">{m[1]}</a><Txt text={text.slice(i + m[0].length)} /></>;
}

export function BlockView({ b }: { b: Block }) {
  switch (b.type) {
    case "p":
      return <p className="mt-4 leading-relaxed text-muted"><Txt text={b.text} /></p>;
    case "list":
      return (
        <ul className="ticks mt-5 list-none p-0 leading-relaxed text-ink">
          {b.items.map((t) => <li key={t}><Txt text={t} /></li>)}
        </ul>
      );
    case "steps":
      return (
        <ol className="mt-6 space-y-4">
          {b.items.map((s, i) => (
            <li key={s.title} className="flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-accent font-display text-sm font-extrabold text-white">{i + 1}</span>
              <p className="leading-relaxed text-muted"><span className="font-semibold text-ink">{s.title}.</span> <Txt text={s.text} /></p>
            </li>
          ))}
        </ol>
      );
    case "table":
      return (
        <div className="mt-6 overflow-x-auto border border-ink/20">
          <table className={`w-full text-left text-sm ${b.head.length > 2 ? "min-w-[32rem]" : ""}`}>
            <thead className="bg-cream">
              <tr>{b.head.map((h, i) => <th key={i} scope="col" className="mono px-4 py-3 text-muted"><Money text={h} /></th>)}</tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i} className="border-t border-ink/15 align-top">
                  {r.map((c, j) => (
                    <td key={j} className={`px-4 py-3 leading-relaxed ${j === 0 ? "font-semibold text-ink" : "text-muted"}`}><Cell text={c} /></td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "figure":
      return (
        <figure className="mt-6 border border-ink/20">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={b.src} alt={b.alt} width={b.width} height={b.height} loading="lazy" decoding="async" className="block h-auto w-full" />
          {b.caption ? <figcaption className="mono border-t border-ink/15 px-4 py-3 text-xs text-muted">{b.caption}</figcaption> : null}
        </figure>
      );
    case "reviews":
      return <Reviews />;
    case "link":
      return (
        <p className="mt-5">
          <a href={b.href} className="golink">
            {b.text} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </p>
      );
  }
}

/** Pastille « Ce qui me distingue » : affichée seulement si l'USP reliée est prouvée (statut dans lib/data.ts). */
function UspChip({ id }: { id?: string }) {
  const u = id ? USPS.find((x) => x.id === id && x.statut === "prouvee") : undefined;
  if (!u) return null;
  return (
    <p className="mt-3">
      <a href={u.href ?? "/a-propos/"} className="mono inline-flex items-center gap-1.5 border border-accent px-2.5 py-1 text-accent no-underline hover:bg-accent hover:text-white">
        Ce qui me distingue : {u.title}
      </a>
    </p>
  );
}

/** Accordéon de questions : même composant visuel sur l'accueil et sur les pages internes. */
export function FaqList({ items, open = false }: { items: { q: string; a: string }[]; open?: boolean }) {
  return (
    <div className="acc acc--faq">
      {items.map((f, i) => (
        <details key={f.q} open={open && i === 0}>
          <summary>
            <h3>{f.q}</h3>
            <span className="pm" aria-hidden="true" />
          </summary>
          <div className="acc__b"><p><Txt text={f.a} /></p></div>
        </details>
      ))}
    </div>
  );
}

/** Corps des pages services et formations : réponse directe, sections, FAQ, appel à l'action. */
export function PageSections({ content }: { content: PageContent }) {
  return (
    <div className="max-w-4xl">
      <p className="answer"><Txt text={content.answer} /></p>
      {content.published && (
        <p className="mono mt-4 text-xs text-muted">
          Par <a href="/a-propos/" rel="author" className="text-accent">Majed Ayari</a>, publié le{" "}
          <time dateTime={content.published}>
            {new Date(`${content.published}T12:00:00Z`).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}
          </time>
        </p>
      )}

      {content.sections.map((s) => (
        <section key={s.id} aria-labelledby={s.id} className="mt-14">
          <h2 id={s.id}>{s.h2}</h2>
          <UspChip id={s.usp} />
          {s.blocks.map((b, i) => <BlockView key={i} b={b} />)}
        </section>
      ))}

      {content.faq.length > 0 && (
      <section aria-labelledby="faq" className="mt-16">
        <h2 id="faq" className="mb-6">Questions fréquentes</h2>
        <FaqList items={content.faq} />
      </section>
      )}

      <section className="cta-box on-a">
        <h2>{content.cta.title}</h2>
        <p>{content.cta.text}</p>
        <a href="/contact/" className="btn btn--dark">
          {content.cta.label}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </section>
    </div>
  );
}
