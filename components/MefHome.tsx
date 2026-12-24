import "@/app/mef.css";
import { ABOUT_STATS, CERTIFICATIONS, FAQS, OFFICES, PAINS, PLANS, PROOFS, SITE } from "@/lib/data";
import { CASES } from "@/lib/cases";
import { NAV, PAGES, childrenOf } from "@/lib/structure";
import { HeroRotator } from "@/components/HeroRotator";

/** Accueil au design et à la structure de monsieur-est-freelance.com (CSS scopé sous .mfv, polices auto-hébergées).
 *  Seuls le balisage et le style viennent du clone : tous les contenus sont ceux de Majed Ayari. */

// Une phrase par service, reprise des titres de la structure (pages.py).
const SERVICE_LINE: Record<string, string> = {
  S10: "Un référencement naturel mesuré sur vos ventes.",
  S20: "Faire citer votre entreprise par ChatGPT, Gemini et Perplexity.",
  S30: "Des campagnes pilotées sur vos rendez-vous, pas sur des clics.",
  S40: "Des leads qualifiés, pas du « boost ».",
  S50: "Tracking server side, GA4 et Consent Mode.",
  S60: "Reporting, leads et contenus automatisés.",
};

// Phrases du texte rotatif du header : une par service, dans le même esprit que SERVICE_LINE.
const ROTATING = [
  "faire monter votre trafic sur Google",
  "vous faire citer par ChatGPT et Gemini",
  "piloter des campagnes sur vos rendez-vous",
  "mesurer vos conversions avec un tracking fiable",
  "automatiser votre reporting et vos leads",
];

export function MefHome() {
  const services = childrenOf("/services/").filter((p) => SERVICE_LINE[p.id]);
  const formations = childrenOf("/formations/").filter((p) => p.pageType.startsWith("Formation"));
  const legal = PAGES.filter((p) => p.cluster === "Légal");
  const plans = PLANS.slice(0, 3);
  const faqs = FAQS.slice(0, 6);
  const kase = CASES[0];
  const sinceYears = ABOUT_STATS.find((s) => s.label.startsWith("Années"));

  return (
    <div className="mfv" id="top">
      {/* Navigation */}
      <nav className="top kzh" aria-label="Navigation principale">
        <div className="kzh-in">
          <div className="kzh-top">
            <p className="kzh-tag">Consultant SEO, GEO et publicité : je vous aide à<br /><HeroRotator phrases={ROTATING} /></p>
            <a className="kzh-logo" href="/" aria-label={`${SITE.name}, accueil`}>
              <span className="kzh-logo-txt">{SITE.name}<span className="g">.</span></span>
            </a>
            <div className="kzh-stick">
              <a className="kzh-s" href="#offres">Tarifs</a>
              <a className="kzh-s kzh-s--g" href="/contact/">Contact</a>
            </div>
          </div>
          <div className="kzh-bar">
            <ul className="kzh-nav">
              <li><a href="/">Accueil</a></li>
              {NAV.map((l) => (
                <li key={l.url}><a href={l.url}>{l.label}</a></li>
              ))}
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header className="hero-c kzhero">
        <div className="wrap">
          <h1>
            Consultant SEO, GEO et publicité <span className="g">en ligne.</span>
          </h1>
          <p className="lead">
            <strong>{SITE.tagline}</strong> Je prends en charge votre SEO, vos campagnes et votre visibilité dans les IA, sur vos comptes et en français.
          </p>
          <div className="ctas">
            <a className="btn g" href="/contact/">Me parler de mon projet</a>
            <a className="btn w" href="#offres">Découvrir mes tarifs ↓</a>
          </div>
          <p className="kz-sign">{SITE.zones}{sinceYears ? ` · ${sinceYears.value}${sinceYears.suffix} ans en SEO et média` : ""}</p>
        </div>
        <aside className="kzp">
          <div className="kzp-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={SITE.photo} alt={`Portrait de ${SITE.name}`} width={400} height={400} />
          </div>
          <span className="kzp-lab">Majed<br />Ayari</span>
        </aside>
      </header>

      {/* Bandeau défilant des certifications (le clone y met des logos clients) */}
      <div className="band kzlogos" aria-label="Certifications">
        <div className="kzl-track">
          {[0, 1].map((g) => (
            <div className="kzl-group" key={g} aria-hidden={g === 1 ? "true" : undefined}>
              {CERTIFICATIONS.filter((c) => c.image).map((c) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={c.name} src={c.image} alt={g === 0 ? `${c.name}, ${c.issuer}` : ""} loading="lazy" />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Le constat */}
      <section className="blk w-sec" id="constat">
        <div className="wrap two">
          <div>
            <span className="kicker">Le constat</span>
            <h2>Des canaux qui travaillent <span className="g">chacun dans son coin.</span></h2>
          </div>
          <div className="cst-right">
            <p className="cst-intro">Le SEO, les pubs et les contenus sont souvent confiés à trois prestataires. Chacun optimise sa part, personne ne regarde le total.</p>
            <ul className="truths">
              {PAINS.map((p, i) => (
                <li key={p.title}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <p><b>{p.title}.</b><em>{p.description}</em></p>
                </li>
              ))}
            </ul>
            <div className="ctas cst-ctas">
              <a className="btn g" href="/contact/">Réserver un diagnostic</a>
              <a className="btn w" href="/services/">Voir les services</a>
            </div>
          </div>
        </div>
      </section>

      {/* Citation */}
      <section className="blk hq">
        <div className="wrap hq-grid">
          <figure className="hq-ph">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={SITE.photo} alt={`Portrait de ${SITE.name}`} width={400} height={400} loading="lazy" />
          </figure>
          <blockquote>
            <p>« {SITE.tagline} »</p>
            <p className="hq-sig"><b>{SITE.name}</b>, {SITE.role}. {SITE.workFrom}</p>
          </blockquote>
        </div>
      </section>

      {/* Offres */}
      <section className="blk prices offers2" id="offres">
        <div className="wrap">
          <div className="pr-head">
            <h2>Mes offres,<br /><span className="g">prix affichés.</span></h2>
            <p>Des forfaits mensuels clairs, avec ce qui est livré chaque mois. Sur mesure si votre besoin est plus large.</p>
          </div>
          <div className="pc-grid">
            {plans.map((p) => (
              <article className={`pc${p.highlight ? " rec" : ""}`} key={p.name}>
                {p.highlight && <span className="pc-badge">Recommandé</span>}
                <h3>{p.name}</h3>
                <p className="pc-price"><b>{p.price}</b> {p.cadence}</p>
                <p className="pc-per">{p.description}</p>
                <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                <a className="btn g" href="/tarifs/">Voir l’offre →</a>
              </article>
            ))}
          </div>
          <p className="pc-note">Besoin plus large ? <a href="/tarifs/">Comparer les tarifs en détail</a></p>
        </div>
      </section>

      {/* Expertises */}
      <section className="blk" id="expertises">
        <div className="wrap">
          <span className="kicker">Mes expertises</span>
          <h2>Six services,<br /><span className="g">un seul fil : la mesure.</span></h2>
          <div className="kzx-grid six">
            {services.map((p, i) => (
              <div className="kzx" key={p.id}>
                <a className="kzx-img" href={p.url} aria-hidden="true" tabIndex={-1}>
                  <span className="kzx-n">{String(i + 1).padStart(2, "0")}</span>
                </a>
                <h3><a href={p.url}>{p.label} <span className="g">→</span></a></h3>
                <p>{SERVICE_LINE[p.id]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Où je travaille */}
      <section className="blk w-sec" id="lieux">
        <div className="wrap two">
          <div>
            <span className="kicker">Où je travaille</span>
            <h2>Hammamet et Scott, <span className="g">un seul interlocuteur.</span></h2>
          </div>
          <div className="cst-right">
            <p className="cst-intro">{SITE.workFrom}</p>
            <ul className="truths">
              {OFFICES.map((o, i) => (
                <li key={o.countryCode}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <p>
                    <b>{o.label}.</b>
                    <em>{[o.street, [o.postalCode, o.locality].filter(Boolean).join(" "), o.region].filter(Boolean).join(", ")} · <a href={`tel:${o.phoneE164}`}>{o.phone}</a></em>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Les preuves */}
      <section className="blk proofs w-sec px-sec" id="preuves">
        <div className="wrap">
          <div className="pr-head">
            <div>
              <span className="kicker">Les preuves</span>
              <h2>Est-ce que je suis bon<br /><span className="g">dans mon métier ?</span></h2>
            </div>
            <p>{kase.summary} Source : Search Console du client, {kase.period.toLowerCase()}.</p>
          </div>
          <ul className="px-grid">
            {kase.metrics.map((m) => (
              <li className="px noimg" key={m.label}>
                <div className="px-t">
                  <span className="px-src">Google Search Console</span>
                  <p className="px-stat">{m.value}</p>
                  <p className="px-lab">{m.label}{m.detail ? `, ${m.detail}` : ""}</p>
                  <p className="px-who">{kase.client}</p>
                </div>
              </li>
            ))}
            {PROOFS.map((p) => (
              <li className="px noimg" key={p.title}>
                <div className="px-t">
                  <span className="px-src">{p.kind}</span>
                  <p className="px-stat">{p.kind === "Conférence" ? "SEO CAMP Day" : "Livre blanc"}</p>
                  <p className="px-lab">{p.title}{p.dateLabel ? `, ${p.dateLabel}` : ""}</p>
                  <p className="px-who"><a href={p.url} rel="noopener">Source : {p.source}</a></p>
                </div>
              </li>
            ))}
          </ul>
          <div className="cs-ctas px-ctas">
            <a className="btn g" href="/etudes-de-cas/">Voir les études de cas</a>
            <a className="cs-link" href="/etudes-de-cas/seo-habilitation-electrique/">Le cas habilitation électrique, en détail →</a>
          </div>
          <ul className="px-grid certs" aria-label="Certifications">
            {CERTIFICATIONS.map((c) => (
              <li className="px noimg" key={c.name}>
                <div className="px-t">
                  <span className="px-src">{c.issuer}</span>
                  <p className="px-stat">{c.name}</p>
                  <p className="px-lab">{c.period}{c.url ? <> · <a href={c.url} rel="noopener">Vérifier</a></> : null}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="blk faqs" id="faq">
        <div className="wrap">
          <span className="kicker">FAQ</span>
          <h2>Les questions<br /><span className="g">qu’on me pose.</span></h2>
          <div style={{ marginTop: 40 }}>
            {faqs.map((f) => (
              <details key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="blk cta" id="contact">
        <div className="wrap cta-grid">
          <div>
            <h2>On en parle ?</h2>
            <p>Un premier échange pour cadrer votre besoin, sans engagement.</p>
            <div className="ctas">
              <a className="pill dark" href="/contact/">Réserver un diagnostic</a>
              <a className="pill dark" href={`tel:${SITE.phoneE164}`}>Appeler le {SITE.phone}</a>
              <a className="pill dark" href={`mailto:${SITE.email}`}>M’écrire</a>
            </div>
          </div>
        </div>
      </section>

      {/* Pied de page */}
      <footer className="ft">
        <div className="wrap">
          <p className="ft-big">Majed<br /><span className="g">Ayari.</span></p>
          <div className="ft-grid">
            <div>
              <h4>Services</h4>
              {services.map((p) => <a key={p.id} href={p.url}>{p.label}</a>)}
            </div>
            <div>
              <h4>Formations</h4>
              {formations.map((p) => <a key={p.id} href={p.url}>{p.label}</a>)}
            </div>
            <div>
              <h4>Navigation</h4>
              {NAV.map((l) => <a key={l.url} href={l.url}>{l.label}</a>)}
            </div>
            <div>
              <h4>Contact</h4>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              {OFFICES.map((o) => <a key={o.countryCode} href={`tel:${o.phoneE164}`}>{o.label} : {o.phone}</a>)}
            </div>
          </div>
          <div className="ft-bottom">
            <span>© {new Date().getFullYear()} {SITE.name} · {SITE.zones}</span>
            <span className="ft-legal">
              {legal.map((p, i) => (
                <span key={p.id}>{i > 0 ? " · " : ""}<a href={p.url}>{p.label}</a></span>
              ))}
            </span>
            <a href="#top">Retour en haut ↑</a>
          </div>
        </div>
      </footer>
      {/* Pastille flottante, comme .mfx-cal du clone */}
      <a className="mfx-cal" href="/contact/" aria-label="Prendre rendez-vous avec Majed Ayari">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" src={SITE.photo} width={52} height={52} />
        <i></i>
        <span><small>Un projet ? On en parle</small><b>Prendre rendez-vous →</b></span>
      </a>
    </div>
  );
}
