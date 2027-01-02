import { CAREER, CERTIFICATIONS, EDUCATION, FAQS, GBP, ICPS, NAMESAKES, OFFICES, PROOFS, SITE, SOCIALS, TOOLS } from "@/lib/data";
import { sameAsOf, thing } from "@/lib/entities";
import { formuleOffers, offerCatalog, offersOfPage } from "@/lib/offers";
import { ogImage } from "@/lib/og";
import { AD_CASES } from "@/lib/proofs";
import { SERVICE_ENTITIES, type LinkedEntity } from "@/lib/serviceEntities";

const postal = (o: (typeof OFFICES)[number]) => ({
  "@type": "PostalAddress",
  ...(o.street && { streetAddress: o.street }),
  ...(o.postalCode && { postalCode: o.postalCode }),
  addressLocality: o.locality,
  addressRegion: o.region,
  addressCountry: o.countryCode,
});
import { breadcrumbsOf, hubItems, isPublished, type SitePage } from "@/lib/structure";
import { getCase } from "@/lib/cases";
import { getContent } from "@/lib/pageContent";

export const PERSON_ID = `${SITE.url}/#majed-ayari`;
export const WEBSITE_ID = `${SITE.url}/#website`;
const SERVICE_ID = `${SITE.url}/#service`;
const AREA_SERVED = ["Tunisie", "France", "Canada"].map((c) => thing(c, "Country"));
const EVENT_ID = `${SITE.url}/#seo-camp-day-lille-2019`;
const abs = (url: string) => `${SITE.url}${url}`;
/** Chaque page est reliée à la même entité Person (désambiguïsation du nom). */
const PAGE_OWNER = { author: { "@id": PERSON_ID }, publisher: { "@id": PERSON_ID } };

/** « Search engine optimization (Q180711) » → entité avec sameAs Wikidata et Wikipédia (lib/entities.ts). */
function aboutOf(about: string) {
  if (!about) return undefined;
  if (about.includes("(Person)")) return { "@id": PERSON_ID };
  const node = thing(about);
  const q = about.match(/\((Q\d+)\)\s*$/)?.[1];
  // Identifiant donné par la structure mais absent de la table : on garde au moins le lien Wikidata.
  return !("sameAs" in node) && q ? { ...node, sameAs: [`https://www.wikidata.org/wiki/${q}`] } : node;
}

const imageOf = (p: SitePage) => ({ "@type": "ImageObject", url: abs(ogImage(p.url)), width: 1200, height: 630 });

/** Article rédigé : about et mentions vérifiés (lib/serviceEntities.ts), sinon l'entité de la structure. */
function articleEntities(p: SitePage, about: ReturnType<typeof aboutOf>) {
  const linked = isPublished(p) ? SERVICE_ENTITIES[p.id] : undefined;
  const node = (x: LinkedEntity) => ({ "@type": "Thing", name: x.name, ...(x.sameAs.length && { sameAs: x.sameAs }) });
  return linked ? { about: linked.about.map(node), mentions: linked.mentions.map(node) } : about && { about };
}

function articleDates(p: SitePage) {
  const content = getContent(p.id);
  return content?.published && isPublished(p) ? { datePublished: content.published, dateModified: content.published, description: content.meta } : {};
}

/** Titre du HowTo des pages qui contiennent des étapes. */
const HOWTO: Record<string, string> = { H03: "Un projet SEO ou Google Ads en cinq étapes", "R-A01": "Ajouter une carte dans Google Ads depuis la Tunisie", C01: "Vérifier ce que Google Ads compte comme conversion", C03: "Vérifier ce que Meta Ads compte et cherche", "R-A00": "Créer sa première campagne Google Ads", "R-A05": "Vérifier un compte Google Ads sans conversion", "R-M01": "Vérifier vos conversions dans GA4 et Google Ads" };

/** Type principal = 1er type du StructuredDataProfile seovoc (colonne « schema »). */
function mainEntity(p: SitePage) {
  const type = p.schema.split(/[\s+;(]/)[0];
  const base = { "@id": `${abs(p.url)}#main`, name: p.h1, url: abs(p.url) };
  const about = aboutOf(p.about);
  switch (type) {
    case "Service": {
      const offers = isPublished(p) ? offersOfPage(p.id) : [];
      return { ...base, "@type": "Service", serviceType: p.silo === "/pour/" ? p.about : p.label, provider: { "@id": PERSON_ID }, areaServed: AREA_SERVED, audience: ICPS.map((i) => ({ "@type": "Audience", audienceType: i.label })), ...(offers.length && { offers }) };
    }
    case "Course":
      return { ...base, "@type": "Course", description: p.h1, provider: { "@id": PERSON_ID }, inLanguage: "fr", ...(about && { about }) };
    case "Article": {
      const cs = getCase(p.id);
      return {
        ...base,
        "@type": "Article",
        headline: p.h1,
        author: { "@id": PERSON_ID },
        publisher: { "@id": PERSON_ID },
        image: imageOf(p),
        mainEntityOfPage: { "@id": `${abs(p.url)}#webpage` },
        inLanguage: "fr",
        ...(cs
          ? {
              datePublished: cs.datePublished,
              description: cs.summary,
              about: [{ "@type": "Organization", name: cs.client, url: cs.clientUrl }, ...(about ? [about] : [])],
            }
          : { ...articleEntities(p, about), ...articleDates(p) }),
      };
    }
    case "ProfilePage":
      return { ...base, "@type": "ProfilePage", dateModified: "2026-12-31", mainEntity: { "@id": PERSON_ID } };
    case "CollectionPage":
      return {
        ...base,
        "@type": "CollectionPage",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: hubItems(p).map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, url: abs(c.url) })),
        },
      };
    case "ContactPage":
      return { ...base, "@type": "ContactPage" };
    default:
      return { ...base, "@type": "WebPage", ...(about && { about }) };
  }
}

export function pageJsonLd(p: SitePage) {
  const content = getContent(p.id);
  const main = mainEntity(p);
  // Si l'entité principale est déjà une page (WebPage, ProfilePage, CollectionPage, ContactPage), on n'ajoute pas un second nœud de page.
  const isPageType = ["WebPage", "ProfilePage", "CollectionPage", "ContactPage"].includes(main["@type"]);
  const about = aboutOf(p.about);
  const linked = isPublished(p) ? SERVICE_ENTITIES[p.id] : undefined;
  const toThing = (x: LinkedEntity) => ({ "@type": "Thing", name: x.name, ...(x.sameAs.length && { sameAs: x.sameAs }) });
  const pageProps = {
    url: abs(p.url),
    inLanguage: "fr",
    isPartOf: { "@id": WEBSITE_ID },
    ...PAGE_OWNER,
    primaryImageOfPage: imageOf(p),
    breadcrumb: { "@id": `${abs(p.url)}#breadcrumb` },
    // Pages de service rédigées : about et mentions viennent du rapport d'entités de la page (lib/serviceEntities.ts).
    ...(linked
      ? { about: linked.about.map(toThing), mentions: linked.mentions.map(toThing) }
      : { ...(about && { about }), ...(p.mentions.length && { mentions: p.mentions.map((m) => thing(m)) }) }),
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      ...(isPageType ? [{ ...pageProps, ...main, ...(p.id === "H04" && isPublished(p) && { mainEntity: { "@id": `${abs(p.url)}#catalogue` } }) }] : [{ "@type": "WebPage", "@id": `${abs(p.url)}#webpage`, name: p.h1, mainEntity: { "@id": `${abs(p.url)}#main` }, ...pageProps }, main]),
      ...(p.id === "H04" && isPublished(p) ? [offerCatalog()] : []),
      ...(content && isPublished(p) && HOWTO[p.id]
        ? [
            {
              "@type": "HowTo",
              "@id": `${abs(p.url)}#howto`,
              name: HOWTO[p.id],
              step: content.sections
                .flatMap((sec) => sec.blocks)
                .flatMap((b) => (b.type === "steps" ? b.items : []))
                .map((it, i) => ({ "@type": "HowToStep", position: i + 1, name: it.title, text: it.text })),
            },
          ]
        : []),
      ...(content?.faq.length && isPublished(p)
        ? [
            {
              "@type": "FAQPage",
              "@id": `${abs(p.url)}#faq`,
              mainEntity: content.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            },
          ]
        : []),
      {
        "@type": "BreadcrumbList",
        "@id": `${abs(p.url)}#breadcrumb`,
        itemListElement: breadcrumbsOf(p.url).map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: abs(c.url) })),
      },
    ],
  };
}

/** Graphe global (layout) : Person + WebSite + ProfessionalService, @id stables. */
export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: SITE.name,
      givenName: "Majed",
      familyName: "Ayari",
      alternateName: "Majed Ayari consultant SEO",
      jobTitle: SITE.role,
      description: `Consultant SEO, GEO, Google Ads et Meta Ads. ${SITE.workFrom}`,
      disambiguatingDescription: SITE.disambiguation,
      // « Personne différente de » : propriété OWL écrite en IRI complète, car schema.org n'a pas d'équivalent à l'inverse de sameAs.
      "http://www.w3.org/2002/07/owl#differentFrom": NAMESAKES.map((n) => ({
        "@type": "Person",
        ...(n.wikidata && { "@id": `http://www.wikidata.org/entity/${n.wikidata}` }),
        name: n.name,
        description: n.description,
        ...(n.wikidata ? { sameAs: [`https://www.wikidata.org/wiki/${n.wikidata}`, n.url] } : { url: n.url }),
      })),
      url: `${SITE.url}/a-propos/`,
      mainEntityOfPage: `${SITE.url}/a-propos/`,
      worksFor: { "@id": SERVICE_ID },
      // Postes passés, dates identiques à LinkedIn et à la page À propos (motif Role de schema.org).
      alumniOf: CAREER.filter((j) => j.org && j.end).map((j) => ({
        "@type": "OrganizationRole",
        roleName: j.role,
        startDate: j.start,
        endDate: j.end,
        alumniOf: { "@type": "Organization", name: j.org, ...(sameAsOf(j.org!) && { sameAs: sameAsOf(j.org!) }) },
      })).concat([
        {
          "@type": "OrganizationRole",
          roleName: EDUCATION.degree,
          startDate: EDUCATION.start,
          endDate: EDUCATION.end,
          alumniOf: { "@type": "CollegeOrUniversity", name: EDUCATION.school },
        },
      ]),
      email: `mailto:${SITE.email}`,
      telephone: OFFICES.map((o) => o.phoneE164),
      // Lieu de travail : Hammamet (une seule adresse)
      workLocation: OFFICES.map((o) => ({ "@type": "Place", name: `${o.locality}, ${o.country}`, address: postal(o), ...(sameAsOf(o.locality) && { sameAs: sameAsOf(o.locality) }) })),
      image: `${SITE.url}${SITE.photo}`,
      // Entités reliées à Wikidata et à Wikipédia quand elles sont dans lib/entities.ts, nom seul sinon.
      knowsAbout: Array.from(new Set(["SEO", "GEO", "Google Ads", "Display & Video 360", "Meta Ads", "Suivi des conversions", ...TOOLS])).map((k) => thing(k)),
      // Langues déclarées par Majed le 24/12/2026.
      knowsLanguage: [
        { "@type": "Language", name: "Français", alternateName: "fr" },
        { "@type": "Language", name: "Arabe", alternateName: "ar" },
        { "@type": "Language", name: "Anglais", alternateName: "en" },
      ],
      hasCredential: CERTIFICATIONS.map((c) => ({
        "@type": "EducationalOccupationalCredential",
        name: c.name,
        credentialCategory: "certification",
        recognizedBy: { "@type": "Organization", name: c.issuer, url: c.issuerUrl, ...(sameAsOf(c.issuer) && { sameAs: sameAsOf(c.issuer) }) },
        ...(c.url && { url: c.url }),
        ...(c.credentialId && { identifier: c.credentialId }),
        ...(c.image && { image: `${SITE.url}${c.image}` }),
      })),
      // sameAs : uniquement des profils fournis par Majed / vérifiés (06/10/2026)
      // L'identifiant Google /g/… désigne la fiche d'établissement : il est porté par ProfessionalService, pas par la personne.
      sameAs: SOCIALS.map((s) => s.href),
      performerIn: { "@id": EVENT_ID },
      subjectOf: PROOFS.map((p) => ({ "@id": p.url })),
    },
    {
      "@type": "Event",
      "@id": EVENT_ID,
      name: "SEO CAMP Day Lille",
      startDate: "2019-01-11",
      eventStatus: "https://schema.org/EventScheduled",
      location: { "@type": "Place", name: "Lille", address: { "@type": "PostalAddress", addressLocality: "Lille", addressCountry: "FR" } },
      organizer: { "@type": "Organization", name: "SEO CAMP", alternateName: "FePSeM", url: "https://fepsem.org/" },
      performer: { "@id": PERSON_ID },
    },
    {
      "@type": "Article",
      "@id": PROOFS[0].url,
      url: PROOFS[0].url,
      headline: "Retour sur le SEO CAMP Day de Lille du 11 janvier 2019",
      publisher: { "@type": "Organization", name: "Axecibles", url: "https://www.axecibles.com/" },
      about: { "@id": EVENT_ID },
      mentions: { "@id": PERSON_ID },
    },
    {
      "@type": "Book",
      "@id": PROOFS[1].url,
      url: PROOFS[1].url,
      name: "Les secrets du netlinking révélés par 9 experts SEO",
      bookFormat: "https://schema.org/EBook",
      inLanguage: "fr",
      publisher: { "@type": "Organization", name: "Rocketlinks", url: "https://www.rocketlinks.com/" },
      contributor: [{ "@id": PERSON_ID }, { "@type": "Person", name: "Olivier Andrieu" }, { "@type": "Person", name: "Olivier Duffez" }],
    },
    { "@type": "WebSite", "@id": WEBSITE_ID, url: SITE.url, name: SITE.name, inLanguage: "fr", about: { "@id": PERSON_ID }, publisher: { "@id": PERSON_ID } },
    {
      "@type": "ProfessionalService",
      "@id": SERVICE_ID,
      // Nom identique à la fiche Google (cohérence NAP) ; libellé long en alternateName
      name: GBP.name,
      alternateName: `${SITE.name} — ${SITE.role}`,
      disambiguatingDescription: `Activité de conseil de Majed Ayari, consultant en marketing digital à Hammamet, en Tunisie : ${SITE.role.replace("Consultant ", "")}.`,
      identifier: { "@type": "PropertyValue", propertyID: "Google Knowledge Graph ID", value: GBP.kgId },
      url: SITE.url,
      telephone: OFFICES.map((o) => o.phoneE164),
      hasMap: GBP.mapsUrl,
      image: `${SITE.url}${SITE.photo}`,
      sameAs: [GBP.mapsUrl, `https://www.google.com/search?kgmid=${GBP.kgId}`],
      geo: { "@type": "GeoCoordinates", latitude: GBP.geo.lat, longitude: GBP.geo.lng },
      founder: { "@id": PERSON_ID },
      address: OFFICES.map(postal),
      areaServed: AREA_SERVED,
      knowsAbout: ["SEO", "GEO", "Google Ads", "Meta Ads", "Suivi des conversions", "Marketing automation"].map((k) => thing(k)),
    },
  ],
};

/** Accueil : page, FAQ affichée, formules à prix affichés et captures de la section Preuves. */
export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE.url}/#webpage`,
      url: `${SITE.url}/`,
      name: `${SITE.name} · Consultant marketing digital en Tunisie, SEO et Google Ads`,
      inLanguage: "fr",
      isPartOf: { "@id": WEBSITE_ID },
      ...PAGE_OWNER,
      about: { "@id": PERSON_ID },
      mainEntity: { "@id": SERVICE_ID },
      primaryImageOfPage: { "@type": "ImageObject", url: abs(ogImage("/")), width: 1200, height: 630 },
      mentions: ["Marketing numérique", "Tunisie", "SEO", "GEO", "Google Ads", "Meta Ads", "Suivi des conversions", "n8n", "ChatGPT"].map((m) => thing(m)),
      hasPart: AD_CASES.map((c) => ({ "@id": abs(c.img) })),
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE.url}/#faq`,
      mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
    },
    {
      "@type": "OfferCatalog",
      "@id": `${SITE.url}/#formules`,
      name: "Formules mensuelles",
      url: `${SITE.url}/tarifs/#formules`,
      itemListElement: formuleOffers(),
    },
    ...AD_CASES.map((c) => ({
      "@type": "ImageObject",
      "@id": abs(c.img),
      contentUrl: abs(c.img),
      url: abs(c.img),
      name: `${c.channel} · ${c.sector} : ${c.value}`,
      caption: c.detail,
      description: c.alt,
      width: c.w,
      height: c.h,
      inLanguage: "fr",
      creator: { "@id": PERSON_ID },
      about: thing(c.channel.replace(/^Référencement IA \(GEO\)$/, "GEO").replace(/^Automatisation IA$/, "Workflow")),
    })),
  ],
};
