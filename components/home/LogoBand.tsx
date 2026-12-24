import { CLIENT_LOGOS } from "@/lib/data";

// Mêmes logos que components/ClientLogos.tsx (public/logos), plus les clients nommés de CLIENT_LOGOS. Moins de cinq : bande fixe, sans défilement.
const LOGOS = [
  { name: "Groupe GEFOR", src: "/logos/gefor.svg", width: 170, height: 30 },
  { name: "Windward Yachts", src: "/logos/windward-yachts.svg", width: 72, height: 72 },
];

export function LogoBand() {
  return (
    <section className="logos" aria-label="Clients">
      <div className="container">
        <p className="mono">Ils me font confiance</p>
        <ul>
          {LOGOS.map((l) => (
            <li key={l.name}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={l.src} alt={l.name} width={l.width} height={l.height} loading="lazy" />
            </li>
          ))}
          {CLIENT_LOGOS.map((name) => (<li key={name} className="txt">{name}</li>))}
        </ul>
      </div>
    </section>
  );
}
