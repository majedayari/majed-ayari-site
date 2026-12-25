import { ICPS } from "@/lib/data";

/** Pour qui je travaille : les quatre profils de ICPS (lib/data.ts), sans lien tant que les pages « Pour qui » ne sont pas publiées. */
export function Audience() {
  return (
    <section className="sx" id="pour-qui" aria-labelledby="pour-qui-titre">
      <div className="container">
        <div className="sx-head">
          <div>
            <span className="lab">Pour qui</span>
            <h2 id="pour-qui-titre">Quatre profils, <span>en Tunisie, en France et au Canada.</span></h2>
          </div>
          <p>Chaque profil a son besoin. Je vous dis au diagnostic si le vôtre entre dans ce que je fais.</p>
        </div>
        <ol className="aud">
          {ICPS.map((i) => (
            <li key={i.id}>
              <h3>{i.label}</h3>
              <p>{i.need}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
