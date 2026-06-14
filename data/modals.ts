/**
 * Contenu des 2 modales (FR uniquement dans le thème source).
 * - solutionModal : « Trouver sa solution VM » (POUR LES MARQUES) + formulaire
 * - plansModal : « Rejoindre l'équipe VM » (POUR LES EXPERTS VM) + forfaits
 */

export interface ModalStep {
  title: string;
  text: string;
}

export interface Plan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  featured?: boolean;
  badge?: string;
  cta: string;
  ctaHref: string;
}

export const solutionModal = {
  label: "POUR LES MARQUES",
  /** Le mot entre ** est rendu en doré (ex-<em>). */
  titleParts: [
    "Des expertises en visual merchandising au service de ",
    "VOS PROJETS",
    " retail.",
  ] as const,
  intro:
    "Visual Match accompagne les entreprises dans la conception et la mise en œuvre de leurs projets de visual merchandising. Nos experts freelances interviennent à différentes étapes des projets, de la réflexion stratégique jusqu'au déploiement en point de vente.",
  steps: [
    {
      title: "Validation de votre demande",
      text: "Après validation de votre besoin, vous accédez à un accompagnement structuré pour cadrer votre projet et définir vos enjeux en visual merchandising.",
    },
    {
      title: "Définition de votre projet",
      text: "L'agence vous contacte afin d'affiner votre brief, préciser vos objectifs et identifier le type d'accompagnement le plus adapté.",
    },
    {
      title: "Sélection de l'expert",
      text: "Nous identifions et vous proposons un expert correspondant à votre projet, avec une présentation claire du profil et des modalités de la mission.",
    },
    {
      title: "Lancement de la mission",
      text: "Du cadrage au brief opérationnel, en passant par la logistique et le suivi, nous pilotons la mise en place pour garantir un démarrage fluide.",
    },
    {
      title: "Développement de vos performances retail",
      text: "Au fil des missions, optimisez vos points de vente, renforcez votre image de marque et améliorez durablement votre performance commerciale.",
    },
  ] satisfies ModalStep[],
  form: {
    title: "Parlons de votre projet.",
    sub: "Marque ou expert en visual merchandising ? Laissez-nous vos coordonnées, nous revenons vers vous rapidement.",
  },
};

export const plansModal = {
  label: "POUR LES EXPERTS VM",
  title: "Rejoindre un réseau d'experts du visual merchandising.",
  intro:
    "Vous êtes expert en Visual Merchandising et souhaitez développer votre activité ? Rejoignez notre réseau de professionnels sélectionnés et accédez à des missions qualifiées auprès de marques engagées.",
  steps: [
    {
      title: "Validation de votre abonnement",
      text: "Vous accédez directement à une suite d'outils concrets conçus pour structurer vos missions, piloter votre activité et professionnaliser vos livrables.",
    },
    {
      title: "Création de votre profil expert",
      text: "L'agence vous contactera afin de définir votre positionnement, vos expertises et les types de missions que vous souhaitez développer.",
    },
    {
      title: "Mise en relation avec le client",
      text: "Nous vous contactons dès qu'une mission correspond à votre profil et vous présentons les modalités : contexte, attentes client et cadre de la mission.",
    },
    {
      title: "Démarrer la mission",
      text: "Du contrat, brief client à la logistique, nous gérons l'administratif pour vous permettre de vous concentrer pleinement sur votre intervention.",
    },
    {
      title: "Développement de votre activité",
      text: "Grâce à l'agence vous renforcez votre réputation au sein du réseau et accédez progressivement à des missions de plus grande envergure.",
    },
  ] satisfies ModalStep[],
  plansTitle: "Choisissez votre forfait",
  plansSub:
    "Sélectionnez le plan qui correspond à vos besoins et rejoignez notre réseau d'experts.",
  plans: [
    {
      name: "Start Pack",
      price: "29€",
      period: "/ an",
      description: "L'essentiel pour rejoindre le réseau et accéder aux missions.",
      features: [
        "Newsletter mensuelle",
        "Accès au Toolkit Visual Merchandising",
        "Proposition de missions en avant-première lorsque votre profil est compatible",
        "Préparation en amont des missions et feedback après chaque intervention",
      ],
      cta: "Choisir ce forfait",
      ctaHref: "#contact",
    },
    {
      name: "Basic Pack",
      price: "50€",
      period: "/ an",
      description: "L'accompagnement complet pour développer votre activité freelance.",
      featured: true,
      badge: "Populaire",
      features: [
        "Newsletter mensuelle",
        "Accès au Toolkit Visual Merchandising",
        "Proposition de missions en avant-première lorsque votre profil est compatible",
        "Préparation en amont des missions et feedback après chaque intervention",
        "Accès à une conversation privée WhatsApp dédiée au VM (benchmarks marché, informations exclusives, échanges entre experts)",
        "Mise en relation avec d'autres experts du réseau pour favoriser les échanges et collaborations",
        "Remise de 50€ sur votre prochain abonnement annuel après 3 missions réalisées avec l'agence",
      ],
      cta: "Choisir ce forfait",
      ctaHref: "#contact",
    },
  ] satisfies Plan[],
};
