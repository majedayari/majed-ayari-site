import { GBP, OFFICES, SITE, SOCIALS } from "@/lib/data";
import { NAV, childrenOf, PAGES } from "@/lib/structure";

// LinkGroup « Pied de page » : navigation, services, formations, liens utiles et légal.
const UTILES = ["/contact/", "/tarifs/", "/avis/", "/outils/modeles/", "/formations/calendrier/", "/mentions-legales/"];

/** Pied de page : le nom en géant sur deux lignes, puis les colonnes de liens. */
export function Footer() {
  const services = childrenOf("/services/");
  const formations = childrenOf("/formations/").filter((p) => p.pageType.startsWith("Formation"));
  const legal = PAGES.filter((p) => p.cluster === "Légal");
  // Le nom en deux lignes : la seconde prend la couleur d'accent.
  const [first, ...others] = SITE.name.split(" ");
  const rest = others.join(" ");
  const utiles = UTILES.map((u) => PAGES.find((p) => p.url === u)!).filter(Boolean);

  return (
    <footer className="foot">
      <div className="container">
        <a href="/" className="foot__mark" aria-label={SITE.name}>
          {first}
          <span>{rest}.</span>
        </a>
        <p className="foot__role mono">{SITE.role}</p>

        <div className="foot__grid">
          <div>
            <h3>Navigation</h3>
            <ul>
              {NAV.map((l) => (<li key={l.url}><a href={l.url}>{l.label}</a></li>))}
            </ul>
          </div>
          <div>
            <h3>Services</h3>
            <ul>
              {services.map((p) => (<li key={p.id}><a href={p.url}>{p.label}</a></li>))}
            </ul>
          </div>
          <div>
            <h3>Formations</h3>
            <ul>
              {formations.map((p) => (<li key={p.id}><a href={p.url}>{p.label}</a></li>))}
            </ul>
          </div>
          <div>
            <h3>Liens utiles</h3>
            <ul>
              {utiles.map((p) => (<li key={p.id}><a href={p.url}>{p.label}</a></li>))}
              <li><a href={GBP.mapsUrl} target="_blank" rel="noopener">Fiche Google</a></li>
              {SOCIALS.map((s) => (
                <li key={s.label}><a href={s.href} target="_blank" rel="me noopener">{s.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Adresses</h3>
            {OFFICES.map((o) => (
              <address key={o.countryCode}>
                {o.label}
                <br />
                {o.street && (<>{o.street}<br /></>)}
                {[o.postalCode, o.locality].filter(Boolean).join(" ")}, {o.region}
                <br />
                <a href={`tel:${o.phoneE164}`}>{o.phone}</a>
              </address>
            ))}
            <p style={{ marginTop: "var(--space-sm)" }}><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
          </div>
        </div>

        <div className="foot__legal">
          <p>© {new Date().getFullYear()} {SITE.name}</p>
          <ul>
            {legal.map((p) => (<li key={p.id}><a href={p.url}>{p.label}</a></li>))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
