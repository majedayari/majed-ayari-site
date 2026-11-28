import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { OFFICES, SITE } from "@/lib/data";
import { getById, childrenOf } from "@/lib/structure";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Une phrase par service, reprise des titres de la structure (pages.py).
const SERVICE_LINE: Record<string, string> = {
  S10: "Un référencement naturel mesuré sur vos ventes.",
  S20: "Faire citer votre entreprise par ChatGPT, Gemini et Perplexity.",
  S30: "Des campagnes pilotées sur vos rendez-vous, pas sur des clics.",
  S40: "Des leads qualifiés, pas du « boost ».",
  S50: "Tracking server side, GA4 et Consent Mode.",
  S60: "Reporting, leads et contenus automatisés.",
};

export default function Home() {
  const services = childrenOf("/services/").filter((p) => SERVICE_LINE[p.id]);
  const home = getById("H01");

  return (
    <>
      <Header />
      <main>
        <Hero />

        {/* Où c'est : les deux adresses de travail */}
        <section className="section section--well" id="lieux" aria-labelledby="lieux-titre">
          <div className="container">
            <div className="section__head">
              <h2 id="lieux-titre">Hammamet et Scott, un seul interlocuteur.</h2>
              {home?.tunisie && <p>{home.tunisie.text}</p>}
            </div>
            <table className="tbl">
              <thead>
                <tr><th scope="col">Pays</th><th scope="col">Adresse</th><th scope="col" className="num">Téléphone</th></tr>
              </thead>
              <tbody>
                {OFFICES.map((o) => (
                  <tr key={o.countryCode}>
                    <td>{o.label}</td>
                    <td>{[o.street, [o.postalCode, o.locality].filter(Boolean).join(" "), o.region].filter(Boolean).join(", ")}</td>
                    <td className="num"><a href={`tel:${o.phoneE164}`}>{o.phone}</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Un cas ouvert */}
        <section className="section" id="cas" aria-labelledby="cas-titre">
          <div className="container">
            <div className="cols">
              <div className="cols__a">
                <h2 id="cas-titre">Ce qui a fait monter les clics.</h2>
                <p className="lead" style={{ marginTop: "var(--space-md)" }}>
                  Le trafic venait des questions pratiques, pas des pages de vente. J’ai renforcé ces guides.
                </p>
                <div className="actions">
                  <a href="/etudes-de-cas/seo-habilitation-electrique/" className="btn">Lire l’étude de cas</a>
                </div>
              </div>
              <div className="cols__b">
                <ol className="steps">
                  <li>Miser sur ce que les gens cherchent vraiment</li>
                  <li>Couvrir le sujet de bout en bout</li>
                  <li>Une carte topicale de 47 sujets pour la suite</li>
                </ol>
                <table className="tbl" style={{ marginTop: "var(--space-xl)" }}>
                  <thead>
                    <tr><th scope="col">Page, clics par mois</th><th scope="col" className="num">Avant</th><th scope="col" className="num">Après</th><th scope="col" className="num">Position</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>QCM habilitation BR</td><td className="num">885</td><td className="num">1 677</td><td className="num">6,9 → 5,4</td></tr>
                    <tr className="is-point"><td>Attestation de consignation</td><td className="num">103</td><td className="num">222</td><td className="num">13,7 → 5,5</td></tr>
                  </tbody>
                </table>
                <p className="tbl-note">Mesure la visibilité Google, pas les inscriptions. Source : Search Console du client.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Ce que je fais : un index court */}
        <section className="section section--well" id="services" aria-labelledby="services-titre">
          <div className="container">
            <div className="section__head">
              <h2 id="services-titre">Six services, un seul fil : la mesure.</h2>
            </div>
            <div className="grid3">
              {services.map((p) => (
                <a key={p.id} href={p.url} className="card">
                  <h3>{p.label}</h3>
                  <p>{SERVICE_LINE[p.id]}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* La lettre */}
        <section className="section" id="a-propos" aria-labelledby="lettre-titre">
          <div className="container">
            <div className="letter">
              <div className="letter__text">
                <h2 id="lettre-titre">Bonjour, je suis Majed.</h2>
                <p className="lead">
                  Je suis consultant indépendant. Je prends en charge votre SEO, vos campagnes et votre visibilité dans les IA, sur vos comptes et en français.
                </p>
                <p>
                  J’ai pris la parole au SEO CAMP Day de Lille en 2019 et cosigné un livre blanc Rocketlinks sur le netlinking. Mes certifications Google Ads, Display &amp; Video 360 et Campaign Manager 360 sont à jour.
                </p>
                <div className="actions">
                  <a href="/a-propos/" className="btn">Mon parcours</a>
                </div>
              </div>
              <figure className="letter__photo">
                <div className="portrait" data-slot="portrait" data-alt="Portrait de Majed Ayari">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={SITE.photo} alt="Portrait de Majed Ayari" width={400} height={400} loading="lazy" />
                </div>
                <figcaption>Majed Ayari, à Hammamet.</figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Le close : le contact en clair */}
        <section className="section section--navy close" id="contact" aria-labelledby="contact-titre">
          <div className="container">
            <div className="cols">
              <div className="cols__a">
                <h2 id="contact-titre">Parlons de votre projet.</h2>
                <div className="actions">
                  <a href="/contact/" className="btn btn--primary">Réserver un diagnostic</a>
                </div>
              </div>
              <div className="cols__b">
                <dl>
                  <div><dt>Courriel</dt><dd><a href={`mailto:${SITE.email}`}>{SITE.email}</a></dd></div>
                  {OFFICES.map((o) => (
                    <div key={o.countryCode}>
                      <dt>{o.label}</dt>
                      <dd><a className="num" href={`tel:${o.phoneE164}`}>{o.phone}</a></dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
