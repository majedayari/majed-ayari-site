import { ArrowRight } from "lucide-react";
import { SITE } from "@/lib/data";
import { childrenOf } from "@/lib/structure";

// Une phrase par service, reprise des titres de la structure (pages.py).
const SERVICE_LINE: Record<string, string> = {
  S10: "Un référencement naturel mesuré sur vos ventes.",
  S20: "Faire citer votre entreprise par ChatGPT, Gemini et Perplexity.",
  S30: "Des campagnes pilotées sur vos rendez-vous, pas sur des clics.",
  S40: "Des leads qualifiés, pas du « boost ».",
  S50: "Savoir d'où viennent vos appels et vos formulaires.",
  S60: "Reporting, leads et contenus automatisés.",
};

// Formule qui contient chaque service (FORMULES, lib/data.ts). Pilotage complet les contient tous.
const SERVICE_FORMULE: Record<string, string> = { S10: "Visibilité", S20: "Visibilité", S30: "Demandes", S40: "Demandes", S50: "Demandes", S60: "Pilotage complet" };

/** Services : la présentation de Majed sur un aplat à gauche, la liste des six services à droite. */
export function ExpertiseList() {
  const services = childrenOf("/services/").filter((p) => SERVICE_LINE[p.id]);
  return (
    <section className="sx" id="services" aria-labelledby="services-titre">
      <div className="container">
        <div className="sx-head">
          <div>
            <span className="lab">Mes services</span>
            <h2 id="services-titre">Six services, <span>un seul fil : la mesure.</span></h2>
          </div>
          <p>Chaque service se prend seul ou dans une formule. Pilotage complet les réunit tous.</p>
        </div>
        <div className="exp">
          <div className="exp__me on-a" id="a-propos">
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={SITE.photo} alt="Portrait de Majed Ayari" width={400} height={400} loading="lazy" />
            </figure>
            <h3>Bonjour, je suis Majed.</h3>
            <p>Je suis consultant indépendant. Je prends en charge votre SEO, vos campagnes et votre visibilité dans les IA, sur vos comptes et en français.</p>
            <p><a className="golink" href="/a-propos/">Mon parcours →</a></p>
          </div>
          <ul className="exp__l">
            {services.map((p) => (
              <li key={p.id}>
                <a href={p.url}>
                  <strong>{p.label}</strong>
                  <small>{SERVICE_LINE[p.id]} <span className="exp__f mono">Formule {SERVICE_FORMULE[p.id]}</span></small>
                  <ArrowRight strokeWidth={1.8} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
