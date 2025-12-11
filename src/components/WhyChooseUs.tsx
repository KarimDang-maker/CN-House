import { Eye, DollarSign, ThumbsUp, Clock } from "lucide-react";

export function WhyChooseUs() {
  const reasons = [
    {
      icon: Eye,
      title: "Transparence Totale",
      description: "Vous savez exactement où va votre argent. Devis détaillés et rapports d'avancement réguliers."
    },
    {
      icon: DollarSign,
      title: "Meilleur Rapport Qualité-Prix",
      description: "Des matériaux fiables et un travail de qualité sans compromettre votre budget."
    },
    {
      icon: ThumbsUp,
      title: "Travail Professionnel",
      description: "Équipe qualifiée et expérimentée pour une construction selon les normes."
    },
    {
      icon: Clock,
      title: "Respect des Délais",
      description: "Planification rigoureuse et engagement sur les délais de livraison convenus."
    }
  ];

  return (
    <section className="py-20 bg-blue-600 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-white mb-4">Pourquoi Choisir CN House ?</h2>
          <h3 className="text-white mb-4">
            Votre satisfaction est notre priorité
          </h3>
          <p className="text-white/90 max-w-2xl mx-auto">
            Nous nous engageons à vous offrir une expérience de construction exceptionnelle.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div key={index} className="text-center">
                <div className="size-16 bg-gradient-to-br from-white/20 to-orange-600/30 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-white/30">
                  <Icon className="size-8 text-white" />
                </div>
                <h4 className="text-white mb-3">{reason.title}</h4>
                <p className="text-white/90">{reason.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center">
          <p className="text-xl mb-2">
            "Construisons ensemble votre avenir"
          </p>
          <p className="text-white/90">
            Avec CN House, transformez votre rêve de maison en réalité
          </p>
        </div>
      </div>
    </section>
  );
}