import { FORMULES } from "@/lib/data";
import { Money } from "@/components/Money";

const TONES = ["on-b", "on-light"];

// Trois refus tirés de la page Méthode (règles 1 à 3).
const NOPE = [
  { title: "Les chiffres gonflés", text: "Un appel très court ou un formulaire sans suite ne sont pas des demandes. Je compte ce qui mène à un vrai prospect." },
  { title: "Le compte captif", text: "Aucune campagne ne tourne sur un compte qui m'appartient. Vos comptes restent à votre nom." },
  { title: "La boîte noire", text: "Chaque changement important est noté avec sa raison, dans un compte rendu en langage simple." },
];

/** Offres : un bandeau pleine largeur par formule, prix affiché. Les formules sont découpées par besoin du client, pas par canal. */
export function Offers() {
  let tone = 0;
  return (
    <section className="sx" id="offres" aria-labelledby="offres-titre">
      <div className="container">
        <div className="sx-head">
          <div>
            <span className="lab">Par où commencer</span>
            <h2 id="offres-titre">Une formule <span>par besoin.</span></h2>
          </div>
          <p>Prix<span data-only="TND"> en dinars</span>, hors taxes, engagement de trois mois. Un devis écrit précise le périmètre avant tout engagement.</p>
        </div>
        <div className="offers">
          {FORMULES.map((f) => (
            <article key={f.name} className={`offer ${f.highlight ? "on-a" : TONES[tone++ % TONES.length]}`}>
              <div>
                <span className="mono">{f.scope}</span>
                <h3>{f.name}</h3>
                {f.highlight && <span className="offer__tag mono">Recommandée</span>}
                <p className="offer__who">{f.forWho}</p>
              </div>
              <div>
                <p className="offer__p"><Money text={f.price} /></p>
                <p><b>HT par mois</b> · {f.note}</p>
              </div>
              <ul>
                {f.features.map((x) => (<li key={x}>{x}</li>))}
              </ul>
              <a href={f.href} className="btn btn--dark" aria-label={`Voir la formule ${f.name}`}>Voir le détail →</a>
            </article>
          ))}
        </div>
        <p className="offers__more">
          Un seul canal, ou un besoin ponctuel ?
          <a className="golink" href="/tarifs/">Voir les tarifs prestation par prestation →</a>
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
