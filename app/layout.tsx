import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SITE } from "@/lib/data";
import { siteJsonLd } from "@/lib/jsonld";

// Polices auto-hébergées (public/fonts) : le build ne dépend pas de Google Fonts.
const lexend = localFont({ src: "../public/fonts/lexend-latin.woff2", weight: "100 900", variable: "--font-lexend", display: "swap" });
const inter = localFont({ src: "../public/fonts/inter-latin.woff2", weight: "100 900", variable: "--font-inter", display: "swap" });
const pacifico = localFont({ src: "../public/fonts/pacifico-latin.woff2", weight: "400", variable: "--font-pacifico", display: "swap" });
const plex = localFont({
  src: [
    { path: "../public/fonts/ibm-plex-mono-500-latin.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/ibm-plex-mono-600-latin.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-plex",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} · Consultant marketing digital, SEO et Google Ads`,
    template: `%s · ${SITE.name}`,
  },
  description:
    "Majed Ayari, consultant SEO, Google Ads et référencement IA basé en Tunisie (Hammamet), pour les entreprises françaises et canadiennes : un consultant senior francophone, à une heure de Paris.",
  keywords: [
    "consultant SEO",
    "Google Ads",
    "Meta Ads",
    "GEO",
    "visibilité IA",
    "achat média",
    "Québec",
    "Tunisie",
    "Majed Ayari",
  ],
  authors: [{ name: SITE.name }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} · Consultant marketing digital, SEO et Google Ads`,
    description:
      "Consultant SEO, Google Ads et IA basé en Tunisie, pour les entreprises françaises et canadiennes.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} · Consultant marketing digital, SEO et Google Ads`,
    description:
      "Consultant SEO, Google Ads et IA basé en Tunisie, pour les entreprises françaises et canadiennes.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${lexend.variable} ${inter.variable} ${pacifico.variable} ${plex.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
