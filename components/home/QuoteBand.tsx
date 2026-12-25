import { SITE } from "@/lib/data";

/** Citation pleine largeur sur l'aplat secondaire : la phrase de positionnement du site (SITE.tagline). */
export function QuoteBand() {
  return (
    <section className="quoteband on-b" aria-label="En une phrase">
      <div className="container">
        <blockquote>
          <p>« {SITE.tagline} »</p>
          <footer className="mono">{SITE.name} · Hammamet et le Québec</footer>
        </blockquote>
      </div>
    </section>
  );
}
