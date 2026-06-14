import type { Bilingual } from "./types";

export const galerie = {
  label: { fr: "NOS RÉALISATIONS", en: "OUR WORK" } satisfies Bilingual,
  title: { fr: "Galerie.", en: "Gallery." } satisfies Bilingual,
  /** Visuels réels : 3 projets + 3 marque/expert (cyclés pour remplir la grille). */
  images: [
    "/images/projets/1.png",
    "/images/accomp/marque-1.png",
    "/images/projets/2.png",
    "/images/accomp/marque-2.png",
    "/images/projets/3.png",
    "/images/accomp/marque-3.png",
  ],
  /** Nombre de cases affichées (multiple de 4 pour équilibrer les colonnes). */
  count: 12,
};
