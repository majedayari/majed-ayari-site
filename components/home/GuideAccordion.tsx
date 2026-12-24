import { getContent } from "@/lib/pageContent";
import { BlockView } from "@/components/PageSections";

const MARKER = /\[À (COMPLÉTER|CONFIRMER)/;

/** Le guide : la méthode (contenu de la page H03) en chapitres numérotés repliables.
 *  Un chapitre qui contient encore un marqueur « [À COMPLÉTER] » n'est pas affiché. */
export function GuideAccordion() {
  const content = getContent("H03");
  if (!content) return null;
  // L'accueil garde les trois règles ; le déroulé complet est sur la page Méthode.
  const chapters = content.sections.filter((s) => !MARKER.test(JSON.stringify(s))).slice(0, 3);
  if (chapters.length === 0) return null;
  return (
    <section className="sx" id="methode" aria-labelledby="methode-titre">
      <div className="container">
        <div className="sx-head">
          <div>
            <span className="lab">Ma méthode</span>
            <h2 id="methode-titre">Mesurer d’abord, <span>dépenser ensuite.</span></h2>
          </div>
          <p>Trois règles, valables pour le SEO, Google Ads, Meta Ads et la visibilité dans les IA.</p>
        </div>
        <div className="acc acc--guide">
          {chapters.map((s, i) => (
            <details key={s.id} open={i === 0}>
              <summary>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.h2}</h3>
                <span className="pm" aria-hidden="true" />
              </summary>
              <div className="acc__b">
                {s.blocks.map((b, j) => <BlockView key={j} b={b} />)}
              </div>
            </details>
          ))}
        </div>
        <div className="actions">
          <a href="/methode/" className="btn">Lire la méthode complète →</a>
        </div>
      </div>
    </section>
  );
}
