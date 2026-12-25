import { Reviews } from "@/components/Reviews";

/** Avis clients sur l'accueil : mêmes avis et même source que la page /avis/. */
export function ReviewsBand() {
  return (
    <section className="sx" id="avis" aria-labelledby="avis-titre">
      <div className="container">
        <div className="sx-head">
          <h2 id="avis-titre">Ce que disent mes clients.</h2>
          <p>Des avis publics, lisibles sur ma fiche Google. <a href="/avis/">Voir la page des avis</a>.</p>
        </div>
        <Reviews />
      </div>
    </section>
  );
}
