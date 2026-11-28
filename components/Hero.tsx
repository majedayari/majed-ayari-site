import { getCase } from "@/lib/cases";
import { SITE } from "@/lib/data";

/** Hero : titre + preuve + CTA à gauche, portrait sur cercle teinté à droite.
 *  Chiffres = étude de cas C02 (Search Console du client, mois complets), jamais inventés. */
export function Hero() {
  const cs = getCase("C02")!;
  return (
    <section className="hero" id="top">
      <div className="container">
        <div className="hero__base">
          <p className="hero__place">Hammamet, Tunisie, et Scott, Québec.</p>
          <h1>Consultant en marketing digital.</h1>
          <p className="lead">SEO, Google Ads, Meta Ads et référencement IA, mesurés sur vos ventes.</p>

          <figure className="hero__proof sheet" aria-labelledby="hero-cas">
            <div className="sheet__head">
              <h2 id="hero-cas" className="sheet__title" style={{ fontSize: "var(--text-lg)", maxWidth: "none" }}>Un client, un an de SEO</h2>
              <span className="sheet__period">sept. 2025 à sept. 2026</span>
            </div>
            <table className="tbl">
              <thead>
                <tr>
                  <th scope="col">Search Console</th>
                  <th scope="col" className="num">2025</th>
                  <th scope="col" className="num">2026</th>
                  <th scope="col" className="num">Écart</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Clics Google</td><td className="num">2 417</td><td className="num">3 941</td><td className="num">+63 %</td></tr>
                <tr><td>Impressions</td><td className="num">88 143</td><td className="num">164 965</td><td className="num">+87 %</td></tr>
                <tr className="is-point"><td>Position moyenne</td><td className="num">14,0</td><td className="num">8,1</td><td className="num">−5,9</td></tr>
              </tbody>
            </table>
            <figcaption>
              {cs.client.split(" · ")[1]}, mois complets. <a href="/etudes-de-cas/seo-habilitation-electrique/">Lire l’étude de cas</a>.
            </figcaption>
          </figure>

          <div className="actions">
            <a href="/contact/" className="btn btn--primary">Réserver un diagnostic</a>
            <a href="/etudes-de-cas/" className="btn">Voir les études de cas</a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="portrait" data-slot="portrait" data-alt="Portrait de Majed Ayari">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={SITE.photo} alt="Portrait de Majed Ayari" width={400} height={500} />
          </div>
        </div>
      </div>
    </section>
  );
}
