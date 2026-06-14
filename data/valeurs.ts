import type { Bilingual } from "./types";

export type ValeurIcon =
  | "star"
  | "sparkle"
  | "lock"
  | "heart"
  | "diamond"
  | "grid"
  | "bolt";

export interface Valeur {
  icon: ValeurIcon;
  title: Bilingual;
  description: Bilingual;
}

/** Les 7 valeurs : pills du hero (titres) + accordéon de la section Accompagnement (détail). */
export const valeurs: Valeur[] = [
  {
    icon: "star",
    title: { fr: "Excellence & ponctualité", en: "Excellence & punctuality" },
    description: {
      fr: "La ponctualité fait partie intégrante de l'excellence opérationnelle attendue. Chaque intervention est anticipée avec rigueur afin de garantir une exécution fluide, précise et respectueuse des timings des projets confiés.",
      en: "Punctuality is a core element of the operational excellence we expect. Every intervention is anticipated with rigour to guarantee smooth, precise execution that respects each project's timeline.",
    },
  },
  {
    icon: "sparkle",
    title: {
      fr: "Allure & représentation de la Maison",
      en: "Allure & representation of the House",
    },
    description: {
      fr: "Chaque collaborateur incarne l'image de la Maison auprès des équipes et de la clientèle. Une tenue élégante et adaptée à l'univers du client est attendue : silhouette soignée, dans le respect des différentes personnalités. Le confort et la justesse de présentation doivent toujours primer.",
      en: "Every collaborator embodies the image of the House to teams and clients. Elegant attire adapted to the client's universe is expected: a neat silhouette that respects different personalities. Comfort and accuracy of presentation must always take precedence.",
    },
  },
  {
    icon: "lock",
    title: { fr: "Discrétion & confidentialité", en: "Discretion & confidentiality" },
    description: {
      fr: "Les informations, documents et process partagés demeurent strictement confidentiels.",
      en: "All information, documents and processes shared remain strictly confidential.",
    },
  },
  {
    icon: "heart",
    title: {
      fr: "Bienveillance & respect des équipes",
      en: "Kindness & respect for teams",
    },
    description: {
      fr: "Nous attachons une importance particulière à la qualité des échanges humains. Les interactions avec les équipes de vente, les visual merchandisers, les partenaires et les prestataires doivent refléter écoute, respect, courtoisie et intelligence collective.",
      en: "We place a particular emphasis on the quality of human exchanges. Interactions with sales teams, visual merchandisers, partners and providers must reflect listening, respect, courtesy and collective intelligence.",
    },
  },
  {
    icon: "diamond",
    title: {
      fr: "Sens du détail & culture de l'univers luxe",
      en: "Attention to detail & luxury culture",
    },
    description: {
      fr: "L'excellence réside dans ce qui ne se voit pas. Chaque manipulation, installation ou ajustement doit être réalisé avec discrétion et précision afin de préserver l'expérience client. Les éléments techniques, logistiques ou opérationnels ne doivent jamais perturber la perception de la Maison ni l'environnement de vente.",
      en: "Excellence lies in what cannot be seen. Every handling, installation or adjustment must be carried out with discretion and precision to preserve the client experience. Technical, logistical or operational elements must never disrupt the perception of the House or the retail environment.",
    },
  },
  {
    icon: "grid",
    title: { fr: "Rigueur & organisation", en: "Rigour & organisation" },
    description: {
      fr: "Un environnement de travail structuré garantit efficacité et fluidité d'exécution. Les produits, outils et supports doivent être manipulés, triés et rangés avec le plus grand soin, dans le respect des standards de présentation et des process établis par la Maison.",
      en: "A structured working environment ensures efficiency and a smooth execution. Products, tools and supports must be handled, sorted and stored with the utmost care, in line with the presentation standards and processes set by the House.",
    },
  },
  {
    icon: "bolt",
    title: { fr: "Proactivité & esprit d'équipe", en: "Proactivity & team spirit" },
    description: {
      fr: "L'engagement collectif repose sur la capacité de chacun à anticiper les besoins, soutenir les équipes et contribuer activement à la réussite des projets. Réactivité, autonomie et sens du service sont au cœur de notre manière de collaborer.",
      en: "Collective commitment rests on each person's ability to anticipate needs, support the team and actively contribute to project success. Responsiveness, autonomy and a service mindset are at the heart of how we work together.",
    },
  },
];
