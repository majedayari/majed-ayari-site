import { getCase } from "@/lib/cases";
import { AD_CASES } from "@/lib/proofs";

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
            <h2 id="preuves-titre">Des résultats mesurés, <span>compte par compte.</span></h2>
          </div>
          <p>D’abord un an de SEO : {site}. {cs.period}. Source : {cs.sources[0]}</p>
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

        <h3 className="cases__t">Publicité, recherche IA et automatisation</h3>
        <p className="cases__i">Les captures viennent des comptes Google Ads et Meta Ads et de ChatGPT. Sauf le CNFSE, les clients publicitaires sont anonymisés : leurs noms sont recadrés et les noms des campagnes sont floutés. Le détail et les limites de chaque relevé sont sur la page du service.</p>
        <ul className="cases">
          {AD_CASES.map((c) => (
            <li key={c.img}>
              <span className="mono">{c.channel}</span>
              <h4>{c.sector}</h4>
              <p className="cases__v">{c.value}</p>
              <p className="cases__d">{c.detail}</p>
              <a href={c.href} aria-label={`${"cta" in c && c.cta ? c.cta : "Voir le relevé"} : ${c.sector}, ${c.channel}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.img} alt={c.alt} width={c.w} height={c.h} loading="lazy" />
              </a>
              <a className="golink" href={c.href}>{"cta" in c && c.cta ? c.cta : "Voir le relevé"} →</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
