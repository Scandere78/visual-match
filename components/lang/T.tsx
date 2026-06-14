import type { ReactNode } from "react";

/**
 * Affiche le contenu FR et EN côte à côte ; le CSS (.vm-fr/.vm-en + html.lang-en)
 * masque la langue inactive. Réplique le système de bascule du thème Liquid.
 */
export function T({ fr, en }: { fr: ReactNode; en: ReactNode }) {
  return (
    <>
      <span className="vm-fr">{fr}</span>
      <span className="vm-en">{en}</span>
    </>
  );
}
