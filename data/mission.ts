import type { Bilingual } from "./types";

export const mission = {
  label: { fr: "NOTRE MISSION", en: "OUR MISSION" } satisfies Bilingual,
  title: {
    fr: "Offrir le parfait match entre l'entreprise et l'expert Visual Merchandiser.",
    en: "Delivering the perfect match between brands and Visual Merchandising experts.",
  } satisfies Bilingual,
  paragraphs: [
    {
      fr: "Visual Match est une agence spécialisée dans l'ensemble des métiers du Visual Merchandising.\nNous proposons des solutions sur-mesure aux entreprises et des projets professionnalisants et épanouissants aux experts du merchandising.",
      en: "Visual Match is an agency specialized in all Visual Merchandising professions.\nWe offer tailored solutions for companies and rewarding professional projects for merchandising experts.",
    },
    {
      fr: "Notre rôle : accompagner chaque partie grâce à notre expertise, des solutions personnalisées et des contenus d'information ciblés, pour créer des collaborations efficaces et durables.",
      en: "Our role: supporting each party through our expertise, personalized solutions and targeted information, to create effective and lasting collaborations.",
    },
  ] satisfies Bilingual[],
};
