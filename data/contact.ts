import type { Bilingual } from "./types";

export const contact = {
  label: { fr: "CONTACT", en: "CONTACT" } satisfies Bilingual,
  title: {
    fr: "Parlons de votre projet.",
    en: "Let's talk about your project.",
  } satisfies Bilingual,
  text: {
    fr: "Marque ou expert en visual merchandising ?",
    en: "Brand or visual merchandising expert?",
  } satisfies Bilingual,
};

/** Construit le numéro wa.me à partir d'un format français (06 ... -> 336...). */
export function whatsappNumber(phone: string): string {
  const clean = phone.replace(/[\s+.-]/g, "");
  return clean.startsWith("0") ? `33${clean.slice(1)}` : clean;
}
