import type { Bilingual } from "./types";

export interface Member {
  name: string;
  role: Bilingual;
  bio: Bilingual;
  linkedinUrl?: string;
}

export const equipe = {
  label: { fr: "NOTRE ÉQUIPE", en: "OUR TEAM" } satisfies Bilingual,
  title: {
    fr: "Deux expertes du visual merchandising à l'origine de Visual Match.",
    en: "Two visual merchandising experts who created Visual Match.",
  } satisfies Bilingual,
  description: {
    fr: "Visual Match est porté par deux professionnelles du visual merchandising issues du secteur du retail et de la mode.",
    en: "Visual Match is supported by two visual merchandising professionals from the retail and fashion sectors.",
  } satisfies Bilingual,
  members: [
    {
      name: "Gaëlle Guilho",
      role: { fr: "Ceo associé", en: "Co-CEO" },
      bio: {
        fr: "Lorem ipsum dolor sit amet, dolore magna",
        en: "Lorem ipsum dolor sit amet, dolore magna",
      },
    },
    {
      name: "Anne-Laure Dufresne",
      role: { fr: "Ceo associé", en: "Co-CEO" },
      bio: {
        fr: "Lorem ipsum dolor sit amet, dolore magna",
        en: "Lorem ipsum dolor sit amet, dolore magna",
      },
    },
  ] as Member[],
};
