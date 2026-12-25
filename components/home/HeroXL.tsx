import { CERTIFICATIONS, SITE } from "@/lib/data";

/** Hero : titre géant sur deux lignes (la seconde en accent), portrait encadré posé sur le titre, phrase + actions, repères en mono. */
export function HeroXL() {
  return (
    <section className="hx" id="top">
      <div className="container">
        <p className="hx__place mono"><b>Hammamet</b>, Tunisie · <b>Québec</b>, Canada</p>
        <div className="hx__title">
          <h1>
            <span>Consultant marketing digital</span>{" "}
            <span className="a">en Tunisie.</span>
          </h1>
          <figure className="hx__ph">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={SITE.photo} alt="Portrait de Majed Ayari" width={400} height={400} />
          </figure>
        </div>
        <div className="hx__row">
          <p><b>Consultant indépendant à Hammamet.</b> SEO depuis 2013, Google Ads et Meta Ads depuis 2022. Premier pas : un diagnostic gratuit de 30 minutes.</p>
          <div className="hx__ctas">
            <a href="/contact/" className="btn btn--primary">Réserver un diagnostic gratuit →</a>
            <a href="/etudes-de-cas/" className="btn">Voir les études de cas</a>
          </div>
        </div>
        <ul className="hx__cred mono">
          <li>Basé en <b>Tunisie</b></li>
          <li><b>{CERTIFICATIONS.length}</b> certifications</li>
          <li>France · Canada · <b>Tunisie</b></li>
          <li><a className="golink" href="#services">Découvrir mes services ↓</a></li>
        </ul>
      </div>
    </section>
  );
}
