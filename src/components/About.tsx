import { Target, Heart, Shield } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function About() {
  return (
    <section id="a-propos" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-blue-600 mb-4">À propos de CN House</h2>
            <h3 className="mb-6">
              Votre partenaire de confiance pour construire l'avenir
            </h3>
            <p className="text-gray-600 mb-6">
              CN House est une entreprise de construction spécialisée dans les maisons modernes, durables et adaptées aux besoins des familles camerounaises. Notre mission est de rendre la construction accessible et transparente grâce à un accompagnement complet.
            </p>
            <p className="text-gray-600 mb-8">
              De l'étude du projet à la livraison clé en main, nous vous accompagnons à chaque étape : conception, choix des matériaux, suivi du chantier. Avec CN House, bénéficiez d'un travail professionnel et d'une transparence totale.
            </p>

            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <Target className="size-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="mb-2">Notre Mission</h4>
                  <p className="text-gray-600">
                    Rendre la construction accessible avec un accompagnement complet et transparent
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <Heart className="size-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="mb-2">Nos Valeurs</h4>
                  <p className="text-gray-600">
                    Professionnalisme, transparence et engagement envers nos clients
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <Shield className="size-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="mb-2">Notre Engagement</h4>
                  <p className="text-gray-600">
                    Matériaux fiables au meilleur rapport qualité-prix pour des maisons durables
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1634231647709-06609f7dd3ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjB3b3JrZXJzJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzYzNDgyODk5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Construction CN House"
              className="w-full h-[500px] object-cover rounded-lg shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-gradient-to-br from-blue-600 to-orange-600 text-white p-6 rounded-lg shadow-xl">
              <div className="text-4xl mb-2">10+</div>
              <div>Années d'expérience</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}