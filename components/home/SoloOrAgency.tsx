import { SOLO } from "@/lib/data";

/** Consultant indépendant ou agence : ce que change un interlocuteur unique, et la limite assumée (SOLO, lib/data.ts). */
export function SoloOrAgency() {
  return (
    <section className="sx" id="independant" aria-labelledby="independant-titre">
      <div className="container">
        <div className="sx-head">
          <div>
            <span className="lab">Indépendant ou agence</span>
            <h2 id="independant-titre">Vous traitez avec <span>celui qui fait le travail.</span></h2>
          </div>
          <p>{SOLO.intro}</p>
        </div>
        <ul className="ticks solo">
          {SOLO.points.map((p) => (<li key={p}>{p}</li>))}
        </ul>
        <p className="solo__limit">{SOLO.limit}</p>
        <div className="actions">
          <a href="/methode/" className="btn">Voir ma méthode</a>
        </div>
      </div>
    </section>
  );
}
