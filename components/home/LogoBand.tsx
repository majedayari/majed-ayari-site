import { CLIENT_LOGOS } from "@/lib/data";

// Logos clients (public/logos), en couleurs sur fond clair. La liste est rendue deux fois : le défilement CSS avance de 50 % puis reprend sans saut.
const LOGOS = [
  { name: "Groupe GEFOR", src: "/logos/gefor.svg", width: 170, height: 30 },
  { name: "KPAX", src: "/logos/kpax.webp", width: 450, height: 160 },
  { name: "Clean Car", src: "/logos/clean-car.webp", width: 659, height: 160 },
  { name: "Axed Portes Automatiques", src: "/logos/axed.webp", width: 198, height: 78 },
  { name: "Windward Yachts", src: "/logos/windward-yachts.svg", width: 72, height: 72 },
  { name: "Laxmi Digital", src: "/logos/laxmi-digital.webp", width: 104, height: 41 },
  { name: "Renov8Experts", src: "/logos/renov8experts.webp", width: 228, height: 160 },
  { name: "Plantes & Parfums Provence", src: "/logos/plantes-et-parfums.webp", width: 256, height: 48 },
  { name: "Vy & Co", src: "/logos/vy-and-co.webp", width: 392, height: 160 },
  { name: "Tranquille Émile", src: "/logos/tranquille-emile.svg", width: 160, height: 160 },
  { name: "Guirled", src: "/logos/guirled.svg", width: 225, height: 64 },
];

function Items({ hidden }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined}>
      {LOGOS.map((l) => (
        <li key={l.name}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={l.src} alt={hidden ? "" : l.name} width={l.width} height={l.height} loading="lazy" />
        </li>
      ))}
      {CLIENT_LOGOS.map((name) => (<li key={name} className="txt">{name}</li>))}
    </ul>
  );
}

export function LogoBand() {
  return (
    <section className="logos" aria-label="Clients">
      <div className="container">
        <p className="mono">Ils me font confiance</p>
      </div>
      <div className="logos__view">
        <div className="logos__track">
          <Items />
          <Items hidden />
        </div>
      </div>
    </section>
  );
}
