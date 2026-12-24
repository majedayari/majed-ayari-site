import { Brain, Unplug, Wallet } from "lucide-react";
import { PAINS } from "@/lib/data";

const ICONS = [Unplug, Wallet, Brain];

/** Le constat : les trois problèmes de PAINS, en cartes numérotées à cadre d'accent. */
export function Constat() {
  return (
    <section className="sx" id="constat" aria-labelledby="constat-titre">
      <div className="container">
        <div className="sx-head">
          <div>
            <span className="lab">Le constat</span>
            <h2 id="constat-titre">Le marketing en silos <span>vous coûte cher.</span></h2>
          </div>
          <p>La plupart des entreprises empilent les prestataires et les outils. Résultat : des canaux qui se concurrencent au lieu de se renforcer.</p>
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
          <a href="/contact/" className="btn btn--primary">Réserver un diagnostic →</a>
          <a href="/methode/" className="btn">Voir ma méthode</a>
        </div>
      </div>
    </section>
  );
}
