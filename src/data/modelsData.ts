export interface Model {
  id: string;
  image: string;
  images?: string[]; // Multiple images for carousel
  title: string;
  specs: string;
  price: string;
  surface: string;
  description: string;
  features: string[];
  category: string;
}

export const categories = [
  {
    id: "villa-moderne",
    name: "Villas Modernes",
    description: "Des villas spacieuses au design contemporain",
    icon: "🏛️"
  },
  {
    id: "maison-familiale",
    name: "Maisons Familiales",
    description: "Confort et fonctionnalité pour toute la famille",
    icon: "🏠"
  },
  {
    id: "maison-economique",
    name: "Maisons Économiques",
    description: "Solutions abordables sans compromis sur la qualité",
    icon: "💰"
  },
  {
    id: "villa-prestige",
    name: "Villas de Prestige",
    description: "Le summum du luxe et du raffinement",
    icon: "👑"
  }
];

export const models: Model[] = [
  // Villas Modernes
  {
    id: "vm-1",
    category: "villa-moderne",
    image: "https://images.unsplash.com/photo-1627141234469-24711efb373c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZSUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NjM1MDEwNjF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    images: [
      "https://images.unsplash.com/photo-1627141234469-24711efb373c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZSUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NjM1MDEwNjF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1627141234469-24711efb373c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZSUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NjM1MDEwNjF8MA&ixlib=rb-4.1.0&q=80&w=1080"
    ],
    title: "Villa Moderne Familiale",
    specs: "4 chambres • 3 salles de bain",
    price: "45 000 000 FCFA",
    surface: "200 m²",
    description: "Une villa spacieuse et moderne, parfaite pour une famille nombreuse. Design contemporain avec de grandes baies vitrées pour une luminosité optimale.",
    features: [
      "Salon et salle à manger spacieux",
      "Cuisine moderne équipée",
      "Suite parentale avec dressing",
      "Terrasse couverte",
      "Garage double",
      "Jardin aménageable",
      "Système de sécurité",
      "Pré-installation climatisation"
    ]
  },
  {
    id: "vm-2",
    category: "villa-moderne",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
    title: "Villa Architecte",
    specs: "4 chambres • 3 salles de bain",
    price: "48 000 000 FCFA",
    surface: "220 m²",
    description: "Design architectural unique avec des lignes épurées et des espaces lumineux. Parfaite pour les amateurs d'architecture contemporaine.",
    features: [
      "Architecture signature",
      "Grandes baies vitrées",
      "Cuisine américaine haut de gamme",
      "Suite parentale luxueuse",
      "Terrasse panoramique",
      "Pool house aménageable",
      "Garage double avec rangement",
      "Domotique intégrée"
    ]
  },
  {
    id: "vm-3",
    category: "villa-moderne",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800",
    title: "Villa Contemporaine Plus",
    specs: "5 chambres • 4 salles de bain",
    price: "52 000 000 FCFA",
    surface: "240 m²",
    description: "Villa spacieuse au style minimaliste avec des matériaux nobles. Idéale pour les grandes familles recherchant espace et modernité.",
    features: [
      "5 chambres dont 2 suites",
      "Double salon",
      "Cuisine équipée premium",
      "Bureau indépendant",
      "Terrasse avec pergola",
      "Garage triple",
      "Système sécurité avancé",
      "Installation piscine prévue"
    ]
  },
  {
    id: "vm-4",
    category: "villa-moderne",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
    title: "Villa Minimaliste",
    specs: "3 chambres • 2 salles de bain",
    price: "42 000 000 FCFA",
    surface: "180 m²",
    description: "Élégance et simplicité au service du confort. Design épuré avec des espaces fluides et fonctionnels.",
    features: [
      "Design minimaliste raffiné",
      "Espaces ouverts",
      "Cuisine avec îlot central",
      "Suite parentale avec bain",
      "Jardin zen",
      "Garage double",
      "Matériaux durables",
      "Éclairage LED intégré"
    ]
  },

  // Maisons Familiales
  {
    id: "mf-1",
    category: "maison-familiale",
    image: "https://images.unsplash.com/photo-1606246481699-f16245882373?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjBob21lJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzYzNTQyNTc5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Maison Contemporaine",
    specs: "3 chambres • 2 salles de bain",
    price: "32 000 000 FCFA",
    surface: "150 m²",
    description: "Design contemporain élégant et fonctionnel. Idéale pour une famille de taille moyenne recherchant confort et modernité.",
    features: [
      "Plan ouvert salon-cuisine",
      "Chambres climatisées",
      "Finitions de qualité",
      "Balcon ou véranda",
      "Parking couvert",
      "Buanderie",
      "Installation eau et électricité",
      "Espace vert"
    ]
  },
  {
    id: "mf-2",
    category: "maison-familiale",
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
    title: "Maison Traditionnelle Moderne",
    specs: "4 chambres • 2 salles de bain",
    price: "35 000 000 FCFA",
    surface: "170 m²",
    description: "Alliance parfaite entre tradition et modernité. Espaces généreux pour une vie familiale épanouie.",
    features: [
      "Grand salon familial",
      "Salle à manger séparée",
      "Cuisine équipée moderne",
      "4 chambres spacieuses",
      "Véranda couverte",
      "Parking double",
      "Cour intérieure",
      "Citerne d'eau"
    ]
  },
  {
    id: "mf-3",
    category: "maison-familiale",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
    title: "Maison Fonctionnelle",
    specs: "3 chambres • 2 salles de bain",
    price: "28 000 000 FCFA",
    surface: "140 m²",
    description: "Optimisation des espaces pour un confort maximum. Parfaite pour les familles actives.",
    features: [
      "Plan optimisé",
      "Cuisine ouverte",
      "Chambres bien agencées",
      "Salle de bain familiale",
      "Suite parentale",
      "Espace rangement",
      "Parking simple",
      "Jardin privatif"
    ]
  },
  {
    id: "mf-4",
    category: "maison-familiale",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800",
    title: "Maison Confort Plus",
    specs: "4 chambres • 3 salles de bain",
    price: "38 000 000 FCFA",
    surface: "185 m²",
    description: "Espace et confort pour toute la famille. Distribution intelligente des pièces pour préserver l'intimité.",
    features: [
      "Double séjour",
      "Cuisine semi-ouverte",
      "Suite parentale avec dressing",
      "3 chambres enfants",
      "Salle de jeux/bureau",
      "Terrasse arrière",
      "Garage et rangements",
      "Pré-câblage domotique"
    ]
  },

  // Maisons Économiques
  {
    id: "me-1",
    category: "maison-economique",
    image: "https://images.unsplash.com/photo-1721244653652-268631ec049a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3VzZSUyMGJsdWVwcmludCUyMHBsYW5uaW5nfGVufDF8fHx8MTc2MzU0MjU3OXww&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Maison Économique",
    specs: "2 chambres • 1 salle de bain",
    price: "18 000 000 FCFA",
    surface: "80 m²",
    description: "Solution abordable sans compromis sur la qualité. Parfaite pour jeunes couples ou petit budget souhaitant devenir propriétaire.",
    features: [
      "Plan optimisé",
      "Cuisine fonctionnelle",
      "Salon lumineux",
      "Chambres confortables",
      "Salle d'eau moderne",
      "Parking simple",
      "Construction durable",
      "Évolutive (extension possible)"
    ]
  },
  {
    id: "me-2",
    category: "maison-economique",
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800",
    title: "Starter Home",
    specs: "2 chambres • 1 salle de bain",
    price: "16 500 000 FCFA",
    surface: "75 m²",
    description: "Votre première maison à prix accessible. Compacte mais bien pensée pour un quotidien confortable.",
    features: [
      "Salon-salle à manger ouvert",
      "Cuisine équipée basique",
      "2 chambres",
      "Salle d'eau complète",
      "Petite véranda",
      "Parking extérieur",
      "Matériaux locaux de qualité",
      "Extension future possible"
    ]
  },
  {
    id: "me-3",
    category: "maison-economique",
    image: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800",
    title: "Maison Compacte",
    specs: "3 chambres • 1 salle de bain",
    price: "22 000 000 FCFA",
    surface: "95 m²",
    description: "Trois chambres dans un format optimisé. Idéale pour jeune famille avec budget maîtrisé.",
    features: [
      "3 chambres fonctionnelles",
      "Salon confortable",
      "Cuisine aménagée",
      "Salle de bain familiale",
      "Rangements intégrés",
      "Parking",
      "Cour privative",
      "Bonne isolation"
    ]
  },
  {
    id: "me-4",
    category: "maison-economique",
    image: "https://images.unsplash.com/photo-1622372738946-62e02505feb3?w=800",
    title: "Maison Évolutive",
    specs: "2 chambres • 1 salle de bain",
    price: "19 500 000 FCFA",
    surface: "85 m²",
    description: "Conçue pour évoluer avec vous. Structure prévue pour extensions futures.",
    features: [
      "Plan évolutif intelligent",
      "Base solide extensible",
      "2 chambres actuelles",
      "Possibilité 3ème chambre",
      "Cuisine modulable",
      "Salon polyvalent",
      "Parking + espace extension",
      "Fondations renforcées"
    ]
  },

  // Villas de Prestige
  {
    id: "vp-1",
    category: "villa-prestige",
    image: "https://images.unsplash.com/photo-1709229538991-b8aee3bebdde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMGJ1aWxkaW5nJTIwbWF0ZXJpYWxzfGVufDF8fHx8MTc2MzU0MDYxOXww&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Villa de Prestige",
    specs: "5 chambres • 4 salles de bain",
    price: "65 000 000 FCFA",
    surface: "300 m²",
    description: "Le summum du luxe et du confort. Villa d'exception avec finitions haut de gamme pour une vie de standing.",
    features: [
      "Double séjour",
      "Cuisine américaine premium",
      "Suite parentale avec jacuzzi",
      "Bureau/bibliothèque",
      "Salle de sport",
      "Piscine aménageable",
      "Garage triple",
      "Domotique et sécurité avancée"
    ]
  },
  {
    id: "vp-2",
    category: "villa-prestige",
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800",
    title: "Villa Luxe Contemporain",
    specs: "6 chambres • 5 salles de bain",
    price: "75 000 000 FCFA",
    surface: "350 m²",
    description: "Architecture d'exception pour un style de vie prestigieux. Finitions luxueuses et équipements haut de gamme.",
    features: [
      "Hall d'entrée impressionnant",
      "Salon triple hauteur",
      "Cuisine chef avec cave",
      "Master suite panoramique",
      "Home cinéma",
      "Spa et sauna",
      "Piscine à débordement",
      "Système domotique complet"
    ]
  },
  {
    id: "vp-3",
    category: "villa-prestige",
    image: "https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?w=800",
    title: "Villa Grand Standing",
    specs: "5 chambres • 4 salles de bain",
    price: "68 000 000 FCFA",
    surface: "320 m²",
    description: "Résidence de prestige avec vue panoramique. Matériaux nobles et prestations exceptionnelles.",
    features: [
      "Séjour cathédrale",
      "Cuisine gastronomique",
      "Suite royale 80m²",
      "4 suites invités",
      "Wine cellar",
      "Piscine chauffée",
      "Garage 4 voitures",
      "Sécurité maximale"
    ]
  },
  {
    id: "vp-4",
    category: "villa-prestige",
    image: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800",
    title: "Villa Architecte Prestige",
    specs: "5 chambres • 5 salles de bain",
    price: "80 000 000 FCFA",
    surface: "380 m²",
    description: "Chef-d'œuvre architectural signé. Pour une élite recherchant l'exclusivité absolue.",
    features: [
      "Design architectural unique",
      "Matériaux d'exception",
      "Suite parentale palatiale",
      "Appartement invités indépendant",
      "Salle de sport équipée",
      "Piscine infinity + pool house",
      "Garage collectionneurs",
      "Technologie smart home"
    ]
  }
];