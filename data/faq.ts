import type { Bilingual } from "./types";

export interface FaqItem {
  question: Bilingual;
  answer: Bilingual;
}

export interface FaqCategory {
  title: Bilingual;
  items: FaqItem[];
}

export const faq = {
  label: { fr: "VOS QUESTIONS", en: "YOUR QUESTIONS" } satisfies Bilingual,
  title: { fr: "FAQ", en: "FAQ" } satisfies Bilingual,
  categories: [
    {
      title: { fr: "Questions générales", en: "General questions" },
      items: [
        {
          question: {
            fr: "Quelle est la différence entre Visual Match et une agence classique ?",
            en: "What's the difference between Visual Match and a traditional agency?",
          },
          answer: {
            fr: "Nous combinons expertise terrain, sélection de profils spécialisés et outils métiers pour proposer des solutions sur-mesure.",
            en: "We combine field expertise, specialised profile selection and professional tools to deliver tailor-made solutions.",
          },
        },
        {
          question: {
            fr: "Puis-je échanger avant de m'engager ?",
            en: "Can I have an introductory call before committing?",
          },
          answer: {
            fr: "Oui, un premier échange permet de qualifier votre besoin ou votre profil sans engagement.",
            en: "Yes, an initial discussion allows us to qualify your need or profile with no commitment.",
          },
        },
        {
          question: {
            fr: "Les documents et projets sont-ils confidentiels ?",
            en: "Are documents and projects kept confidential?",
          },
          answer: {
            fr: "Oui, l'ensemble des projets et données est traité dans le respect de la confidentialité.",
            en: "Yes, all projects and data are handled with full confidentiality.",
          },
        },
        {
          question: {
            fr: "Quels sont les tarifs des freelances V/M ?",
            en: "What are the rates of V/M freelancers?",
          },
          answer: {
            fr: "Notre équipe est composée de freelance junior, expert, ou senior. Le tarif varie en fonction du niveau d'expertise souhaité, et de la régularité des missions.",
            en: "Our team includes junior, expert and senior freelancers. Rates depend on the level of expertise required and the regularity of missions.",
          },
        },
      ],
    },
    {
      title: { fr: "Vous êtes une enseigne de retail", en: "You are a retail brand" },
      items: [
        {
          question: { fr: "À qui s'adresse Visual Match ?", en: "Who is Visual Match for?" },
          answer: {
            fr: "Nous accompagnons les marques et enseignes retail souhaitant structurer, déployer ou optimiser leur visual merchandising, quel que soit leur niveau de maturité.",
            en: "We support brands and retail companies looking to structure, deploy or optimise their visual merchandising, regardless of their maturity level.",
          },
        },
        {
          question: {
            fr: "Quels types de missions proposez-vous ?",
            en: "What types of missions do you offer?",
          },
          answer: {
            fr: "Nous intervenons sur l'ensemble de la chaîne VM : stratégie, conception de concepts retail, déploiement en point de vente et optimisation de l'expérience client.",
            en: "We operate across the entire VM chain: strategy, retail concept design, in-store deployment and customer experience optimisation.",
          },
        },
        {
          question: {
            fr: "Comment êtes-vous sûrs de proposer le bon expert ?",
            en: "How do you ensure you propose the right expert?",
          },
          answer: {
            fr: "Nous sélectionnons des profils qualifiés en fonction de votre besoin, de votre secteur et de vos enjeux. Chaque mission est alignée avec un expert adapté.",
            en: "We select qualified profiles based on your need, sector and challenges. Each mission is aligned with the right expert.",
          },
        },
        {
          question: { fr: "Comment se déroule une mission ?", en: "How does a mission unfold?" },
          answer: {
            fr: "Après un premier échange, nous cadrons votre besoin, sélectionnons un expert et définissons un plan d'action clair avant le lancement.",
            en: "After an initial discussion, we frame your need, select an expert and define a clear action plan before launch.",
          },
        },
        {
          question: {
            fr: "Travaillez-vous avec toutes les tailles de marques ?",
            en: "Do you work with brands of all sizes?",
          },
          answer: {
            fr: "Oui, nous accompagnons aussi bien des marques émergentes que des réseaux retail structurés.",
            en: "Yes, we support both emerging brands and established retail networks.",
          },
        },
        {
          question: {
            fr: "Quel est le délai pour démarrer une mission ?",
            en: "How long does it take to start a mission?",
          },
          answer: {
            fr: "Selon le besoin, une mission peut démarrer rapidement après le cadrage initial. [À compléter — réponse coupée dans le brief]",
            en: "Depending on the need, a mission can start quickly after the initial framing. [To be completed — answer cut off in the brief]",
          },
        },
      ],
    },
    {
      title: { fr: "Pour les experts VM", en: "For VM experts" },
      items: [
        {
          question: { fr: "Pourquoi rejoindre Visual Match ?", en: "Why join Visual Match?" },
          answer: {
            fr: "Vous accédez à des missions qualifiées, à un réseau professionnel et à des outils pour structurer et développer votre activité.",
            en: "You access qualified missions, a professional network and tools to structure and grow your activity.",
          },
        },
        {
          question: { fr: "Quels profils recherchez-vous ?", en: "What profiles are you looking for?" },
          answer: {
            fr: "Des experts en visual merchandising avec une expérience terrain solide, une capacité d'analyse et une approche professionnelle.",
            en: "Visual merchandising experts with strong field experience, analytical skills and a professional approach.",
          },
        },
        {
          question: { fr: "Comment rejoindre le réseau ?", en: "How do I join the network?" },
          answer: {
            fr: "Une fois inscrit(e), vous accédez directement à nos outils et ressources dédiés. Nous vous contactons dès qu'une mission correspond à votre profil.",
            en: "Once registered, you get direct access to our dedicated tools and resources. We contact you as soon as a mission matches your profile.",
          },
        },
        {
          question: {
            fr: "Suis-je libre d'accepter ou non les missions ?",
            en: "Am I free to accept or decline missions?",
          },
          answer: {
            fr: "Oui, vous restez totalement libre dans le choix des missions proposées.",
            en: "Yes, you remain entirely free to choose the missions offered to you.",
          },
        },
        {
          question: { fr: "Comment sont définis les tarifs ?", en: "How are rates defined?" },
          answer: {
            fr: "Pour chaque mission, l'agence vous propose un niveau de rémunération adapté à votre profil et à la mission.",
            en: "For each mission, the agency proposes a remuneration level matching your profile and the mission.",
          },
        },
        {
          question: {
            fr: "Que comprend le Toolkit Visual Merchandising ?",
            en: "What does the Visual Merchandising Toolkit include?",
          },
          answer: {
            fr: "Une fois votre abonnement mensuel validé, vous accédez à des templates, guides et supports pour vous aider à cadrer vos missions, structurer vos livrables et gérer votre activité.",
            en: "Once your monthly subscription is validated, you get access to templates, guides and resources to help you frame missions, structure deliverables and manage your activity.",
          },
        },
      ],
    },
  ] satisfies FaqCategory[],
};
