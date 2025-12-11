import { Home, Wallet, ShoppingCart, Clipboard, Users, Award } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { servicesData } from "../data/servicesData";

interface ServicesProps {
  onServiceClick?: (serviceId: string) => void;
}

export function Services({ onServiceClick }: ServicesProps) {
  const services = [
    {
      icon: Home,
      title: "Construction Clé en Main",
      description: "De la conception à la livraison, nous gérons votre projet de A à Z pour des maisons modernes et durables."
    },
    {
      icon: Clipboard,
      title: "Étude & Conception",
      description: "Analyse approfondie de votre projet et conception personnalisée adaptée à vos besoins et votre budget."
    },
    {
      icon: Wallet,
      title: "Paiement Flexible",
      description: "Choisissez entre un paiement en une fois ou un paiement échelonné selon l'avancement des travaux."
    },
    {
      icon: ShoppingCart,
      title: "Choix des Matériaux",
      description: "Liberté de choisir ou d'acheter vous-même vos matériaux chez nos fournisseurs partenaires de confiance."
    },
    {
      icon: Users,
      title: "Suivi de Chantier",
      description: "Accompagnement personnalisé et suivi régulier pour garantir la qualité et le respect des délais."
    },
    {
      icon: Award,
      title: "Garantie Qualité",
      description: "Matériaux fiables et travail professionnel pour une construction durable au meilleur rapport qualité-prix."
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-blue-600 mb-4">Nos Services</h2>
          <h3 className="mb-4">
            Un accompagnement complet pour votre projet
          </h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Nous offrons une gamme complète de services pour rendre votre projet de construction simple, transparent et accessible.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            const serviceData = servicesData[index];
            return (
              <Card 
                key={index} 
                className="border-2 hover:border-orange-600 transition-all cursor-pointer group hover:shadow-lg"
                onClick={() => onServiceClick?.(serviceData.id)}
              >
                <CardHeader>
                  <div className="size-12 bg-gradient-to-br from-blue-100 to-orange-100 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="size-6 text-blue-600" />
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{service.description}</p>
                  <p className="text-orange-600 mt-4 text-sm font-semibold group-hover:translate-x-2 transition-transform">
                    En savoir plus →
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-16 bg-blue-50 rounded-2xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="mb-4">Modes de Paiement Flexibles</h3>
              <p className="text-gray-600 mb-6">
                Nous comprenons que chaque projet est unique. C'est pourquoi nous proposons deux options de paiement adaptées à votre situation financière.
              </p>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="size-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm">1</span>
                  </div>
                  <div>
                    <h4 className="mb-1">Paiement en une fois</h4>
                    <p className="text-gray-600">
                      Réglez le montant total au démarrage et bénéficiez d'une réduction avantageuse.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="size-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm">2</span>
                  </div>
                  <div>
                    <h4 className="mb-1">Paiement échelonné</h4>
                    <p className="text-gray-600">
                      Payez selon l'avancement des travaux pour une meilleure gestion de votre budget.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="mb-4">Approvisionnement en Matériaux</h3>
              <p className="text-gray-600 mb-6">
                Profitez d'une transparence totale sur les matériaux utilisés dans votre construction.
              </p>
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="size-5 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs">✓</span>
                    </div>
                    <span className="text-gray-700">
                      Choisissez parmi notre sélection de matériaux de qualité
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="size-5 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs">✓</span>
                    </div>
                    <span className="text-gray-700">
                      Achetez vous-même chez nos fournisseurs partenaires
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="size-5 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs">✓</span>
                    </div>
                    <span className="text-gray-700">
                      Garantie du meilleur rapport qualité-prix
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}