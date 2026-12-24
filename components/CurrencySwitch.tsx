"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { currencyOf, formatPrice, PRICE_RE, toNumber, type Currency } from "@/lib/currency";

const KEY = "ma-pays";
const BOT = /bot|crawl|spider|slurp|lighthouse|inspectiontool|headless/i;

/** Pays du visiteur : paramètre ?pays=FR (aperçu), sinon mémoire de la visite, sinon /geo.php. */
async function country(): Promise<string | null> {
  const forced = new URLSearchParams(window.location.search).get("pays");
  if (forced && /^[a-z]{2}$/i.test(forced)) {
    sessionStorage.setItem(KEY, forced.toUpperCase());
    return forced.toUpperCase();
  }
  const saved = sessionStorage.getItem(KEY);
  if (saved) return saved;
  try {
    const r = await fetch("/geo.php", { cache: "no-store" });
    if (!r.ok) return null;
    const c = String((await r.json()).country ?? "");
    if (!/^[A-Z]{2}$/.test(c)) return null;
    sessionStorage.setItem(KEY, c);
    return c;
  } catch {
    return null;
  }
}

function apply(cur: Currency) {
  document.documentElement.dataset.cur = cur;
  if (cur === "TND") return;
  document.querySelectorAll<HTMLElement>("[data-price]").forEach((el) => {
    el.textContent = formatPrice(Number(el.dataset.min), Number(el.dataset.max), cur);
  });
  // Listes déroulantes (budget du formulaire) : le libellé suit la devise, la valeur envoyée reste en dinars.
  document.querySelectorAll<HTMLOptionElement>("option").forEach((o) => {
    const src = o.dataset.dt ?? o.textContent ?? "";
    if (!/\bDT\b/.test(src)) return;
    o.dataset.dt = src;
    o.value = src;
    o.textContent = src.replace(PRICE_RE, (_m, a: string, b?: string) => formatPrice(toNumber(a), toNumber(b ?? a), cur));
  });
}

/** Remplace les prix en dinars par la devise du pays du visiteur. Sans réponse du serveur, rien ne change. */
export function CurrencySwitch() {
  const pathname = usePathname();
  useEffect(() => {
    if (BOT.test(navigator.userAgent)) return;
    let alive = true;
    country().then((c) => {
      if (alive) apply(currencyOf(c));
    });
    return () => {
      alive = false;
    };
  }, [pathname]);
  return null;
}
