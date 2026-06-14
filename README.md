# Visual Match — Site vitrine (Next.js)

Portage du thème Shopify Liquid « Visual Match » en site vitrine **Next.js 16 (App Router, TypeScript) + Tailwind CSS v4 + shadcn/ui**. Landing one-page bilingue FR/EN, sans panier ni checkout.

## Lancer en local

```bash
npm install
npm run dev        # http://localhost:3000
```

Si `npm install` échoue en SSL (`UNABLE_TO_VERIFY_LEAF_SIGNATURE`) :

```bash
npm config set strict-ssl false
```

## Build de production

```bash
npm run build      # build optimisé
npm run start      # sert le build sur http://localhost:3000
npm run lint       # ESLint
```

## Structure

```
app/
  layout.tsx        # <html lang="fr">, police, script anti-FOUC de langue
  page.tsx          # assemble les 14 sections dans l'ordre
  globals.css       # tokens de thème (@theme), toggle FR/EN, orbes, keyframes
components/
  sections/         # 1 composant par section (Header, Hero, Mission, …)
  modals/           # SolutionModal / PlansModal + ModalProvider partagé
  lang/             # <T fr en/> + bascule de langue
  icons.tsx         # icônes SVG réutilisables
data/               # CONTENU STATIQUE typé (éditable à la main)
lib/                # utilitaires (mailto)
```

## Éditer le contenu

Tout le texte (FR + EN) vit dans `data/*.ts`, typé via l'interface `Bilingual` (`{ fr, en }`).
Cette séparation contenu / présentation permet de **brancher plus tard un CMS ou l'API Shopify Storefront** sans toucher aux composants.

Fichiers clés :
- `data/site.ts` — **email de contact** (`contactEmail`), téléphone WhatsApp, réseaux, footer.
- `data/hero.ts`, `data/mission.ts`, `data/accompagnement.ts`, `data/projets.ts`, `data/avis.ts`, `data/faq.ts`, etc.
- `data/valeurs.ts` — les 7 valeurs (réutilisées par le hero et l'accordéon).

## Langue FR / EN

Les deux langues sont présentes dans le DOM ; le bouton du header bascule la classe `lang-en`
sur `<html>` (persistée en `localStorage`), exactement comme le thème d'origine. Aucune route par langue.

## Formulaire de contact

Site vitrine sans backend : le formulaire (section Contact + modale « Trouver sa solution VM »)
ouvre un lien `mailto:` pré-rempli vers `site.contactEmail`. Remplacer cette adresse dans `data/site.ts`.

## Images

Le thème source ne livrait aucune image. Des **photos libres de droits** (Lorem Picsum) ont été
téléchargées dans `public/images/` comme visuels temporaires, affichées via `next/image` :
`galerie/1..12.jpg`, `projets/1..3.jpg`, `equipe/1..2.jpg`, `accomp/marque-1..4.jpg`,
`accomp/expert-1..4.jpg`, `footer.jpg`. Pour passer en production, **remplacer ces fichiers**
par les vrais visuels (mêmes noms / proportions) — aucun changement de code nécessaire.

## Points à compléter (hérités du thème source)
- **Avis freelance** : absents du thème source (l'onglet « Avis freelance » est vide). Les ajouter
  dans `data/avis.ts` → tableau `freelance`.
- **Logo footer** : l'animation de « plongée » dans une image au survol dépend d'une image de fond ;
  sans image, le logo s'affiche avec le dégradé de secours (comportement du thème d'origine).
- Une réponse FAQ était tronquée dans le thème source (« délai pour démarrer une mission ») — repérée
  par `[À compléter …]` dans `data/faq.ts`.
