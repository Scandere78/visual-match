import type { Bilingual, SocialLink } from "./types";
import { valeurs } from "./valeurs";

export const hero = {
  title: {
    fr: "L'agence experte de la mise en relation en Visual Merchandising.",
    en: "The expert agency for Visual Merchandising matchmaking.",
  } satisfies Bilingual,
  subtitle: {
    fr: "Nous mettons en relation des marques avec des experts en Visual Merchandising, pour des missions sur mesure, partout en France.",
    en: "We connect brands with Visual Merchandising experts, for tailor-made missions across France.",
  } satisfies Bilingual,
  cta1: { fr: "Je suis une marque", en: "I'm a brand" } satisfies Bilingual,
  cta2: { fr: "Je suis un expert", en: "I'm an expert" } satisfies Bilingual,
  valeursLabel: { fr: "NOS VALEURS", en: "OUR VALUES" } satisfies Bilingual,
  valeursUrl: "#valeurs",
  /** Titres seuls (pills) — détail dans la section Accompagnement. */
  valeurPills: valeurs.map((v) => v.title),
  socials: [
    { platform: "instagram", url: "https://instagram.com/visualmatch" },
    { platform: "linkedin", url: "https://linkedin.com/company/visual-match" },
  ] satisfies SocialLink[],
};
