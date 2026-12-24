import { ArrowUpRight } from "lucide-react";
import { USPS } from "@/lib/data";

/** Arguments de différenciation : seules les USP prouvées s'affichent (statut dans lib/data.ts). */
export function Differentiators({ compact = false }: { compact?: boolean }) {
  const shown = USPS.filter((u) => u.statut === "prouvee");
  return (
    <section aria-labelledby="differences" className="sx">
      <div className="container-content">
        <span className="lab">Mes différences</span>
        <h2 id="differences">Ce qui me <span className="accent-line">distingue</span></h2>
        <ul className="mt-10 grid gap-[18px] md:grid-cols-3">
          {shown.map((u) => (
            <li key={u.id} className="flex flex-col border border-ink/15 bg-cream p-6">
              <p className="font-display text-xl font-extrabold tracking-tight">{u.title}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{u.text}</p>
              <p className="mono mt-4 text-accent">{u.proof}</p>
              {u.href && (
                <a href={u.href} className="golink mt-4 self-start">
                  Voir la preuve <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
