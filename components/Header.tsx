"use client";

import { useEffect, useRef, useState } from "react";
import { Briefcase, ChevronDown, GraduationCap, Home, Menu, Pencil, Star, Tag, User, X, type LucideIcon } from "lucide-react";
import { SITE } from "@/lib/data";
import { MENU, type MenuIcon } from "@/lib/nav";

// Pictogrammes en trait (24 × 24, trait 1,8, bouts ronds), affichés à 21 px dans la barre.
const ICONS: Record<MenuIcon, LucideIcon> = { home: Home, tag: Tag, briefcase: Briefcase, star: Star, pencil: Pencil, school: GraduationCap, user: User };
const STROKE = 1.8;

/** Bandeau d'annonce (défile avec la page) puis barre collante : marque, menu à icônes et sous-menus, bouton Contact. */
export function Header() {
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState<string | null>(null);
  const nav = useRef<HTMLElement>(null);

  // Un sous-menu se ferme à Échap et au clic en dehors de la barre.
  useEffect(() => {
    if (!sub && !open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      // Le focus revient au bouton qui a ouvert le sous-menu, sinon au bouton du panneau mobile.
      const opener = (sub ? nav.current?.querySelector<HTMLElement>('li > button[aria-expanded="true"]') : null)
        ?? document.querySelector<HTMLElement>(".bar__toggle");
      setSub(null); setOpen(false); opener?.focus();
    };
    const onDown = (e: MouseEvent) => { if (!nav.current?.contains(e.target as Node)) setSub(null); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("mousedown", onDown); };
  }, [sub, open]);

  return (
    <>
      <div className="banner">
        <div className="container">
          <span>Depuis Hammamet (Tunisie) et Scott (Québec), pour la France, le Canada et la Tunisie.</span>
          <a href="/contact/">Me contacter →</a>
        </div>
      </div>
      <header className="bar">
        <div className="container">
          <a href="/" className="bar__brand">{SITE.name}</a>
          <nav aria-label="Navigation principale" ref={nav}>
            <ul className="bar__links">
              {MENU.map((m) => {
                const Icon = ICONS[m.icon];
                if (!m.children) {
                  return (
                    <li key={m.url}>
                      <a href={m.url}><Icon strokeWidth={STROKE} aria-hidden="true" />{m.label}</a>
                    </li>
                  );
                }
                const isOpen = sub === m.url;
                const id = `sub-${m.icon}`;
                return (
                  <li key={m.url} onMouseEnter={() => setSub(m.url)} onMouseLeave={() => setSub(null)}
                    onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setSub(null); }}>
                    <button type="button" aria-expanded={isOpen} aria-controls={id} onClick={() => setSub(isOpen ? null : m.url)}>
                      <Icon strokeWidth={STROKE} aria-hidden="true" />
                      {m.label}
                      <ChevronDown className="chev" strokeWidth={2.4} aria-hidden="true" />
                    </button>
                    <ul id={id} className="bar__sub" data-open={isOpen}>
                      {m.children.map((c) => (
                        <li key={c.url + c.label}><a href={c.url}>{c.label}</a></li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="bar__end">
            <a href="/contact/" className="btn btn--primary btn--sm">Contact</a>
            <button type="button" className="bar__toggle" aria-expanded={open} aria-controls="bar-panel" onClick={() => setOpen((v) => !v)}>
              {open ? <X size={18} strokeWidth={2.4} aria-hidden="true" /> : <Menu size={18} strokeWidth={2.4} aria-hidden="true" />}
              {open ? "Fermer" : "Menu"}
            </button>
          </div>
        </div>
        <div id="bar-panel" className="bar__panel" data-open={open}>
          <div className="container">
            <ul>
              {MENU.map((m) => {
                const Icon = ICONS[m.icon];
                return (
                  <li key={m.url}>
                    <a href={m.url} onClick={() => setOpen(false)}><Icon strokeWidth={STROKE} aria-hidden="true" />{m.label}</a>
                    {m.children && (
                      <ul style={{ padding: 0 }}>
                        {m.children.slice(1).map((c) => (
                          <li key={c.url}><a className="sub" href={c.url} onClick={() => setOpen(false)}>{c.label}</a></li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
              <li><a href="/contact/" onClick={() => setOpen(false)}>Contact</a></li>
            </ul>
          </div>
        </div>
      </header>
    </>
  );
}
