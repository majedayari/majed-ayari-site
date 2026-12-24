import { getCase } from "@/lib/cases";

// Relevés déjà publiés sur les pages de service (lib/pageContent.ts) : mêmes chiffres. Captures réelles prises le 24/12/2026 dans Google Ads et Meta Ads, recadrées sur les colonnes de chiffres (aucun nom de compte ni de campagne).
const AD_CASES = [
  { channel: "Google Ads", sector: "Boutique en ligne de cosmétiques", value: "−48 %", detail: "Coût par clic, pour une dépense réduite de 40 % et 15 % de clics en plus. Deux périodes de 30 jours.", img: "/preuves/capture-google-ads-boutique-cosmetiques.webp", w: 901, h: 505, alt: "Capture Google Ads : clics, impressions, coût et CPC moyen du 26 août au 24 septembre 2026, comparés à la période du 27 juillet au 25 août", href: "/services/google-ads/#resultats-sur-deux-comptes-google-ads" },
  { channel: "Google Ads", sector: "Fabricant de vitrines et de présentoirs", value: "99 → 216", detail: "Clics en 22 jours, après un plafond de coût par clic. Demandes trop peu nombreuses pour conclure.", img: "/preuves/capture-google-ads-fabricant-presentoirs.webp", w: 901, h: 504, alt: "Capture Google Ads : clics, impressions, coût et CPC moyen du 4 au 25 août 2026, comparés à la période du 12 juillet au 2 août", href: "/services/google-ads/#resultats-sur-deux-comptes-google-ads" },
  { channel: "Meta Ads", sector: "Boutique en ligne de cosmétiques", value: "38 → 606", detail: "Achats attribués par Meta, juin puis octobre 2026, après le passage de l'objectif Trafic à l'objectif Ventes. Dépense proche.", img: "/preuves/capture-meta-ads-boutique-cosmetiques.webp", w: 1565, h: 729, alt: "Deux captures du gestionnaire de publicités Meta : montant dépensé, clics sur un lien et achats par campagne, en juin puis en octobre 2026", href: "/services/meta-ads/#exemple-en-e-commerce-un-compte-meta-ads" },
  { channel: "Meta Ads", sector: "Entreprise de traitement de l'eau", value: "58 → 228", detail: "Leads sur trois mois, avant puis après la restructuration du compte. Coût par lead réduit de 53 %.", img: "/preuves/capture-meta-ads-traitement-eau.webp", w: 1571, h: 684, alt: "Deux captures du gestionnaire de publicités Meta : montant dépensé, leads et coût par lead par campagne, de janvier à mars puis de mai à juillet 2026", href: "/services/meta-ads/#exemple-en-generation-de-leads-un-compte" },
  { channel: "Référencement IA (GEO)", sector: "CNFSE · habilitations-electrique.fr", value: "Cité par ChatGPT", detail: "À la question « Quels sites proposent un QCM ou un test gratuit pour réviser l'habilitation électrique ? », ChatGPT cite le site parmi six. Réponse relevée le 24 décembre 2026 ; une IA ne répond pas deux fois la même chose.", img: "/preuves/capture-chatgpt-qcm-habilitation-electrique.webp", w: 813, h: 528, alt: "Capture de ChatGPT : un tableau de six sites de QCM gratuits sur l'habilitation électrique, dont Habilitations-electrique.fr (CNFSE)", href: "/services/geo/" },
  { channel: "Automatisation IA", sector: "Entreprise de réparation de fondations", value: "Agent IA", detail: "Un workflow relie Google Ads, un agent IA qui qualifie les leads et le CRM HubSpot. Aucun chiffre publié sur ce projet.", img: "/preuves/automatisation-ia-qualification-leads.svg", w: 960, h: 440, alt: "Schéma : une demande issue de Google Ads passe par un agent IA qui qualifie le lead, puis arrive dans le CRM HubSpot", href: "/services/automatisation-ia/#exemple-un-agent-ia-qualifie-les-leads-g" },
];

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
        <p className="cases__i">Les captures viennent des comptes Google Ads et Meta Ads et de ChatGPT. Les clients publicitaires sont anonymisés : leurs noms sont recadrés et les noms des campagnes sont floutés. Le détail et les limites de chaque relevé sont sur la page du service.</p>
        <ul className="cases">
          {AD_CASES.map((c) => (
            <li key={c.img}>
              <span className="mono">{c.channel}</span>
              <h4>{c.sector}</h4>
              <p className="cases__v">{c.value}</p>
              <p className="cases__d">{c.detail}</p>
              <a href={c.href} aria-label={`Voir le relevé : ${c.sector}, ${c.channel}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.img} alt={c.alt} width={c.w} height={c.h} loading="lazy" />
              </a>
              <a className="golink" href={c.href}>Voir le relevé →</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
