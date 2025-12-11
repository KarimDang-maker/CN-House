export interface Testimonial {
  id: string;
  name: string;
  location: string;
  text: string;
  rating: number;
  initials: string;
  image: string;
  project: string;
  completionDate: string;
  fullTestimonial: string;
  highlights: string[];
}

export const testimonials: Testimonial[] = [
  {
    id: "testimonial-1",
    name: "Marie Nguema",
    location: "Douala",
    text: "CN House a transformé notre rêve en réalité. La transparence et le professionnalisme de l'équipe nous ont rassurés à chaque étape.",
    rating: 5,
    initials: "MN",
    image: "https://images.unsplash.com/photo-1668752741330-8adc5cef7485?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzYzOTIwMDUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    project: "Villa Familiale 4 Chambres",
    completionDate: "Septembre 2024",
    fullTestimonial: "Nous cherchions depuis longtemps une entreprise de construction fiable pour notre projet de maison familiale. CN House a dépassé toutes nos attentes ! Dès la première rencontre, l'équipe a pris le temps de comprendre nos besoins, notre budget et nos préférences. Les plans proposés étaient exactement ce que nous voulions.\n\nCe qui nous a le plus marqués, c'est la transparence totale à chaque étape. Nous recevions des rapports hebdomadaires avec photos, et nous pouvions visiter le chantier quand nous le souhaitions. Le chef de chantier était toujours disponible pour répondre à nos questions.\n\nLe paiement échelonné selon l'avancement des travaux nous a vraiment rassurés, car nous ne payions que pour le travail déjà réalisé. Notre maison est magnifique, solide et exactement comme nous l'avions imaginée. Merci infiniment à toute l'équipe CN House !",
    highlights: [
      "Transparence totale du processus",
      "Rapports hebdomadaires détaillés",
      "Respect du budget et des délais",
      "Équipe professionnelle et à l'écoute",
      "Qualité de construction exceptionnelle"
    ]
  },
  {
    id: "testimonial-2",
    name: "Jean Mballa",
    location: "Yaoundé",
    text: "Le paiement échelonné nous a permis de gérer notre budget facilement. L'équipe est toujours disponible et le suivi du chantier est impeccable.",
    rating: 5,
    initials: "JM",
    image: "https://images.unsplash.com/photo-1614890020586-8e72b96fdc39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwbWFuJTIwYnVzaW5lc3NtYW58ZW58MXx8fHwxNzYzOTIwMDUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    project: "Maison Économique 3 Chambres",
    completionDate: "Juillet 2024",
    fullTestimonial: "En tant que jeune couple, nous avions un budget limité mais le rêve de construire notre propre maison. CN House a rendu ce rêve possible grâce à leur approche flexible et transparente.\n\nLe système de paiement échelonné selon l'avancement des travaux a été crucial pour nous. Nous payions uniquement pour les étapes terminées et validées, ce qui nous a permis de mieux gérer notre budget mensuel. Pas de mauvaises surprises !\n\nL'accompagnement dans le choix des matériaux chez leurs fournisseurs partenaires nous a permis d'optimiser nos dépenses tout en gardant une excellente qualité. Le chef de chantier, Monsieur Kamga, était exceptionnel - toujours ponctuel, professionnel et prêt à expliquer chaque détail.\n\nAujourd'hui, nous habitons dans notre belle maison depuis 5 mois et nous ne pourrions pas être plus heureux. Je recommande CN House à tous mes amis et collègues !",
    highlights: [
      "Paiement échelonné très pratique",
      "Budget bien maîtrisé",
      "Excellent rapport qualité-prix",
      "Accompagnement personnalisé",
      "Équipe de chantier professionnelle"
    ]
  },
  {
    id: "testimonial-3",
    name: "Patricia Essomba",
    location: "Bafoussam",
    text: "J'ai adoré pouvoir choisir mes propres matériaux chez leurs fournisseurs. La qualité de construction est excellente et le rapport qualité-prix imbattable.",
    rating: 5,
    initials: "PE",
    image: "https://images.unsplash.com/photo-1639571786956-eb4b40cc03cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBzbWlsaW5nfGVufDF8fHx8MTc2Mzg5NjIwNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    project: "Villa Moderne 5 Chambres",
    completionDate: "Octobre 2024",
    fullTestimonial: "Après avoir contacté plusieurs entreprises de construction, j'ai choisi CN House pour leur approche unique et transparente. Ce qui m'a vraiment séduite, c'est la possibilité de choisir et d'acheter moi-même les matériaux chez leurs fournisseurs partenaires.\n\nCela m'a permis de voir exactement ce que j'achetais, de comparer les prix et de choisir selon mes préférences personnelles. L'équipe de CN House m'a accompagnée dans tous mes choix, me conseillant sur les meilleurs matériaux selon mon budget et mes besoins.\n\nLa construction s'est déroulée sans accroc. Chaque étape était planifiée avec précision et l'équipe respectait scrupuleusement le planning. Les finitions sont impeccables - on voit vraiment que ce sont des professionnels passionnés par leur métier.\n\nMa villa moderne à 5 chambres est aujourd'hui la plus belle du quartier ! Tous mes voisins me demandent qui l'a construite. CN House, vous avez gagné une cliente à vie et une ambassadrice !",
    highlights: [
      "Liberté de choix des matériaux",
      "Accompagnement expert et conseils",
      "Finitions de qualité supérieure",
      "Respect strict du planning",
      "Résultat final exceptionnel"
    ]
  }
];