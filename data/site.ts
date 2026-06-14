import type { Bilingual } from "./types";

/** Coordonnées globales (réutilisées par Contact, Footer et les modales). */
export const site = {
  brandName: "Visual Match",
  /** Destinataire du formulaire (mailto). À remplacer par l'adresse réelle. */
  contactEmail: "contact@visualmatch.fr",
  /** Numéro WhatsApp (Anne-Laure), format français accepté. */
  phone: "06 64 09 14 97",
  linkedin: {
    url: "https://linkedin.com/company/visual-match",
    handle: "@visual-match",
  },
  instagram: {
    url: "https://instagram.com/visualmatch",
    handle: "@visualmatch",
  },
};

export const footer = {
  brandName: "Visual Match",
  brandDesc: {
    fr: "L'agence experte de la mise en relation en Visual Merchandising.",
    en: "The expert agency for Visual Merchandising matchmaking.",
  } satisfies Bilingual,
  logoText: "Visual Match",
  copyrightAuthor: "Visual Match",
  bottomLinks: [
    { label: "Terms", href: "#" },
    { label: "Privacy", href: "#" },
    { label: "Cookies", href: "#" },
    { label: "Legal", href: "#" },
    { label: "Recalls", href: "#" },
  ],
  columns: [
    {
      title: { fr: "Liens", en: "Links" } satisfies Bilingual,
      links: [
        { label: "Mission", href: "#mission" },
        { label: "Accompagnement", href: "#accompagnement" },
        { label: "Marques", href: "#marques" },
        { label: "Galerie", href: "#galerie" },
        { label: "Contact", href: "#contact" },
      ],
    },
    {
      title: { fr: "A propos", en: "About" } satisfies Bilingual,
      links: [
        { label: "A propos", href: "#equipe" },
        { label: "FAQ", href: "#faq" },
        { label: "Mentions légales", href: "#" },
      ],
    },
  ],
};
