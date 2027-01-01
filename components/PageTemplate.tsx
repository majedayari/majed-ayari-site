import { backlinksOf, breadcrumbsOf, contextualLinks, hubItems, isPublished, PERSONAS, type SitePage } from "@/lib/structure";
import { Money } from "@/components/Money";
import { assertNoPlaceholders, getContent } from "@/lib/pageContent";
import { PageSections } from "@/components/PageSections";
import { Differentiators } from "@/components/Differentiators";
import { pageJsonLd } from "@/lib/jsonld";
import { QuoteForm } from "@/components/QuoteForm";
import { TunisiaNote } from "@/components/TunisiaNote";
import { Proofs } from "@/components/Proofs";
import { CaseStudyContent } from "@/components/CaseStudyContent";
import { ProfileContent } from "@/components/ProfileContent";
import { getCase } from "@/lib/cases";

const SHOW_BRIEF = process.env.NODE_ENV === "development";

/** Gabarit commun : fil d'Ariane, H1, pages filles (hubs), maillage contextuel, JSON-LD.
 *  En `npm run dev`, un encadré « brief seovoc » rappelle la cible de la page (jamais dans le build). */
export function PageTemplate({ page }: { page: SitePage }) {
  const crumbs = breadcrumbsOf(page.url);
  const children = hubItems(page);
  const related = contextualLinks(page);
  const linked = backlinksOf(page);
  const isContact = page.id === "H05";
  const cs = getCase(page.id);
  const content = getContent(page.id);
  // Page publiée : plus aucun champ « À COMPLÉTER » toléré. Squelette : contenu visible en dev seulement.
  if (content && isPublished(page)) assertNoPlaceholders(page.id);
  const showContent = !!content && (isPublished(page) || SHOW_BRIEF);

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd(page)) }} />

      <section className="pagehead">
        <div className="container">
          <nav aria-label="Fil d'Ariane">
            <ol className="crumbs">
              {crumbs.map((c, i) => (
                <li key={c.url}>
                  {i < crumbs.length - 1 ? (
                    <a href={c.url}>{c.label}</a>
                  ) : (
                    <span aria-current="page">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <h1><Money text={page.h1} /></h1>
          {!isContact && page.cluster !== "Légal" && (
            <div className="actions">
              <a href="/contact/" className="btn btn--primary">Réserver un diagnostic →</a>
            </div>
          )}
        </div>
      </section>

      {isContact && <QuoteForm />}
      {isContact && showContent && (
        <section className="container-content pagebody">
          <PageSections content={content} />
        </section>
      )}
      {isContact ? null : (
        <section className="container-content pagebody">
          {cs && <CaseStudyContent cs={cs} />}
          {page.id === "H02" && <ProfileContent />}
          {showContent && <PageSections content={content} />}

          {!cs && page.id !== "H02" && !showContent && page.status !== "publie" && (
            <p className="mono border border-ink/20 bg-cream px-6 py-5 text-muted">
              Cette page est en cours de rédaction.
            </p>
          )}

          {children.length > 0 && (
            <div className="mt-16">
              <h2>{page.id === "R-00" ? "Tous les guides publiés" : "Dans cette rubrique"}</h2>
              <ul className="mt-6 grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
                {children.map((c) => (
                  <li key={c.id}>
                    <a href={c.url} className="card group h-full">
                      <span className="block font-display text-xl font-extrabold uppercase tracking-tight text-ink group-hover:text-accent">{c.label}</span>
                      <span className="mt-2 block text-sm leading-relaxed text-muted">{c.h1}</span>
                      <span className="mono mt-4 block text-accent">Voir la page →</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {linked.length > 0 && (
            <div className="mt-16">
              <h2>Guides et outils liés</h2>
              <ul className="ticks mt-5 list-none p-0">
                {linked.map((r) => (
                  <li key={r.id}>
                    <a href={r.url} className="font-medium text-accent">{r.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {related.length > 0 && (
            <div className="mt-16">
              <h2>À lire aussi</h2>
              <ul className="ticks mt-5 list-none p-0">
                {related.map((r) => (
                  // Ancre = requête primaire de la page cible (règle de maillage seovoc)
                  <li key={r.id}>
                    <a href={r.url} className="font-medium text-accent">{r.primaryQuery}</a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {page.id === "H02" && <Differentiators compact />}
      {["H02", "H05", "H06"].includes(page.id) && <Proofs compact badgesOnly={page.id === "H02"} />}

      <TunisiaNote page={page} />

      {SHOW_BRIEF && page.cluster !== "Légal" && (
        <aside className="container-content pb-16">
          <details open className="border-2 border-dashed border-amber-400 bg-cream p-6 text-sm text-ink">
            <summary className="cursor-pointer font-semibold">Brief seovoc · {page.id} · {page.priority} (visible en dev uniquement)</summary>
            <dl className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-[200px_1fr]">
              <dt className="font-semibold">Requête primaire</dt><dd>{page.primaryQuery}</dd>
              <dt className="font-semibold">Requêtes secondaires</dt><dd>{page.queries.join(" · ") || "—"}</dd>
              <dt className="font-semibold">Cluster / intention</dt><dd>{page.cluster} · {page.intent}</dd>
              <dt className="font-semibold">Personas</dt><dd>{page.personas.map((p) => PERSONAS[p] ?? p).join(" · ")}</dd>
              <dt className="font-semibold">Type de page</dt><dd>{page.pageType}</dd>
              <dt className="font-semibold">about / mentions</dt><dd>{page.about} — {page.mentions.join(", ")}</dd>
              <dt className="font-semibold">Données structurées</dt><dd>{page.schema}</dd>
              <dt className="font-semibold">Requête Tunisie (encart)</dt><dd>{page.tunisie?.query ?? "—"}</dd>
              <dt className="font-semibold">Liens entrants clés</dt><dd>{page.inbound}</dd>
              <dt className="font-semibold">Écart concurrents</dt><dd>{page.gap || "—"}</dd>
              {page.lock && (<><dt className="font-semibold text-red-400">Verrou</dt><dd className="text-red-400">{page.lock}</dd></>)}
            </dl>
          </details>
        </aside>
      )}
    </main>
  );
}
