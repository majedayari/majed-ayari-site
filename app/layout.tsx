import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SITE } from "@/lib/data";
import { siteJsonLd } from "@/lib/jsonld";

// Polices auto-hébergées (app/fonts) : le build ne dépend plus de Google Fonts.
const poppins = localFont({
  src: [
    { path: "./fonts/poppins-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/poppins-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/poppins-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
});

const roboto = localFont({
  src: [
    { path: "./fonts/roboto-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/roboto-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/roboto-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-roboto",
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
    <html lang="fr" className={`${poppins.variable} ${roboto.variable}`}>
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
