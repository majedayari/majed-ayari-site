import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HeroXL } from "@/components/home/HeroXL";
import { LogoBand } from "@/components/home/LogoBand";
import { PressWall } from "@/components/home/PressWall";
import { Constat } from "@/components/home/Constat";
import { QuoteBand } from "@/components/home/QuoteBand";
import { Offers } from "@/components/home/Offers";
import { ProofRows } from "@/components/home/ProofRows";
import { ExpertiseList } from "@/components/home/ExpertiseList";
import { Audience } from "@/components/home/Audience";
import { SoloOrAgency } from "@/components/home/SoloOrAgency";
import { Diagnostic } from "@/components/home/Diagnostic";
import { LocalAnchor } from "@/components/home/LocalAnchor";
import { ReviewsBand } from "@/components/home/ReviewsBand";
import { GuideAccordion } from "@/components/home/GuideAccordion";
import { FaqSplit } from "@/components/home/FaqSplit";
import { ContactXL } from "@/components/home/ContactXL";
import { homeJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** Accueil : simple assemblage. Chaque section lit ses données dans lib/ (aucun texte chiffré saisi ici). */
export default function Home() {
  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }} />
      <main>
        <HeroXL />
        <LogoBand />
        <Constat />
        <Audience />
        <ExpertiseList />
        <SoloOrAgency />
        <Diagnostic />
        <Offers />
        <ProofRows />
        <QuoteBand />
        <GuideAccordion />
        <PressWall />
        <ReviewsBand />
        <LocalAnchor />
        <FaqSplit />
        <ContactXL />
      </main>
      <Footer />
    </>
  );
}
