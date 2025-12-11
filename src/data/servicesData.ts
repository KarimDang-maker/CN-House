import { Home, Wallet, ShoppingCart, Clipboard, Users, Award } from "lucide-react";

export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: typeof Home;
  images: string[];
  features: string[];
  benefits: string[];
  process: {
    step: number;
    title: string;
    description: string;
  }[];
}

export const servicesData: Service[] = [
  {
    id: "construction-cle-en-main",
    title: "Construction Clé en Main",
    shortDescription: "De la conception à la livraison, nous gérons votre projet de A à Z pour des maisons modernes et durables.",
    fullDescription: "Notre service de construction clé en main vous offre une solution complète et sans souci. Nous prenons en charge l'intégralité de votre projet, de la planification initiale jusqu'à la remise des clés. Avec CN House, vous bénéficiez d'une expertise camerounaise reconnue pour la construction de maisons modernes adaptées au climat local et aux besoins des familles.",
    icon: Home,
    images: [
      "https://images.unsplash.com/photo-1636790921342-cbdc4b783de6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBzaXRlJTIwd29ya2Vyc3xlbnwxfHx8fDE3NjM4MjUwNTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZSUyMGNvbnN0cnVjdGlvbnxlbnwxfHx8fDE3NjM4MzM4NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZSUyMGV4dGVyaW9yfGVufDF8fHx8MTc2Mzc4MzUwOXww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXclMjBob3VzZSUyMGNvbnN0cnVjdGlvbnxlbnwxfHx8fDE3NjM4MzM4NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
    ],
    features: [
      "Gestion complète du projet de construction",
      "Équipe de professionnels qualifiés et certifiés",
      "Respect strict des normes de construction locales",
      "Coordination avec toutes les parties prenantes",
      "Livraison dans les délais convenus",
      "Service après-vente et garantie constructeur",
      "Documentation complète du projet",
      "Réception des travaux avec vous"
    ],
    benefits: [
      "Gain de temps considérable pour vous",
      "Tranquillité d'esprit totale",
      "Un seul interlocuteur pour tout le projet",
      "Optimisation des coûts de construction",
      "Qualité garantie à chaque étape"
    ],
    process: [
      {
        step: 1,
        title: "Consultation initiale",
        description: "Rencontre pour comprendre vos besoins, votre vision et votre budget"
      },
      {
        step: 2,
        title: "Conception et plans",
        description: "Création des plans architecturaux et validation avec vous"
      },
      {
        step: 3,
        title: "Démarrage des travaux",
        description: "Mobilisation de l'équipe et début de la construction"
      },
      {
        step: 4,
        title: "Suivi régulier",
        description: "Points de contrôle réguliers et rapports d'avancement"
      },
      {
        step: 5,
        title: "Livraison clé en main",
        description: "Inspection finale et remise des clés de votre nouvelle maison"
      }
    ]
  },
  {
    id: "etude-conception",
    title: "Étude & Conception",
    shortDescription: "Analyse approfondie de votre projet et conception personnalisée adaptée à vos besoins et votre budget.",
    fullDescription: "Notre service d'étude et de conception transforme votre rêve en plans concrets. Nos architectes et ingénieurs expérimentés travaillent en étroite collaboration avec vous pour créer une conception qui reflète votre style de vie tout en respectant les contraintes techniques et budgétaires. Chaque projet est unique et mérite une attention particulière.",
    icon: Clipboard,
    images: [
      "https://images.unsplash.com/photo-1721244654346-9be0c0129e36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZSUyMGJsdWVwcmludHxlbnwxfHx8fDE3NjM5MTczMTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmUlMjBkcmF3aW5nfGVufDF8fHx8MTc2MzgzMzg1Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3QlMjBwbGFubmluZ3xlbnwxfHx8fDE3NjM4MzM4NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzZCUyMGhvdXNlJTIwbW9kZWx8ZW58MXx8fHwxNzYzODMzODUyfDA&ixlib=rb-4.1.0&q=80&w=1080"
    ],
    features: [
      "Analyse du terrain et étude de faisabilité",
      "Conception architecturale personnalisée",
      "Plans 3D pour visualiser votre future maison",
      "Estimation détaillée des coûts",
      "Calculs structurels par nos ingénieurs",
      "Optimisation de l'espace et de la lumière naturelle",
      "Adaptation au climat camerounais",
      "Révisions illimitées jusqu'à satisfaction"
    ],
    benefits: [
      "Une maison qui vous ressemble vraiment",
      "Optimisation maximale de votre budget",
      "Éviter les erreurs coûteuses de construction",
      "Vision claire du résultat final avant construction",
      "Conformité aux normes d'urbanisme"
    ],
    process: [
      {
        step: 1,
        title: "Briefing détaillé",
        description: "Discussion approfondie sur vos besoins, goûts et contraintes"
      },
      {
        step: 2,
        title: "Étude du terrain",
        description: "Analyse topographique et géotechnique de votre parcelle"
      },
      {
        step: 3,
        title: "Esquisses initiales",
        description: "Présentation de plusieurs concepts architecturaux"
      },
      {
        step: 4,
        title: "Développement du projet",
        description: "Affinement du design choisi avec plans détaillés"
      },
      {
        step: 5,
        title: "Plans finaux",
        description: "Remise des plans complets et du dossier technique"
      }
    ]
  },
  {
    id: "paiement-flexible",
    title: "Paiement Flexible",
    shortDescription: "Choisissez entre un paiement en une fois ou un paiement échelonné selon l'avancement des travaux.",
    fullDescription: "Chez CN House, nous comprenons que construire une maison est un investissement important. C'est pourquoi nous proposons des options de paiement flexibles adaptées à votre situation financière. Que vous préfériez régler en une fois pour bénéficier d'une remise, ou échelonner vos paiements selon l'avancement des travaux, nous avons la solution qui vous convient.",
    icon: Wallet,
    images: [
      "https://images.unsplash.com/photo-1676758033276-d519842f238c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXltZW50JTIwdHJhbnNhY3Rpb258ZW58MXx8fHwxNzYzOTE3MzE0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNlJTIwcGxhbm5pbmd8ZW58MXx8fHwxNzYzODMzODUyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGhhbmRzaGFrZXxlbnwxfHx8fDE3NjM4MzM4NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidWRnZXQlMjBwbGFubmluZ3xlbnwxfHx8fDE3NjM4MzM4NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
    ],
    features: [
      "Paiement en une fois avec réduction de 5%",
      "Paiement échelonné en 3 tranches principales",
      "Calendrier de paiement clair et transparent",
      "Reçus officiels pour chaque paiement",
      "Possibilité de paiement par virement bancaire",
      "Acceptation de Mobile Money (MTN, Orange)",
      "Pas de frais cachés ou de surprises",
      "Contrat détaillé protégeant vos intérêts"
    ],
    benefits: [
      "Meilleure gestion de votre trésorerie",
      "Flexibilité adaptée à votre budget",
      "Transparence totale sur les coûts",
      "Protection juridique via contrat en bonne et due forme",
      "Options adaptées aux salariés et entrepreneurs"
    ],
    process: [
      {
        step: 1,
        title: "Évaluation du projet",
        description: "Calcul précis du coût total de construction"
      },
      {
        step: 2,
        title: "Choix du mode de paiement",
        description: "Sélection de l'option qui correspond à votre situation"
      },
      {
        step: 3,
        title: "Signature du contrat",
        description: "Formalisation avec calendrier de paiement détaillé"
      },
      {
        step: 4,
        title: "Premier versement",
        description: "30% au démarrage ou montant total selon l'option choisie"
      },
      {
        step: 5,
        title: "Paiements suivants",
        description: "Règlements selon l'avancement des travaux (si paiement échelonné)"
      }
    ]
  },
  {
    id: "choix-materiaux",
    title: "Choix des Matériaux",
    shortDescription: "Liberté de choisir ou d'acheter vous-même vos matériaux chez nos fournisseurs partenaires de confiance.",
    fullDescription: "La transparence est au cœur de notre approche. CN House vous offre la liberté de participer activement au choix des matériaux de construction. Vous pouvez soit sélectionner parmi notre gamme de matériaux de qualité, soit les acheter directement chez nos fournisseurs partenaires. Cette approche garantit la meilleure qualité au meilleur prix, tout en vous donnant un contrôle total sur votre investissement.",
    icon: ShoppingCart,
    images: [
      "https://images.unsplash.com/photo-1595414440701-da000c40df9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidWlsZGluZyUyMG1hdGVyaWFsc3xlbnwxfHx8fDE3NjM5MTI5NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1593768193886-13c5e2d4b0fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBtYXRlcmlhbHN8ZW58MXx8fHwxNzYzODMzODUyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZSUyMGV4dGVyaW9yfGVufDF8fHx8MTc2Mzc4MzUwOXww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1628744876525-f2678d8af47f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZSUyMGludGVyaW9yJTIwbGl2aW5nfGVufDF8fHx8MTc2MzcyNjU0Nnww&ixlib=rb-4.1.0&q=80&w=1080"
    ],
    features: [
      "Large sélection de matériaux de qualité",
      "Partenariats avec les meilleurs fournisseurs",
      "Conseils d'experts sur le choix des matériaux",
      "Possibilité d'acheter directement chez les fournisseurs",
      "Vérification de la qualité des matériaux",
      "Liste détaillée des quantités nécessaires",
      "Accompagnement dans les magasins partenaires",
      "Garantie sur tous les matériaux recommandés"
    ],
    benefits: [
      "Transparence totale sur les coûts",
      "Meilleur rapport qualité-prix du marché",
      "Contrôle direct sur votre investissement",
      "Pas de majoration cachée sur les matériaux",
      "Liberté de choix selon vos préférences"
    ],
    process: [
      {
        step: 1,
        title: "Liste des matériaux",
        description: "Établissement de la liste complète selon vos plans"
      },
      {
        step: 2,
        title: "Présentation des options",
        description: "Proposition de différentes gammes de matériaux"
      },
      {
        step: 3,
        title: "Visite chez les fournisseurs",
        description: "Accompagnement pour voir et choisir les matériaux"
      },
      {
        step: 4,
        title: "Validation des choix",
        description: "Confirmation des matériaux sélectionnés"
      },
      {
        step: 5,
        title: "Approvisionnement",
        description: "Livraison coordonnée selon le planning des travaux"
      }
    ]
  },
  {
    id: "suivi-chantier",
    title: "Suivi de Chantier",
    shortDescription: "Accompagnement personnalisé et suivi régulier pour garantir la qualité et le respect des délais.",
    fullDescription: "Le suivi de chantier est crucial pour la réussite de votre projet. Notre équipe dédiée assure une surveillance constante des travaux, garantissant que chaque étape est réalisée selon les normes de qualité les plus élevées. Vous recevez des rapports réguliers avec photos et êtes invité à des visites de chantier pour constater l'avancement de votre future maison.",
    icon: Users,
    images: [
      "https://images.unsplash.com/photo-1759922378222-47ad736a174d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBzdXBlcnZpc2lvbnxlbnwxfHx8fDE3NjM5MTczMTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1581094271901-8022df4466f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBzaXRlfGVufDF8fHx8MTc2MzgzMzg1Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1636790921342-cbdc4b783de6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBzaXRlJTIwd29ya2Vyc3xlbnwxfHx8fDE3NjM4MjUwNTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZSUyMGNvbnN0cnVjdGlvbnxlbnwxfHx8fDE3NjM4MzM4NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
    ],
    features: [
      "Chef de chantier dédié à votre projet",
      "Rapports d'avancement hebdomadaires avec photos",
      "Visites de chantier programmées régulièrement",
      "Coordination de tous les corps de métiers",
      "Contrôle qualité à chaque étape",
      "Gestion des imprévus et solutions rapides",
      "Communication transparente et continue",
      "Application mobile pour suivre votre chantier"
    ],
    benefits: [
      "Tranquillité d'esprit totale",
      "Visibilité complète sur l'avancement",
      "Réactivité face aux problèmes",
      "Respect des délais garantis",
      "Qualité constante du travail"
    ],
    process: [
      {
        step: 1,
        title: "Lancement du chantier",
        description: "Réunion de démarrage avec toute l'équipe"
      },
      {
        step: 2,
        title: "Rapports hebdomadaires",
        description: "Envoi régulier de photos et compte-rendu d'avancement"
      },
      {
        step: 3,
        title: "Visites programmées",
        description: "Visite du chantier toutes les 2 semaines avec vous"
      },
      {
        step: 4,
        title: "Points de validation",
        description: "Validation des étapes clés avant de poursuivre"
      },
      {
        step: 5,
        title: "Réception des travaux",
        description: "Visite finale et liste de finitions si nécessaire"
      }
    ]
  },
  {
    id: "garantie-qualite",
    title: "Garantie Qualité",
    shortDescription: "Matériaux fiables et travail professionnel pour une construction durable au meilleur rapport qualité-prix.",
    fullDescription: "La qualité est notre priorité absolue. CN House s'engage à utiliser uniquement des matériaux conformes aux normes et à faire appel à des artisans qualifiés. Notre garantie qualité couvre tous les aspects de la construction, vous assurant une maison durable qui traversera les années sans problème. Nous ne faisons aucun compromis sur la qualité, car votre satisfaction et votre sécurité sont essentielles.",
    icon: Award,
    images: [
      "https://images.unsplash.com/photo-1590688466013-c869ed67b3d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxxdWFsaXR5JTIwaW5zcGVjdGlvbiUyMGhvdXNlfGVufDF8fHx8MTc2MzkxNzMxNHww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXclMjBob3VzZSUyMGNvbnN0cnVjdGlvbnxlbnwxfHx8fDE3NjM4MzM4NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZSUyMGV4dGVyaW9yfGVufDF8fHx8MTc2Mzc4MzUwOXww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZSUyMGV4dGVyaW9yfGVufDF8fHx8MTc2Mzc4MzUwOXww&ixlib=rb-4.1.0&q=80&w=1080"
    ],
    features: [
      "Garantie constructeur de 1 an incluse",
      "Extension possible à 2 ans (paiement cash)",
      "Matériaux certifiés et conformes aux normes",
      "Artisans qualifiés et expérimentés",
      "Tests de contrôle à chaque étape critique",
      "Documentation complète des matériaux utilisés",
      "Service après-vente réactif",
      "Inspection finale par expert indépendant"
    ],
    benefits: [
      "Protection de votre investissement",
      "Sérénité sur le long terme",
      "Maison durable et résistante",
      "Valeur de revente préservée",
      "Assistance en cas de problème"
    ],
    process: [
      {
        step: 1,
        title: "Sélection des matériaux",
        description: "Choix minutieux de matériaux de qualité certifiée"
      },
      {
        step: 2,
        title: "Contrôles réguliers",
        description: "Inspections à chaque étape importante de la construction"
      },
      {
        step: 3,
        title: "Tests de conformité",
        description: "Vérifications techniques (électricité, plomberie, structure)"
      },
      {
        step: 4,
        title: "Inspection finale",
        description: "Visite complète avec liste des points à corriger si nécessaire"
      },
      {
        step: 5,
        title: "Activation de la garantie",
        description: "Remise du certificat de garantie lors de la livraison"
      }
    ]
  }
];
