import { PLANS } from "@/lib/data";
import { getContent } from "@/lib/pageContent";

// Page de service de chaque offre, et ligne correspondante de la grille tarifaire publiée (page Tarifs, H04).
// Les prix sont lus dans cette grille : rien n'est saisi ici. PLANS ne fournit que le nom, la description et le contenu.
const HREF: Record<string, string> = { SEO: "/services/seo/", "Google Ads": "/services/google-ads/", "Meta Ads": "/services/meta-ads/" };
const GRID_ROW: Record<string, string> = { SEO: "Accompagnement SEO mensuel", "Google Ads": "Gestion Google Ads mensuelle", "Meta Ads": "Gestion Meta Ads mensuelle" };
const TONES = ["on-b", "on-light"];

/** Prix d'une offre dans la grille H04, découpé en montant et cadence (« 600 à 2 000 DT » + « par mois »). */
function gridPrice(name: string): { amount: string; cadence: string } | null {
  for (const s of getContent("H04")?.sections ?? []) {
    for (const b of s.blocks) {
      if (b.type !== "table") continue;
      const row = b.rows.find((r) => r[0] === GRID_ROW[name]);
      if (!row) continue;
      const m = row[1].match(/^(.*? DT)\s*(.*)$/);
      return m ? { amount: m[1], cadence: m[2] } : { amount: row[1], cadence: "" };
    }
  }
  return null;
}

// Trois refus tirés de la page Méthode (règles 1 à 3).
const NOPE = [
  { title: "Les chiffres gonflés", text: "Un appel très court ou un formulaire sans suite ne sont pas des demandes. Je compte ce qui mène à un vrai prospect." },
  { title: "Le compte captif", text: "Aucune campagne ne tourne sur un compte qui m'appartient. Vos comptes restent à votre nom." },
  { title: "La boîte noire", text: "Chaque changement important est noté avec sa raison, dans un compte rendu en langage simple." },
];

/** Offres : un bandeau pleine largeur par offre, prix affiché. L'offre mise en avant passe en premier, sur l'accent principal. */
export function Offers() {
  const plans = [...PLANS]
    .sort((a, b) => Number(b.highlight) - Number(a.highlight))
    .map((p) => ({ ...p, grid: gridPrice(p.name) }))
    .filter((p) => p.grid);
  let tone = 0;
  return (
    <section className="sx" id="offres" aria-labelledby="offres-titre">
      <div className="container">
        <div className="sx-head">
          <div>
            <span className="lab">Mes offres</span>
            <h2 id="offres-titre">Trois accompagnements, <span>prix affichés.</span></h2>
          </div>
          <p>Prix en dinars, hors taxes. Un devis écrit précise le périmètre avant tout engagement.</p>
        </div>
        <div className="offers">
          {plans.map((p) => (
            <article key={p.name} className={`offer ${p.highlight ? "on-a" : TONES[tone++ % TONES.length]}`}>
              <div>
                <span className="mono">Accompagnement mensuel</span>
                <h3>{p.name}</h3>
                {p.highlight && <span className="offer__tag mono">Recommandé</span>}
              </div>
              <div>
                <p className="offer__p">{p.grid!.amount}</p>
                <p><b>{p.grid!.cadence}</b> · {p.description}</p>
              </div>
              <ul>
                {p.features.map((f) => (<li key={f}>{f}</li>))}
              </ul>
              <a href={HREF[p.name] ?? "/services/"} className="btn btn--dark" aria-label={`Voir l'offre ${p.name}`}>Voir l’offre →</a>
            </article>
          ))}
        </div>
        <p className="offers__more">
          Un besoin plus large ou plusieurs canaux à la fois ?
          <a className="golink" href="/tarifs/">Voir les tarifs en détail →</a>
        </p>

        <div className="nope">
          <span className="lab">Ce que je ne fais pas</span>
          <ul>
            {NOPE.map((n) => (
              <li key={n.title}>
                <h3>{n.title}</h3>
                <p>{n.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
