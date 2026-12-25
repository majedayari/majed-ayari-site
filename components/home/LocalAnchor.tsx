import { OFFICES } from "@/lib/data";
import { getById } from "@/lib/structure";

/** Ancrage local : les deux adresses de travail (OFFICES), Tunisie en premier, sur l'aplat secondaire. */
export function LocalAnchor() {
  const home = getById("H01");
  return (
    <section className="sx" id="lieux" aria-labelledby="lieux-titre">
      <div className="container">
        <div className="local on-b">
          <div className="local__t">
            <p className="lab">Où je travaille</p>
            <h2 id="lieux-titre">Hammamet et Scott, un seul interlocuteur.</h2>
            {home?.tunisie && <p>{home.tunisie.text}</p>}
            <div className="actions">
              <a href="/contact/" className="btn btn--dark">Réserver un diagnostic →</a>
              <a href="/services/consultant-marketing-digital/" className="btn">Consultant marketing digital en Tunisie</a>
            </div>
          </div>
          <ol>
            {OFFICES.map((o) => (
              <li key={o.countryCode}>
                <h3>{o.locality}, {o.country}</h3>
                <address>
                  {o.street && (<>{o.street}<br /></>)}
                  {[o.postalCode, o.locality].filter(Boolean).join(" ")}, {o.region}
                  <br />
                  <a className="num" href={`tel:${o.phoneE164}`}>{o.phone}</a>
                  {o.whatsapp && (<>{" · "}<a href={`https://wa.me/${o.phoneE164.replace("+", "")}`} target="_blank" rel="noopener">WhatsApp</a></>)}
                </address>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
