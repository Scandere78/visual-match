import type { Bilingual } from "./types";

export interface Review {
  name: string;
  role: string;
  stars: number;
  text: string;
  mission?: string;
}

export const avis = {
  label: { fr: "TÉMOIGNAGES", en: "TESTIMONIALS" } satisfies Bilingual,
  /** Titre avec mot en italique violet (ex-<em>). */
  titleParts: {
    fr: ["De vraies personnes, de vrais ", "résultats"],
    en: ["Real people, real ", "results"],
  },
  tabs: {
    freelance: { fr: "Avis freelance", en: "Freelance reviews" } satisfies Bilingual,
    entreprise: { fr: "Avis entreprises", en: "Brand reviews" } satisfies Bilingual,
  },
  /**
   * Avis freelance — PLACEHOLDERS (le thème source n'en fournissait aucun).
   * Témoignages génériques à remplacer / valider par de vrais avis.
   */
  freelance: [
    {
      name: "Camille",
      role: "Visual Merchandiser freelance",
      stars: 5,
      text: "“Grâce au réseau, j'accède à des missions qualifiées qui correspondent vraiment à mon profil. L'agence gère toute la partie administrative, je peux me concentrer sur le terrain.”",
      mission: "Déploiement vitrines — Mode",
    },
    {
      name: "Léa",
      role: "Étalagiste indépendante",
      stars: 5,
      text: "“Un accompagnement sérieux avant et après chaque mission. Les briefs sont clairs et les clients bien cadrés, ça change tout au quotidien.”",
    },
    {
      name: "Sarah",
      role: "Consultante en visual merchandising",
      stars: 5,
      text: "“Le Toolkit et les échanges entre experts m'ont aidée à structurer mon activité et à gagner en crédibilité auprès des marques.”",
      mission: "Création de guidelines retail",
    },
    {
      name: "Inès",
      role: "VM freelance — Retail premium",
      stars: 5,
      text: "“J'apprécie la qualité des missions proposées et la relation de confiance avec l'agence. On se sent réellement soutenue.”",
    },
    {
      name: "Manon",
      role: "Visual Merchandiser senior",
      stars: 5,
      text: "“Des missions variées, des marques engagées et un vrai réseau de pairs. C'est exactement ce qui manquait au métier en freelance.”",
      mission: "Lancement de collection — Corner",
    },
    {
      name: "Julie",
      role: "Freelance retail design",
      stars: 5,
      text: "“De la mise en relation au feedback final, tout est fluide. J'ai pu développer mon activité tout en restant libre de choisir mes missions.”",
    },
  ] as Review[],
  /** 6 avis entreprise (FR uniquement dans le thème source). */
  entreprise: [
    {
      name: "Responsable Retail",
      role: "Enseigne lifestyle — Réseau de plus de 100 points de vente",
      stars: 5,
      text: "“Nous faisons régulièrement appel à l'agence pour des missions d'implantation et d'optimisation merchandising sur notre réseau de boutiques. Les profils proposés sont toujours adaptés et opérationnels rapidement.”",
    },
    {
      name: "Responsable VM",
      role: "Maison premium — Mode / Accessoires",
      stars: 5,
      text: "“Nous avions besoin d'un visual merchandiser expérimenté pour accompagner le lancement d'une nouvelle collection en boutique. L'intervention a été efficace et parfaitement alignée avec notre image de marque.”",
    },
    {
      name: "Directeur de réseau",
      role: "Marque spécialisée dans l'univers de la maison",
      stars: 5,
      text: "“L'agence nous a permis de trouver rapidement un freelance pour retravailler le merchandising de plusieurs points de vente. Le suivi est simple et les profils proposés sont sérieux.”",
    },
    {
      name: "Responsable merchandising",
      role: "Marque de prêt-à-porter — Réseau international",
      stars: 5,
      text: "“Nous avions besoin de renfort pour le déploiement de nouvelles guidelines merchandising sur plusieurs boutiques. Les missions ont été réalisées dans les délais avec un bon niveau d'autonomie.”",
    },
    {
      name: "Chef de projet retail",
      role: "Marque lifestyle — Pop-up / concept store",
      stars: 5,
      text: "“Pour l'ouverture d'un espace temporaire, nous avions besoin d'un profil capable d'intervenir rapidement et de proposer des solutions adaptées à notre concept. La collaboration s'est très bien passée.”",
    },
    {
      name: "Directeur de business unit",
      role: "Marque de prêt-à-porter Premium",
      stars: 5,
      text: "“Notre équipe V/M était junior. L'agence a su restructurer et accompagner les talents tout en réinjectant la notion de performance qui manquait au service.”",
    },
  ] satisfies Review[],
};
