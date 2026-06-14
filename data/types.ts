/**
 * Types du contenu statique du site vitrine Visual Match.
 * Structurés pour pouvoir brancher un CMS ou l'API Shopify Storefront plus tard
 * sans toucher aux composants : chaque section consomme ces interfaces.
 */

/** Champ bilingue FR / EN. */
export interface Bilingual {
  fr: string;
  en: string;
}

export interface NavLink {
  /** Texte affiché (identique FR/EN dans le thème source). */
  label: string;
  /** Ancre ou URL. */
  href: string;
}

export interface SocialLink {
  platform: "instagram" | "linkedin" | "tiktok";
  url: string;
}

export interface Stat {
  number: string;
  label: Bilingual;
}
