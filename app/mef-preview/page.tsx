import type { Metadata } from "next";
import { Inter, Lexend } from "next/font/google";
import "./mef.css";
import { ABOUT_STATS, FAQS, OFFICES, PLANS, SERVICES, SITE } from "@/lib/data";

/** Prévisualisation du style de monsieur-est-freelance.com appliqué aux contenus de Majed Ayari.
 *  Route isolée : noindex, hors sitemap, CSS scopé sous .mfv. Le site actuel n'est pas modifié. */
export const metadata: Metadata = {
  title: "Aperçu style MEF",
  robots: { index: false, follow: false },
  alternates: { canonical: "/" },
};

const lexend = Lexend({ subsets: ["latin"], weight: ["600", "800", "900"], variable: "--font-lexend", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-inter", display: "swap" });

export default function MefPreview() {
  const services = SERVICES.slice(0, 6);
  const plans = PLANS.slice(0, 3);
  const faqs = FAQS.slice(0, 5);

  return (
    <div className={`mfv ${lexend.variable} ${inter.variable}`}>
      <nav className="top" aria-label="Navigation principale">
        <div className="wrap">
          <a className="logo" href="/">Majed<i>.</i></a>
          <nav aria-label="Sections">
            <a href="#services">Services</a>
            <a href="#tarifs">Tarifs</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="btn g" href={SITE.calendly}>Prendre rendez-vous</a>
        </div>
      </nav>

      <header className="hero-c">
        <div className="wrap">
          <span className="badge-top">{SITE.zones}</span>
          <h1>{SITE.tagline.replace(/\.$/, "")} <em>.</em></h1>
          <p className="lead">{SITE.role}. {SITE.workFrom}</p>
          <div className="ctas">
            <a className="btn g" href={SITE.calendly}>Discutons de votre projet</a>
            <a className="btn w" href="#services">Voir les services</a>
          </div>
          <div className="stats" aria-label="Chiffres clés">
            {ABOUT_STATS.map((s) => (
              <div key={s.label}><b>{s.prefix}{s.value}{s.suffix}</b><span>{s.label}</span></div>
            ))}
          </div>
        </div>
      </header>

      <section className="blk w-sec" id="services">
        <div className="wrap">
          <p className="kick">Services</p>
          <h2>Ce que je fais pour vous</h2>
          <div className="grid">
            {services.map((s, i) => (
              <a className="card" key={s.id} href={`/services/#${s.id}`}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.name}</h3>
                <p>{s.promise} {s.description}</p>
                <span className="go">En savoir plus →</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="hq">
        <div className="wrap">
          <blockquote>
            <p>« {SITE.tagline} »</p>
            <p className="hq-sig"><b>{SITE.name}</b> · {SITE.role}</p>
          </blockquote>
        </div>
      </section>

      <section className="blk" id="tarifs">
        <div className="wrap">
          <p className="kick">Tarifs</p>
          <h2>Des forfaits clairs</h2>
          <div className="grid">
            {plans.map((p) => (
              <div className={`price-box${p.highlight ? " hl" : ""}`} key={p.name}>
                <h3>{p.name}</h3>
                <p className="big">{p.price}<small>{p.cadence}</small></p>
                <p>{p.description}</p>
                <ul>{p.features.slice(0, 5).map((f) => <li key={f}>{f}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="blk faqs" id="faq">
        <div className="wrap">
          <p className="kick">FAQ</p>
          <h2>Questions fréquentes</h2>
          <div style={{ marginTop: 40 }}>
            {faqs.map((f) => (
              <details key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>
            ))}
          </div>
        </div>
      </section>

      <section className="blk cta" id="contact">
        <div className="wrap">
          <h2>On en parle ?</h2>
          <p>Un premier échange pour cadrer votre besoin, sans engagement.</p>
          <div className="ctas"><a className="btn" href={SITE.calendly}>Prendre rendez-vous</a></div>
        </div>
      </section>

      <footer className="ft">
        <div className="wrap">
          <div className="ft-big">{SITE.name}</div>
          <div className="ft-grid">
            <div><h4>Contact</h4><a href={`mailto:${SITE.email}`}>{SITE.email}</a><a href={`tel:${SITE.phoneE164}`}>{SITE.phone}</a></div>
            <div><h4>Bureaux</h4>{OFFICES.map((o) => <p key={o.label}>{o.locality}, {o.country}</p>)}</div>
            <div><h4>Navigation</h4><a href="#services">Services</a><a href="#tarifs">Tarifs</a><a href="#faq">FAQ</a></div>
          </div>
          <div className="ft-bottom"><span>© {SITE.name}</span><span>{SITE.zones}</span></div>
        </div>
      </footer>
    </div>
  );
}
