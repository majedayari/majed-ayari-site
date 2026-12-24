import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { SITE } from "@/lib/data";

/** Image de partage d'une page : public/og/<slug>.png (scripts/og-images.py), sinon celle de l'accueil. */
export function ogImage(url: string) {
  const slug = url === "/" ? "accueil" : url.replace(/^\/|\/$/g, "").replace(/\//g, "--");
  const file = fs.existsSync(path.join(process.cwd(), "public", "og", `${slug}.png`)) ? slug : "accueil";
  return `/og/${file}.png`;
}

/** Balises Open Graph et Twitter complètes d'une page (Next ne fusionne pas openGraph entre layout et page). */
export function socialMeta(opts: { url: string; title: string; description: string; type?: "website" | "article" }): Pick<Metadata, "openGraph" | "twitter"> {
  const image = { url: ogImage(opts.url), width: 1200, height: 630, alt: opts.title, type: "image/png" };
  return {
    openGraph: {
      type: opts.type ?? "website",
      locale: "fr_FR",
      siteName: SITE.name,
      url: opts.url,
      title: opts.title,
      description: opts.description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description, images: [image.url] },
  };
}
