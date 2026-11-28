import { getById, type SitePage } from "@/lib/structure";

/** Encart « Tunisie » propre à chaque page (source : majed-ayari-structure/tunisie.py).
 *  Cible : le client en France ou au Québec qui cherche un prestataire en Tunisie. */
export function TunisiaNote({ page }: { page: SitePage }) {
  if (!page.tunisie) return null;
  const { title, text, link } = page.tunisie;
  const target = getById(link);
  return (
    <aside aria-labelledby={`tn-${page.id}`} className="tn">
      <div className="container">
        <h2 id={`tn-${page.id}`}>{title}</h2>
        <p>{text}</p>
        {target && (
          <p style={{ marginTop: "var(--space-sm)" }}>
            {/* Ancre = requête primaire de la page cible (règle de maillage seovoc) */}
            <a href={target.url}>{target.primaryQuery}</a>
          </p>
        )}
      </div>
    </aside>
  );
}
