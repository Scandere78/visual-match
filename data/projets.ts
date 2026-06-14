import type { Bilingual } from "./types";

export type ProjetType = "vitrine" | "corner" | "evenement" | "strategie";

export interface Projet {
  type: ProjetType;
  client: string;
  title: Bilingual;
  description: Bilingual;
}

export const projetsBadges: Record<ProjetType, Bilingual> = {
  vitrine: { fr: "Vitrine", en: "Window" },
  corner: { fr: "Corner", en: "Corner" },
  evenement: { fr: "Événement", en: "Event" },
  strategie: { fr: "Stratégie VM", en: "VM Strategy" },
};

export const projets = {
  label: { fr: "PROJETS", en: "PROJECTS" } satisfies Bilingual,
  heading: {
    fr: "Quelques projets accompagnés.",
    en: "A few projects we've supported.",
  } satisfies Bilingual,
  intro: {
    fr: "Chaque projet de visual merchandising possède ses enjeux : lancement de collection, transformation d'un concept retail ou optimisation du parcours client.",
    en: "Each visual merchandising project has its own challenges: collection launches, retail concept transformation, or customer journey optimization.",
  } satisfies Bilingual,
  items: [
    {
      type: "vitrine",
      client: "Maison de Luxe",
      title: { fr: "Collection Automne — Hiver", en: "Autumn — Winter Collection" },
      description: {
        fr: "Conception et déploiement des vitrines pour le lancement de la nouvelle collection. Un univers sensoriel fort, fidèle à l'identité de la maison.",
        en: "Design and deployment of window displays for the new collection launch. A strong sensory world, true to the house's identity.",
      },
    },
    {
      type: "corner",
      client: "Grande Enseigne",
      title: { fr: "Corner Pop-Up Paris", en: "Paris Pop-Up Corner" },
      description: {
        fr: "Création d'un corner exclusif dans un grand magasin parisien. Scénographie pensée pour capter l'attention et valoriser la collection capsule.",
        en: "Creation of an exclusive corner in a Parisian department store. Scenography designed to capture attention and showcase the capsule collection.",
      },
    },
    {
      type: "strategie",
      client: "Réseau Retail",
      title: { fr: "Stratégie VM Nationale", en: "National VM Strategy" },
      description: {
        fr: "Déploiement d'une stratégie VM harmonisée sur 40 points de vente. Un cadre clair, des experts formés, un résultat cohérent à l'échelle nationale.",
        en: "Deployment of a harmonised VM strategy across 40 retail locations. A clear framework, trained experts, and consistent results at national scale.",
      },
    },
  ] satisfies Projet[],
};
