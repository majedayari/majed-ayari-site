// Pages dont le contenu est rédigé et validé. Une page absente d'ici est un squelette :
// noindex + exclue du sitemap. Ajouter l'ID (colonne « ID » du XLSX) au moment de publier.
export const PUBLISHED = new Set<string>([
  "H01", // accueil (one-page existante)
  "H02", // à propos : page d'identité (Person), parcours sourcé uniquement
  "C00", // hub études de cas (liste des cas publiés)
  "C02", // étude de cas SEO habilitations-electrique.fr (accord client, 06/10/2026)
  "S00", // hub services
  "S10", // service SEO (tarifs validés 14/10/2026)
  "S20", // consultant GEO en Tunisie (rédigée le 24/12/2026, chaîne entités + HCU)
  "S30", // service Google Ads
  "S40", // service Meta Ads
  "S50", // service Mesure des conversions (500 à 1 200 DT, prix confirmé par Majed le 31/12/2026)
  "S60", // service Automatisation IA
  "F02", // formation SEO (10 h en ligne, 800 DT)
  "H03", // méthode
  "H04", // tarifs
  "H05", // contact : diagnostic gratuit de 30 minutes, compte rendu écrit sous 48 heures (confirmé par Majed le 24/12/2026)
  "H06", // avis : 2 avis Google relevés le 24/12/2026, avec lien vers la fiche, sans note balisée
  "P07", // entreprises françaises et canadiennes, rédigée le 01/01/2027
  "R-00", // hub Ressources : liste seulement les articles publiés
  "R-A00", // guide pilier Google Ads, prix du clic en Tunisie relevés le 31/12/2026
  "R-C02", // article : arnaques d'agences marketing, deux cas anonymisés, rédigé le 02/01/2027
  "R-A06", // article : campagnes Black Friday, deux boutiques anonymisées, rédigé le 01/01/2027
  "R-S01", // article : prix du SEO, sept tarifs tunisiens relevés le 01/01/2027
  "R-M01", // article : conversions GA4 et Google Ads, client anonymisé, publié le 31/12/2026
  "R-A05", // article : Google Ads sans conversion, client anonymisé, publié le 30/12/2026
  "C03", // étude de cas Meta Ads : objectif Trafic ou Ventes, client anonymisé, publiée le 30/12/2026
  "C01", // étude de cas Google Ads : conversions faussées, client anonymisé, publiée le 30/12/2026
  "R-A01", // article : payer Google Ads depuis la Tunisie, publié le 30/12/2026
  "L02", // politique de confidentialité, publiée le 30/12/2026 (contrôle 8,4/10)
  "L01", // mentions légales (modèle Tunisie), publiées le 30/12/2026 à la demande de Majed
]);
