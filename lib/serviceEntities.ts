/**
 * Entités des pages de service : 2 entités principales (about) et 8 secondaires (mentions) par page,
 * tirées des rapports d'entités des concurrents (dossiers seo-contentX-*), classées par score.
 * Écartés : noms de concurrents, liens du mauvais sens (magazine GEO, pixel d'image, optimisation mathématique),
 * termes génériques (stratégie, expert, entreprise) et entités sans identifiant vérifiable (Gemini, Meta Ads, ROAS).
 * Chaque identifiant et chaque page Wikipédia a été contrôlé dans l'API Wikidata le 24/12/2026.
 */
export type LinkedEntity = { name: string; sameAs: string[] };
const e = (name: string, q: string, wiki: string): LinkedEntity => ({ name, sameAs: [`https://www.wikidata.org/wiki/${q}`, wiki] });

export const SERVICE_ENTITIES: Record<string, { about: LinkedEntity[]; mentions: LinkedEntity[] }> = {
  // Hub Ressources. Identifiants vérifiés dans l'API Wikipédia le 31/12/2026.
  "R-00": {
    about: [
      e("Marketing numérique", "Q189507", "https://fr.wikipedia.org/wiki/Marketing_%C3%A9lectronique"),
      e("Google Ads", "Q271982", "https://fr.wikipedia.org/wiki/Google_Ads"),
    ],
    mentions: [
      e("Google Analytics", "Q220577", "https://fr.wikipedia.org/wiki/Google_Analytics"),
      e("Taux de conversion", "Q2604926", "https://fr.wikipedia.org/wiki/Taux_de_conversion"),
      e("Optimisation pour les moteurs de recherche", "Q180711", "https://fr.wikipedia.org/wiki/Optimisation_pour_les_moteurs_de_recherche"),
      e("Tunisie", "Q948", "https://fr.wikipedia.org/wiki/Tunisie"),
      { name: "Meta Ads", sameAs: [] },
    ],
  },
  // Identifiants vérifiés dans l'API Wikidata le 30/12/2026. La carte technologique n'a pas de fiche : nom seul.
  // Identifiants vérifiés dans l'API Wikidata le 31/12/2026. Performance Max n'a pas de fiche : nom seul.
  "R-A00": {
    about: [
      e("Google Ads", "Q271982", "https://fr.wikipedia.org/wiki/Google_Ads"),
      e("Publicité en ligne", "Q624902", "https://fr.wikipedia.org/wiki/Publicit%C3%A9_en_ligne"),
    ],
    mentions: [
      e("Google", "Q95", "https://fr.wikipedia.org/wiki/Google"),
      e("Tunisie", "Q948", "https://fr.wikipedia.org/wiki/Tunisie"),
      e("Coût par clic", "Q29778", "https://fr.wikipedia.org/wiki/Co%C3%BBt_par_clic"),
      e("Enchère", "Q177923", "https://fr.wikipedia.org/wiki/Ench%C3%A8re"),
      e("Mot clé", "Q1128340", "https://fr.wikipedia.org/wiki/Mot_cl%C3%A9"),
      e("Petite ou moyenne entreprise", "Q622439", "https://fr.wikipedia.org/wiki/Petite_ou_moyenne_entreprise"),
      e("Compte Google", "Q913902", "https://fr.wikipedia.org/wiki/Compte_Google"),
      { name: "Performance Max", sameAs: [] },
    ],
  },
  // Identifiants vérifiés dans l'API Wikidata le 01/01/2027.
  "R-S01": {
    about: [
      e("Optimisation pour les moteurs de recherche", "Q180711", "https://fr.wikipedia.org/wiki/Optimisation_pour_les_moteurs_de_recherche"),
      { name: "Prix du SEO", sameAs: [] },
    ],
    mentions: [
      e("Référencement", "Q1958286", "https://fr.wikipedia.org/wiki/R%C3%A9f%C3%A9rencement"),
      e("Tunisie", "Q948", "https://fr.wikipedia.org/wiki/Tunisie"),
      e("Concurrence", "Q319676", "https://fr.wikipedia.org/wiki/Concurrence"),
      e("Site web", "Q35127", "https://fr.wikipedia.org/wiki/Site_web"),
      e("Lien retour", "Q373952", "https://fr.wikipedia.org/wiki/Lien_retour"),
      e("Google", "Q95", "https://fr.wikipedia.org/wiki/Google"),
      { name: "Audit SEO", sameAs: [] },
    ],
  },
  // Identifiants vérifiés dans l'API Wikipédia/Wikidata le 31/12/2026. GA4 n'a pas de fiche propre : celle de Google Analytics.
  "R-M01": {
    about: [
      e("Google Analytics", "Q220577", "https://fr.wikipedia.org/wiki/Google_Analytics"),
      e("Google Ads", "Q271982", "https://fr.wikipedia.org/wiki/Google_Ads"),
      { name: "Suivi des conversions", sameAs: [] },
    ],
    mentions: [
      e("Google Tag Manager", "Q11775280", "https://fr.wikipedia.org/wiki/Google_Tag_Manager"),
      e("Google", "Q95", "https://fr.wikipedia.org/wiki/Google"),
      e("Cookie", "Q178995", "https://fr.wikipedia.org/wiki/Cookie_(informatique)"),
      e("Gestion de la relation client", "Q485643", "https://fr.wikipedia.org/wiki/Gestion_de_la_relation_client"),
      e("Enchère", "Q177923", "https://fr.wikipedia.org/wiki/Ench%C3%A8re"),
      e("Site web", "Q35127", "https://fr.wikipedia.org/wiki/Site_web"),
    ],
  },
  // Identifiants vérifiés dans l'API Wikidata le 02/01/2027.
  "R-C02": {
    about: [
      e("Marketing", "Q39809", "https://fr.wikipedia.org/wiki/Marketing"),
      e("Escroquerie", "Q7023752", "https://fr.wikipedia.org/wiki/Escroquerie"),
    ],
    mentions: [
      e("Site web", "Q35127", "https://fr.wikipedia.org/wiki/Site_web"),
      e("Référencement", "Q1958286", "https://fr.wikipedia.org/wiki/R%C3%A9f%C3%A9rencement"),
      e("Google", "Q95", "https://fr.wikipedia.org/wiki/Google"),
      e("Publicité", "Q37038", "https://fr.wikipedia.org/wiki/Publicit%C3%A9"),
      e("Google Ads", "Q271982", "https://fr.wikipedia.org/wiki/Google_Ads"),
      e("WordPress", "Q13166", "https://fr.wikipedia.org/wiki/WordPress"),
      e("Marketing numérique", "Q189507", "https://fr.wikipedia.org/wiki/Marketing_%C3%A9lectronique"),
      { name: "Back-office", sameAs: [] },
    ],
  },
  // Black Friday Q86483 et Cyber Monday Q112055 vérifiés dans l'API Wikidata le 01/01/2027.
  "R-A06": {
    about: [
      e("Black Friday", "Q86483", "https://fr.wikipedia.org/wiki/Black_Friday_(commerce)"),
      e("Publicité en ligne", "Q624902", "https://fr.wikipedia.org/wiki/Publicit%C3%A9_en_ligne"),
    ],
    mentions: [
      e("Google Ads", "Q271982", "https://fr.wikipedia.org/wiki/Google_Ads"),
      { name: "Meta Ads", sameAs: [] },
      { name: "Cyber Monday", sameAs: ["https://www.wikidata.org/wiki/Q112055"] },
      e("Commerce en ligne", "Q484847", "https://fr.wikipedia.org/wiki/Commerce_en_ligne"),
      { name: "Code de la consommation", sameAs: ["https://www.wikidata.org/wiki/Q2981492"] },
      { name: "Loi tunisienne n° 98-40 du 2 juin 1998", sameAs: [] },
      { name: "Coût pour mille affichages (CPM)", sameAs: [] },
    ],
  },
  "R-A05": {
    about: [
      e("Google Ads", "Q271982", "https://fr.wikipedia.org/wiki/Google_Ads"),
      e("Taux de conversion", "Q2604926", "https://fr.wikipedia.org/wiki/Taux_de_conversion"),
    ],
    mentions: [
      { name: "Suivi des conversions", sameAs: [] },
      { name: "Google Tag Assistant", sameAs: [] },
      { name: "Rapport sur les termes de recherche", sameAs: [] },
      e("Mot clé", "Q1128340", "https://fr.wikipedia.org/wiki/Mot_cl%C3%A9"),
      e("Coût par clic", "Q29778", "https://fr.wikipedia.org/wiki/Co%C3%BBt_par_clic"),
      e("Google", "Q95", "https://fr.wikipedia.org/wiki/Google"),
    ],
  },
  // Identifiants vérifiés dans l'API Wikidata le 30/12/2026. Meta Ads et ROAS n'ont pas de fiche : nom seul.
  C03: {
    about: [
      { name: "Meta Ads", sameAs: [] },
      e("Commerce en ligne", "Q484847", "https://fr.wikipedia.org/wiki/Commerce_en_ligne"),
    ],
    mentions: [
      e("Meta", "Q380", "https://fr.wikipedia.org/wiki/Meta_(entreprise)"),
      e("Facebook", "Q355", "https://fr.wikipedia.org/wiki/Facebook"),
      e("Instagram", "Q209330", "https://fr.wikipedia.org/wiki/Instagram"),
      e("Publicité en ligne", "Q624902", "https://fr.wikipedia.org/wiki/Publicit%C3%A9_en_ligne"),
      e("Reciblage publicitaire", "Q166305", "https://fr.wikipedia.org/wiki/Reciblage_publicitaire"),
      { name: "Pixel Meta", sameAs: [] },
      { name: "Paramètre d'attribution", sameAs: [] },
      { name: "Retour sur les dépenses publicitaires (ROAS)", sameAs: [] },
    ],
  },
  C01: {
    about: [
      e("Google Ads", "Q271982", "https://fr.wikipedia.org/wiki/Google_Ads"),
      { name: "Suivi des conversions", sameAs: [] },
    ],
    mentions: [
      e("Google", "Q95", "https://fr.wikipedia.org/wiki/Google"),
      e("Google Maps", "Q12013", "https://fr.wikipedia.org/wiki/Google_Maps"),
      { name: "Performance Max", sameAs: [] },
      { name: "Conversion « visites en magasin »", sameAs: [] },
      e("Publicité en ligne", "Q624902", "https://fr.wikipedia.org/wiki/Publicit%C3%A9_en_ligne"),
    ],
  },
  "R-A01": {
    about: [
      e("Google Ads", "Q271982", "https://fr.wikipedia.org/wiki/Google_Ads"),
      { name: "Carte technologique internationale", sameAs: [] },
    ],
    mentions: [
      e("Banque centrale de Tunisie", "Q600137", "https://fr.wikipedia.org/wiki/Banque_centrale_de_Tunisie"),
      e("Contrôle des changes", "Q634339", "https://fr.wikipedia.org/wiki/Contr%C3%B4le_des_changes"),
      e("Carte de paiement", "Q1436963", "https://fr.wikipedia.org/wiki/Carte_de_paiement"),
      e("Virement bancaire", "Q334501", "https://fr.wikipedia.org/wiki/Virement_bancaire"),
      e("Publicité en ligne", "Q624902", "https://fr.wikipedia.org/wiki/Publicit%C3%A9_en_ligne"),
      e("Google", "Q95", "https://fr.wikipedia.org/wiki/Google"),
      e("Tunisie", "Q948", "https://fr.wikipedia.org/wiki/Tunisie"),
    ],
  },
  S10: {
    about: [
      e("Référencement", "Q1958286", "https://fr.wikipedia.org/wiki/R%C3%A9f%C3%A9rencement"),
      e("Consultant", "Q15978655", "https://fr.wikipedia.org/wiki/Consultant"),
    ],
    mentions: [
      e("Audit", "Q181487", "https://fr.wikipedia.org/wiki/Audit"),
      e("Netlinking", "Q1569371", "https://fr.wikipedia.org/wiki/Netlinking"),
      e("Google", "Q95", "https://fr.wikipedia.org/wiki/Google"),
      e("Tunisie", "Q948", "https://fr.wikipedia.org/wiki/Tunisie"),
      e("Site web", "Q35127", "https://fr.wikipedia.org/wiki/Site_web"),
      e("ChatGPT", "Q115564437", "https://fr.wikipedia.org/wiki/ChatGPT"),
      e("Marketing digital", "Q189507", "https://fr.wikipedia.org/wiki/Marketing_%C3%A9lectronique"),
      e("Mots-clés", "Q1128340", "https://fr.wikipedia.org/wiki/Mot_cl%C3%A9"),
    ],
  },
  S20: {
    about: [
      e("Optimisation pour les moteurs génératifs (GEO)", "Q134083964", "https://fr.wikipedia.org/wiki/Optimisation_pour_les_moteurs_g%C3%A9n%C3%A9ratifs"),
      e("Intelligence artificielle", "Q11660", "https://fr.wikipedia.org/wiki/Intelligence_artificielle"),
    ],
    mentions: [
      e("Google", "Q95", "https://fr.wikipedia.org/wiki/Google"),
      e("Perplexity AI", "Q124333951", "https://fr.wikipedia.org/wiki/Perplexity_AI"),
      e("ChatGPT", "Q115564437", "https://fr.wikipedia.org/wiki/ChatGPT"),
      e("Aperçus IA de Google (AI Overviews)", "Q131861047", "https://fr.wikipedia.org/wiki/Aper%C3%A7us_IA"),
      e("Consultant", "Q15978655", "https://fr.wikipedia.org/wiki/Consultant"),
      e("Tunisie", "Q948", "https://fr.wikipedia.org/wiki/Tunisie"),
      e("Référencement", "Q1958286", "https://fr.wikipedia.org/wiki/R%C3%A9f%C3%A9rencement"),
      e("Audit", "Q181487", "https://fr.wikipedia.org/wiki/Audit"),
    ],
  },
  S30: {
    about: [
      e("Google Ads", "Q271982", "https://fr.wikipedia.org/wiki/Google_Ads"),
      e("Google", "Q95", "https://fr.wikipedia.org/wiki/Google"),
    ],
    mentions: [
      e("Référencement", "Q1958286", "https://fr.wikipedia.org/wiki/R%C3%A9f%C3%A9rencement"),
      e("Audit", "Q181487", "https://fr.wikipedia.org/wiki/Audit"),
      e("Intelligence artificielle", "Q11660", "https://fr.wikipedia.org/wiki/Intelligence_artificielle"),
      e("YouTube", "Q866", "https://fr.wikipedia.org/wiki/YouTube"),
      e("Marketing digital", "Q189507", "https://fr.wikipedia.org/wiki/Marketing_%C3%A9lectronique"),
      e("Publicité", "Q37038", "https://fr.wikipedia.org/wiki/Publicit%C3%A9"),
      e("Consultant", "Q15978655", "https://fr.wikipedia.org/wiki/Consultant"),
      e("Enchères", "Q177923", "https://fr.wikipedia.org/wiki/Ench%C3%A8re"),
    ],
  },
  S40: {
    about: [
      e("Meta", "Q380", "https://fr.wikipedia.org/wiki/Meta_(entreprise)"),
      e("Facebook", "Q355", "https://fr.wikipedia.org/wiki/Facebook"),
    ],
    mentions: [
      e("Consultant", "Q15978655", "https://fr.wikipedia.org/wiki/Consultant"),
      e("Publicité", "Q37038", "https://fr.wikipedia.org/wiki/Publicit%C3%A9"),
      e("Instagram", "Q209330", "https://fr.wikipedia.org/wiki/Instagram"),
      e("Google", "Q95", "https://fr.wikipedia.org/wiki/Google"),
      e("Google Ads", "Q271982", "https://fr.wikipedia.org/wiki/Google_Ads"),
      e("Marketing", "Q39809", "https://fr.wikipedia.org/wiki/Marketing"),
      e("Ciblage publicitaire", "Q1628411", "https://fr.wikipedia.org/wiki/Ciblage"),
      e("LinkedIn", "Q213660", "https://fr.wikipedia.org/wiki/LinkedIn"),
    ],
  },
  // Page recentrée sur les leads publicitaires le 30/12/2026 : identifiants vérifiés dans l'API Wikidata.
  // Mêmes identifiants que ceux déjà vérifiés pour les autres pages. Consent Mode et l'API Conversions n'ont pas de fiche Wikidata : page officielle de l'éditeur.
  P07: {
    about: [
      e("Externalisation", "Q61515", "https://fr.wikipedia.org/wiki/Externalisation"),
      e("Marketing numérique", "Q1323528", "https://fr.wikipedia.org/wiki/Marketing_num%C3%A9rique"),
    ],
    mentions: [
      e("Tunisie", "Q948", "https://fr.wikipedia.org/wiki/Tunisie"),
      e("France", "Q142", "https://fr.wikipedia.org/wiki/France"),
      e("Canada", "Q16", "https://fr.wikipedia.org/wiki/Canada"),
      e("Québec", "Q176", "https://fr.wikipedia.org/wiki/Qu%C3%A9bec"),
      e("Hammamet", "Q339535", "https://fr.wikipedia.org/wiki/Hammamet"),
      e("Référencement", "Q1958286", "https://fr.wikipedia.org/wiki/R%C3%A9f%C3%A9rencement"),
      e("Google Ads", "Q271982", "https://fr.wikipedia.org/wiki/Google_Ads"),
      e("Petite ou moyenne entreprise", "Q622439", "https://fr.wikipedia.org/wiki/Petite_ou_moyenne_entreprise"),
      e("Fuseau horaire", "Q12143", "https://fr.wikipedia.org/wiki/Fuseau_horaire"),
      e("Taxe sur la valeur ajoutée", "Q128635", "https://fr.wikipedia.org/wiki/Taxe_sur_la_valeur_ajout%C3%A9e"),
      e("Règlement général sur la protection des données", "Q1172506", "https://fr.wikipedia.org/wiki/R%C3%A8glement_g%C3%A9n%C3%A9ral_sur_la_protection_des_donn%C3%A9es"),
    ],
  },
  S50: {
    about: [
      e("Suivi des conversions", "Q1129450", "https://en.wikipedia.org/wiki/Conversion_tracking"),
      e("Google Tag Manager", "Q11775280", "https://fr.wikipedia.org/wiki/Google_Tag_Manager"),
    ],
    mentions: [
      e("Google", "Q95", "https://fr.wikipedia.org/wiki/Google"),
      e("Enchère", "Q177923", "https://fr.wikipedia.org/wiki/Ench%C3%A8re"),
      e("Navigateur web", "Q6368", "https://fr.wikipedia.org/wiki/Navigateur_web"),
      e("Google Analytics", "Q220577", "https://fr.wikipedia.org/wiki/Google_Analytics"),
      e("Google Ads", "Q271982", "https://fr.wikipedia.org/wiki/Google_Ads"),
      { name: "API Conversions de Meta", sameAs: ["https://developers.facebook.com/documentation/ads-commerce/conversions-api/"] },
      { name: "Consent Mode", sameAs: ["https://developers.google.com/tag-platform/security/concepts/consent-mode"] },
      e("Gestion de la relation client", "Q485643", "https://fr.wikipedia.org/wiki/Gestion_de_la_relation_client"),
      e("Cookie", "Q178995", "https://fr.wikipedia.org/wiki/Cookie_(informatique)"),
      e("WhatsApp", "Q1049511", "https://fr.wikipedia.org/wiki/WhatsApp"),
      e("Tunisie", "Q948", "https://fr.wikipedia.org/wiki/Tunisie"),
    ],
  },
  S60: {
    about: [
      e("Automatisation", "Q12076007", "https://fr.wikipedia.org/wiki/Automatisme"),
      e("Gestion de la relation client", "Q485643", "https://fr.wikipedia.org/wiki/Gestion_de_la_relation_client"),
    ],
    mentions: [
      e("Intelligence artificielle", "Q11660", "https://fr.wikipedia.org/wiki/Intelligence_artificielle"),
      e("Workflow", "Q627335", "https://fr.wikipedia.org/wiki/Workflow"),
      e("Google Ads", "Q271982", "https://fr.wikipedia.org/wiki/Google_Ads"),
      e("HubSpot", "Q5926631", "https://fr.wikipedia.org/wiki/HubSpot"),
      e("WhatsApp", "Q1049511", "https://fr.wikipedia.org/wiki/WhatsApp"),
      { name: "n8n", sameAs: [] },
      e("Consultant", "Q15978655", "https://fr.wikipedia.org/wiki/Consultant"),
      e("Tunisie", "Q948", "https://fr.wikipedia.org/wiki/Tunisie"),
    ],
  },
};
