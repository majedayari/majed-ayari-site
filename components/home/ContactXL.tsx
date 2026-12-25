import { OFFICES, SITE } from "@/lib/data";
import { QuoteFormCard } from "@/components/QuoteForm";

/** Contact : titre géant sur l'accent principal, trois façons de joindre Majed, formulaire sur carte sombre. */
export function ContactXL() {
  const tn = OFFICES[0];
  return (
    <section className="sx on-a" id="contact" aria-labelledby="contact-titre">
      <div className="container ct">
        <div className="ct__a">
          <p className="lab">Un projet ?</p>
          <h2 id="contact-titre" style={{ maxWidth: "11ch" }}>Parlons de votre projet.</h2>
          <p>Décrivez votre situation en quelques lignes. Le diagnostic est un appel gratuit de 30 minutes, sans engagement. Vous recevez un compte rendu écrit avec trois priorités sous 48 heures.</p>
          <div className="ct__l">
            <a href="/contact/" className="btn btn--dark">Réserver un diagnostic gratuit →</a>
            <a href={`tel:${tn.phoneE164}`} className="btn btn--dark">Appeler le <span className="num">{tn.phone}</span></a>
            <a href={`mailto:${SITE.email}`} className="btn btn--dark">M’écrire un courriel</a>
          </div>
        </div>
        <div className="ct__f">
          <p className="lab">M’écrire ici</p>
          <h3>Décrivez votre projet.</h3>
          <p>Le formulaire ouvre votre messagerie avec un message prérempli. Je le lis moi-même.</p>
          <QuoteFormCard />
        </div>
      </div>
    </section>
  );
}
