import type { Bilingual } from "./types";

export type MarqueItem = { type: "marque"; name: string } | { type: "separator" };

export const marques = {
  label: { fr: "NOS MARQUES", en: "OUR BRANDS" } satisfies Bilingual,
  title: {
    fr: "Des collaborations inspirantes.",
    en: "Inspiring collaborations.",
  } satisfies Bilingual,
  items: [
    { type: "marque", name: "Cotélac" },
    { type: "marque", name: "Majestic filatures" },
    { type: "marque", name: "A.P.C" },
    { type: "separator" },
    { type: "marque", name: "Christian Dior Couture" },
    { type: "marque", name: "Chanel" },
    { type: "marque", name: "Alaïa" },
    { type: "marque", name: "Jacquemus" },
    { type: "separator" },
    { type: "marque", name: "EIML Paris" },
    { type: "marque", name: "Istituto Marangoni" },
    { type: "separator" },
    { type: "marque", name: "Fermob" },
    { type: "separator" },
    { type: "marque", name: "Pimkie" },
    { type: "marque", name: "André" },
    { type: "marque", name: "Undiz" },
  ] satisfies MarqueItem[],
};
