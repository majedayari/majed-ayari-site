import { DIAGNOSTIC_STEPS } from "@/lib/data";

/** Offre d'entrée : le diagnostic gratuit de 30 minutes en trois étapes (DIAGNOSTIC_STEPS, lib/data.ts), sur l'aplat secondaire. */
export function Diagnostic() {
  return (
    <section className="sx" id="diagnostic" aria-labelledby="diagnostic-titre">
      <div className="container">
        <div className="local on-b">
          <div className="local__t">
            <p className="lab">Par où commencer</p>
            <h2 id="diagnostic-titre">Un diagnostic gratuit de 30 minutes.</h2>
            <p>Un appel en visio, sans engagement. Vous repartez avec un compte rendu écrit et trois priorités, que vous travailliez ensuite avec moi ou non.</p>
            <div className="actions">
              <a href="/contact/" className="btn btn--dark">Réserver un diagnostic gratuit →</a>
            </div>
          </div>
          <ol>
            {DIAGNOSTIC_STEPS.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
