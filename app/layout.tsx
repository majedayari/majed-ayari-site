import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SITE } from "@/lib/data";
import { siteJsonLd } from "@/lib/jsonld";
import { socialMeta } from "@/lib/og";
import { CurrencySwitch } from "@/components/CurrencySwitch";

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
    default: `${SITE.name} · Consultant marketing digital en Tunisie, SEO et Google Ads`,
    template: `%s · ${SITE.name}`,
  },
  description:
    "Majed Ayari, consultant marketing digital indépendant à Hammamet, en Tunisie : SEO depuis 2013, Google Ads, Meta Ads et IA. Diagnostic gratuit de 30 minutes.",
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
  ...socialMeta({
    url: "/",
    title: `${SITE.name} · Consultant marketing digital en Tunisie, SEO et Google Ads`,
    description: "Consultant marketing digital indépendant à Hammamet, en Tunisie. SEO, Google Ads, Meta Ads et IA. Diagnostic gratuit de 30 minutes.",
  }),
  robots: { index: true, follow: true },
};

const GTM_ID = "GTM-M75C26DN";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${lexend.variable} ${inter.variable} ${pacifico.variable} ${plex.variable}`}>
      <head>
        {/* Google Tag Manager, demandé par Majed le 24/12/2026. L'événement gtm.js est poussé avant le chargement du conteneur. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});`,
          }}
        />
        <script async src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
      </head>
      <body>
        <noscript>
          <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} title="Google Tag Manager" />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
        {children}
        <CurrencySwitch />
      </body>
    </html>
  );
}
