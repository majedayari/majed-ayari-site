"use client";

import { useState } from "react";
import { SITE } from "@/lib/data";
import { NAV } from "@/lib/nav";

/** Bandeau (défile avec la page) puis barre collante : le bandeau se retire au défilement. */
export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="banner">
        <div className="container">
          <span>Depuis Hammamet (Tunisie) et Scott (Québec), pour la France, le Canada et la Tunisie.</span>
          <a href="/contact/">Me contacter</a>
        </div>
      </div>
      <header className="bar">
        <div className="container">
          <a href="/" className="bar__brand">{SITE.name}</a>
          <nav aria-label="Navigation principale">
            <ul className="bar__links">
              {NAV.map((l) => (
                <li key={l.url}><a href={l.url}>{l.label}</a></li>
              ))}
            </ul>
          </nav>
          <div className="bar__end">
            <a href="/contact/" className="btn btn--primary">Réserver un diagnostic</a>
            <button
              type="button"
              className="bar__toggle"
              aria-expanded={open}
              aria-controls="bar-panel"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? "Fermer" : "Menu"}
            </button>
          </div>
        </div>
        <div id="bar-panel" className="bar__panel" data-open={open}>
          <div className="container">
            <ul>
              {NAV.map((l) => (
                <li key={l.url}><a href={l.url} onClick={() => setOpen(false)}>{l.label}</a></li>
              ))}
              <li><a href="/contact/" onClick={() => setOpen(false)}>Réserver un diagnostic</a></li>
            </ul>
          </div>
        </div>
      </header>
    </>
  );
}
