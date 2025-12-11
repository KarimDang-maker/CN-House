import { FileText, PenTool, Package, Hammer, CheckCircle, Key } from "lucide-react";

export interface ProcessStep {
  id: string;
  icon: typeof FileText;
  title: string;
  description: string;
  detailedDescription: string;
  subSteps: {
    title: string;
    description: string;
  }[];
  duration: string;
  deliverables: string[];
}

export const processSteps: ProcessStep[] = [
  {
    id: "etude-projet",
    icon: FileText,
    title: "Étude du Projet",
    description: "Analyse de vos besoins, budget et terrain pour définir votre projet idéal",
    detailedDescription: "Cette première étape est cruciale pour comprendre vos attentes et définir les bases solides de votre projet. Nous prenons le temps d'analyser tous les aspects pour vous proposer la meilleure solution adaptée à votre situation.",
    duration: "1 à 2 semaines",
    subSteps: [
      {
        title: "Première consultation gratuite",
        description: "Rencontre pour discuter de votre vision, vos besoins et vos contraintes budgétaires"
      },
      {
        title: "Analyse du terrain",
        description: "Étude topographique et géotechnique de votre parcelle pour évaluer sa constructibilité"
      },
      {
        title: "Étude de faisabilité",
        description: "Vérification de la conformité avec les règlements d'urbanisme et calcul des possibilités"
      },
      {
        title: "Estimation budgétaire",
        description: "Calcul détaillé des coûts prévisionnels en fonction de vos choix et du terrain"
      },
      {
        title: "Validation du projet",
        description: "Présentation de notre proposition et ajustements selon vos retours"
      }
    ],
    deliverables: [
      "Rapport d'étude du terrain",
      "Estimation budgétaire détaillée",
      "Plan de financement proposé",
      "Calendrier prévisionnel du projet",
      "Dossier de faisabilité complet"
    ]
  },
  {
    id: "conception",
    icon: PenTool,
    title: "Conception",
    description: "Création des plans architecturaux personnalisés selon vos préférences",
    detailedDescription: "Nos architectes transforment votre vision en plans concrets. Nous créons une conception unique qui reflète votre personnalité tout en respectant les contraintes techniques, climatiques et budgétaires du Cameroun.",
    duration: "2 à 3 semaines",
    subSteps: [
      {
        title: "Esquisse du concept",
        description: "Présentation de plusieurs propositions architecturales avec différentes orientations"
      },
      {
        title: "Développement du plan choisi",
        description: "Affinement de la conception avec plans détaillés des différents niveaux"
      },
      {
        title: "Modélisation 3D",
        description: "Création de visuels 3D réalistes pour mieux visualiser votre future maison"
      },
      {
        title: "Plans techniques",
        description: "Élaboration des plans d'architecture, structure, électricité et plomberie"
      },
      {
        title: "Validation finale",
        description: "Révisions et ajustements jusqu'à votre satisfaction complète"
      }
    ],
    deliverables: [
      "Plans architecturaux complets",
      "Rendus 3D photoréalistes",
      "Plans techniques (structure, électricité, plomberie)",
      "Plans de façades et coupes",
      "Dossier de permis de construire",
      "Descriptif détaillé des travaux"
    ]
  },
  {
    id: "choix-materiaux",
    icon: Package,
    title: "Choix des Matériaux",
    description: "Sélection des matériaux avec notre accompagnement ou achat direct",
    detailedDescription: "CN House vous offre une transparence totale sur les matériaux. Vous pouvez choisir parmi notre sélection de qualité ou acheter directement chez nos partenaires. Nous vous guidons pour optimiser votre budget sans compromettre la qualité.",
    duration: "1 à 2 semaines",
    subSteps: [
      {
        title: "Établissement de la liste",
        description: "Calcul précis des quantités de matériaux nécessaires pour votre projet"
      },
      {
        title: "Présentation des options",
        description: "Proposition de différentes gammes (standard, intermédiaire, premium) pour chaque matériau"
      },
      {
        title: "Visite des fournisseurs",
        description: "Accompagnement chez nos partenaires pour voir et toucher les matériaux"
      },
      {
        title: "Conseils techniques",
        description: "Explications sur les avantages et inconvénients de chaque option"
      },
      {
        title: "Finalisation des choix",
        description: "Validation de la sélection complète et calcul du budget final"
      }
    ],
    deliverables: [
      "Liste détaillée des matériaux avec quantités",
      "Catalogue des options disponibles",
      "Devis fournisseurs",
      "Guide de nos partenaires recommandés",
      "Planning d'approvisionnement"
    ]
  },
  {
    id: "construction",
    icon: Hammer,
    title: "Construction",
    description: "Réalisation des travaux par nos équipes professionnelles qualifiées",
    detailedDescription: "C'est le moment où votre rêve devient réalité ! Nos équipes expérimentées et qualifiées transforment les plans en une maison solide et durable. Chaque étape est réalisée avec soin et professionnalisme.",
    duration: "3 à 6 mois selon la taille",
    subSteps: [
      {
        title: "Préparation du terrain",
        description: "Nettoyage, nivellement et délimitation du chantier"
      },
      {
        title: "Fondations",
        description: "Excavation et coulage des fondations selon les études techniques"
      },
      {
        title: "Élévation des murs",
        description: "Construction des murs porteurs et de séparation"
      },
      {
        title: "Charpente et toiture",
        description: "Mise en place de la structure du toit et couverture"
      },
      {
        title: "Second œuvre",
        description: "Installation des réseaux (électricité, plomberie), menuiseries et finitions"
      }
    ],
    deliverables: [
      "Maison hors d'eau hors d'air",
      "Installation électrique complète",
      "Plomberie et sanitaires",
      "Menuiseries (portes et fenêtres)",
      "Peinture et revêtements de sol",
      "Carnet de chantier avec photos"
    ]
  },
  {
    id: "suivi-controle",
    icon: CheckCircle,
    title: "Suivi & Contrôle",
    description: "Supervision continue et rapports réguliers sur l'avancement",
    detailedDescription: "Durant toute la construction, notre équipe assure un suivi rigoureux pour garantir la qualité et le respect des délais. Vous êtes informé en temps réel de l'avancement de votre projet.",
    duration: "Tout au long de la construction",
    subSteps: [
      {
        title: "Coordination quotidienne",
        description: "Le chef de chantier organise et supervise le travail de toutes les équipes"
      },
      {
        title: "Contrôles qualité réguliers",
        description: "Inspections à chaque étape critique pour vérifier la conformité"
      },
      {
        title: "Rapports hebdomadaires",
        description: "Envoi de photos et compte-rendu détaillé de l'avancement"
      },
      {
        title: "Visites programmées",
        description: "Vous pouvez visiter le chantier toutes les 2 semaines avec nous"
      },
      {
        title: "Gestion des imprévus",
        description: "Réactivité et solutions rapides en cas de problème ou modification"
      }
    ],
    deliverables: [
      "Rapports hebdomadaires avec photos",
      "Planning mis à jour régulièrement",
      "Points de validation à chaque étape",
      "Accès à l'application de suivi",
      "Disponibilité téléphonique constante"
    ]
  },
  {
    id: "livraison",
    icon: Key,
    title: "Livraison Clé en Main",
    description: "Remise de votre maison finalisée, prête à être habitée",
    detailedDescription: "Le grand jour est arrivé ! Nous vous remettons les clés de votre nouvelle maison entièrement terminée et prête à être habitée. Tous les détails ont été vérifiés et votre satisfaction est notre priorité.",
    duration: "1 semaine",
    subSteps: [
      {
        title: "Nettoyage complet",
        description: "Nettoyage approfondi de toute la maison et des extérieurs"
      },
      {
        title: "Vérifications finales",
        description: "Tests de tous les équipements (électricité, plomberie, menuiseries)"
      },
      {
        title: "Visite de pré-réception",
        description: "Visite complète avec vous pour noter les éventuels détails à corriger"
      },
      {
        title: "Finitions et corrections",
        description: "Réalisation rapide des ajustements identifiés lors de la visite"
      },
      {
        title: "Remise des clés officielle",
        description: "Signature du procès-verbal de réception et remise des clés et documents"
      }
    ],
    deliverables: [
      "Maison 100% terminée et propre",
      "Tous les documents techniques",
      "Plans conformes à l'exécution",
      "Certificat de garantie",
      "Guide d'entretien de votre maison",
      "Coordonnées de nos fournisseurs",
      "Service après-vente activé"
    ]
  }
];
