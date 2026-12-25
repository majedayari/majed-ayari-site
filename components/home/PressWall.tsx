import { CERTIFICATIONS, PROOFS } from "@/lib/data";

/** Mosaïque de références vérifiables : conférence, publication, certifications en cours de validité.
 *  Pas de note ni d'avis Google ici tant que la fiche n'est pas rouverte : une tuile « note » pourra s'ajouter à ce moment-là. */
export function PressWall() {
  return (
    <section className="sx" id="references" aria-labelledby="references-titre">
      <div className="container">
        <div className="sx-head">
          <div>
            <span className="lab">Mes références</span>
            <h2 id="references-titre">Vu en conférence. <span>Et certifié.</span></h2>
          </div>
          <p>Je fais du SEO depuis 2013 et je parle français, arabe et anglais. Des références publiques : chacune renvoie à sa source.</p>
        </div>
        <div className="wall">
          {PROOFS.map((p, i) => (
            <a key={p.url} href={p.url} target="_blank" rel="noopener" className={`big ${i % 2 === 0 ? "on-a" : "on-b"}`}>
              <span className="mono">{p.kind}{p.dateLabel && ` · ${p.dateLabel}`}</span>
              <span className="q">{p.title}</span>
              <p>{p.detail}</p>
              <span className="golink">Source : {p.source} →</span>
            </a>
          ))}
          {CERTIFICATIONS.map((c) => {
            const body = (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {c.image && <img src={c.image} alt="" width={64} height={64} loading="lazy" />}
                <span className="cert">{c.name}</span>
                <span className="mono" style={{ color: "var(--color-muted)", marginTop: "auto" }}>{c.issuer}</span>
              </>
            );
            return c.url
              ? <a key={c.name} href={c.url} target="_blank" rel="noopener">{body}</a>
              : <div key={c.name}>{body}</div>;
          })}
        </div>
      </div>
    </section>
  );
}
