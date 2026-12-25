import { Brain, Unplug, Wallet } from "lucide-react";
import { PAINS } from "@/lib/data";

const ICONS = [Wallet, Unplug, Brain];

/** Le constat : les trois problèmes de PAINS, en cartes numérotées à cadre d'accent. */
export function Constat() {
  return (
    <section className="sx" id="constat" aria-labelledby="constat-titre">
      <div className="container">
        <div className="sx-head">
          <div>
            <span className="lab">Le constat</span>
            <h2 id="constat-titre">Dépenser sans mesurer <span>vous coûte cher.</span></h2>
          </div>
          <p>Trois situations que je retrouve souvent, que l'entreprise ait déjà des prestataires ou qu'elle démarre.</p>
        </div>
        <ol className="cst">
          {PAINS.map((p, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <li key={p.title}>
                <figure className="cst__x"><Icon strokeWidth={1.8} aria-hidden="true" /></figure>
                <div className="cst__b">
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
        <div className="actions">
          <a href="/contact/" className="btn btn--primary">Réserver un diagnostic gratuit →</a>
          <a href="/methode/" className="btn">Voir ma méthode</a>
        </div>
      </div>
    </section>
  );
}
