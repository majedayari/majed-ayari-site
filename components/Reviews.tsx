import { ArrowRight } from "lucide-react";
import { GBP, GOOGLE_REVIEWS } from "@/lib/data";

/**
 * Avis relevés sur la fiche Google (lib/data.ts) : texte exact, nombre d'avis, date du relevé et lien vers la source.
 * Aucune note affichée et aucun balisage Review ou AggregateRating : un site ne note pas ses propres avis.
 */
export function Reviews() {
  return (
    <div className="mt-6">
      <ul className="grid list-none gap-[18px] p-0 sm:grid-cols-2">
        {GOOGLE_REVIEWS.map((r) => (
          <li key={r.author} className="border border-ink/20 bg-cream p-6">
            <blockquote className="leading-relaxed text-ink">« {r.text} »</blockquote>
            <p className="mono mt-4 text-xs text-muted">{r.author} · avis Google, publié {r.when}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm leading-relaxed text-muted">
        {GOOGLE_REVIEWS.length} avis sur ma fiche Google, relevés le {GBP.reviewsCheckedOn}. Ils sont reproduits tels quels.
      </p>
      <p className="mt-4">
        <a href={GBP.mapsUrl} className="golink" target="_blank" rel="noopener">
          Lire les avis sur Google <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </p>
    </div>
  );
}
