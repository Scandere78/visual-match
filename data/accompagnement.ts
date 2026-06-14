import type { Bilingual } from "./types";

interface Feature {
  title: Bilingual;
  text: Bilingual;
}

interface Panel {
  label: Bilingual;
  title: Bilingual;
  intro: Bilingual;
  featuresLabel: Bilingual;
  features: Feature[];
  missionsLabel: Bilingual;
  missionsSub: Bilingual;
  missions: Bilingual; // listes séparées par virgules (FR/EN)
  /** Images de la galerie du panneau. */
  images: string[];
}

export const accompagnement = {
  intro: {
    label: { fr: "NOS ACCOMPAGNEMENTS", en: "OUR SERVICES" },
    title: {
      fr: "L'expertise en visual merchandising au service des projets retail.",
      en: "Visual merchandising expertise at the service of retail projects.",
    },
    text: {
      fr: "Visual Match accompagne les entreprises dans la conception et la mise en œuvre de leurs projets de visual merchandising.",
      en: "Visual Match supports companies in the design and implementation of their visual merchandising projects.",
    },
  },
  blocs: [
    {
      title: { fr: "Stratégie VM", en: "VM Strategy" },
      text: {
        fr: "Définition et structuration de la stratégie merchandising.",
        en: "Definition and structuring of the merchandising strategy.",
      },
    },
    {
      title: { fr: "Concept retail", en: "Retail concept" },
      text: {
        fr: "Conception de dispositifs VM adaptés à l'identité de la marque.",
        en: "Design of VM solutions adapted to the brand's identity.",
      },
    },
    {
      title: { fr: "Déploiement en point de vente", en: "In-store deployment" },
      text: {
        fr: "Mise en œuvre opérationnelle des concepts merchandising.",
        en: "Operational implementation of merchandising concepts.",
      },
    },
    {
      title: {
        fr: "Optimisation de l'expérience boutique",
        en: "Store experience optimisation",
      },
      text: {
        fr: "Amélioration du parcours client et de la mise en valeur des collections.",
        en: "Improving the customer journey and showcasing collections.",
      },
    },
  ] satisfies Feature[],
  tabs: {
    marque: { fr: "Je suis une marque", en: "I'm a brand" } satisfies Bilingual,
    expert: { fr: "Je suis un expert", en: "I'm an expert" } satisfies Bilingual,
  },
  marque: {
    label: { fr: "POUR LES MARQUES", en: "FOR BRANDS" },
    title: {
      fr: "Trouver l'expertise adaptée à votre projet de Visual Merchandising.",
      en: "Find the right expertise for your Visual Merchandising project.",
    },
    intro: {
      fr: "Le Visual Merchandising joue un rôle clé dans l'expérience client et la performance des points de vente.",
      en: "Visual Merchandising plays a key role in customer experience and retail performance.",
    },
    featuresLabel: { fr: "CE QUE NOUS APPORTONS", en: "WHAT WE BRING" },
    features: [
      {
        title: { fr: "Une expertise spécialisée", en: "Specialised expertise" },
        text: {
          fr: "Accédez à des professionnels du visual merchandising sélectionnés pour leur expérience terrain.",
          en: "Access visual merchandising professionals selected for their field experience.",
        },
      },
      {
        title: { fr: "Une grande flexibilité", en: "Great flexibility" },
        text: {
          fr: "Interventions ponctuelles ou accompagnements plus longs selon les besoins du projet.",
          en: "Short or long-term engagements depending on project needs.",
        },
      },
      {
        title: { fr: "Un cadre structuré", en: "A structured framework" },
        text: {
          fr: "Visual Match facilite la collaboration entre l'entreprise et l'expert tout au long de la mission.",
          en: "Visual Match facilitates collaboration between the company and the expert throughout the mission.",
        },
      },
    ],
    missionsLabel: { fr: "TYPES DE MISSIONS", en: "TYPES OF MISSIONS" },
    missionsSub: {
      fr: "Des missions adaptées à chaque étape de votre projet retail.",
      en: "Missions adapted to each stage of your retail project.",
    },
    missions: {
      fr: "Stratégie de visual merchandising, Conception de concepts retail, Déploiement merchandising en boutique, Lancement de collections, Optimisation du parcours client, Accompagnement des équipes retail",
      en: "Visual merchandising strategy, Retail concept design, In-store merchandising deployment, Collection launches, Customer journey optimisation, Retail team support",
    },
    images: [
      "/images/accomp/marque-1.png",
      "/images/accomp/marque-2.png",
      "/images/accomp/marque-3.png",
    ],
  } satisfies Panel,
  expert: {
    label: { fr: "POUR LES EXPERTS VM", en: "FOR VM EXPERTS" },
    title: {
      fr: "Rejoindre un réseau d'experts du visual merchandising.",
      en: "Join a network of visual merchandising experts.",
    },
    intro: {
      fr: "Vous êtes expert en Visual Merchandising et souhaitez développer votre activité ? Rejoignez notre réseau de professionnels sélectionnés.",
      en: "Are you a Visual Merchandising expert looking to grow your activity? Join our network of selected professionals.",
    },
    featuresLabel: {
      fr: "CE QUE LE RÉSEAU VOUS APPORTE",
      en: "WHAT THE NETWORK OFFERS YOU",
    },
    features: [
      {
        title: { fr: "Missions qualifiées", en: "Qualified missions" },
        text: {
          fr: "Accédez à des projets VM stimulants auprès de marques sélectionnées.",
          en: "Access stimulating VM projects with selected brands that match your profile.",
        },
      },
      {
        title: { fr: "Réseau professionnel", en: "Professional network" },
        text: {
          fr: "Rejoignez une communauté de pairs et évoluez dans un écosystème dédié au Visual Merchandising.",
          en: "Join a community of peers and grow within an ecosystem dedicated to Visual Merchandising.",
        },
      },
      {
        title: { fr: "Accompagnement admin", en: "Admin support" },
        text: {
          fr: "Nous gérons la relation client, les contrats et la facturation.",
          en: "We handle client relations, contracts and invoicing so you can focus on your expertise.",
        },
      },
      {
        title: {
          fr: "Accéder à des outils métiers clés",
          en: "Access key professional tools",
        },
        text: {
          fr: "Le Toolkit Visual Merchandising est un accès à une série d'outils concrets (templates, guides, checklists) pour structurer ses missions, piloter ses projets et développer son activité en toute autonomie.",
          en: "The Visual Merchandising Toolkit gives access to concrete tools (templates, guides, checklists) to structure missions, manage projects and develop your activity autonomously.",
        },
      },
    ],
    missionsLabel: { fr: "TYPES DE MISSIONS", en: "TYPES OF MISSIONS" },
    missionsSub: {
      fr: "Des missions variées qui correspondent à votre expertise.",
      en: "Varied missions that match your expertise.",
    },
    missions: {
      fr: "Conseil en déploiement VM, Formation retail, Création de guidelines, Audit de réseau, Coaching équipes terrain, Visual storytelling",
      en: "VM deployment consulting, Retail training, Guidelines creation, Network audit, Field team coaching, Visual storytelling",
    },
    images: [
      "/images/accomp/marque-1.png",
      "/images/accomp/marque-2.png",
      "/images/accomp/marque-3.png",
    ],
  } satisfies Panel,
  valeursHead: {
    label: { fr: "NOS VALEURS", en: "OUR VALUES" },
    title: {
      fr: "L'exigence partagée par tous nos experts.",
      en: "The standards shared by all our experts.",
    },
    intro: {
      fr: "Visual Match s'engage à délivrer la même exigence à chaque mission. Voici les valeurs que nous portons et que nous attendons de chaque expert intervenant pour le compte de la Maison.",
      en: "Visual Match commits to the same standards on every mission. Here are the values we live by and expect from each expert representing the House.",
    },
  },
};
