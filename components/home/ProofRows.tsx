import { getCase } from "@/lib/cases";

/** Preuves : les chiffres de l'étude de cas C02 (Search Console du client, mois complets), une ligne par mesure. Jamais de chiffre saisi ici. */
export function ProofRows() {
  const cs = getCase("C02");
  if (!cs) return null;
  const site = cs.client.split(" · ")[1] ?? cs.client;
  return (
    <section className="sx" id="preuves" aria-labelledby="preuves-titre">
      <div className="container">
        <div className="sx-head">
          <div>
            <span className="lab">Les preuves</span>
            <h2 id="preuves-titre">Un client, <span>un an de SEO.</span></h2>
          </div>
          <p>{site}. {cs.period}. Source : {cs.sources[0]}</p>
        </div>
        <ul className="proofs">
          {cs.metrics.map((m) => (
            <li key={m.label}>
              <span className="mono">Google</span>
              <span className="v">{m.value}</span>
              <span className="d"><b>{m.label}</b>{m.detail}</span>
            </li>
          ))}
        </ul>
        {cs.limits[0] && <p className="tbl-note">{cs.limits[0]}</p>}
        <div className="actions">
          <a href="/etudes-de-cas/seo-habilitation-electrique/" className="btn">Lire l’étude de cas →</a>
        </div>
      </div>
    </section>
  );
}
