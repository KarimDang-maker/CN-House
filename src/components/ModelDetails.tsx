import { X, Bed, Bath, Square, Check, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface ModelDetailsProps {
  model: {
    image: string;
    title: string;
    specs: string;
    price: string;
    surface: string;
    description: string;
    features: string[];
  };
  onClose: () => void;
}

export function ModelDetails({ model, onClose }: ModelDetailsProps) {
  const scrollToContact = () => {
    onClose();
    setTimeout(() => {
      const element = document.getElementById("contact");
      element?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-5xl w-full my-8 shadow-2xl">
        <div className="relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 size-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-colors"
          >
            <X className="size-6" />
          </button>
          
          <ImageWithFallback
            src={model.image}
            alt={model.title}
            className="w-full h-[400px] object-cover rounded-t-2xl"
          />
        </div>

        <div className="p-8">
          <div className="mb-6">
            <h2 className="mb-2">{model.title}</h2>
            <p className="text-gray-600">{model.description}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gradient-to-br from-blue-50 to-orange-50 rounded-xl p-6 border-2 border-blue-100">
              <div className="flex items-center gap-3 mb-2">
                <div className="size-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Bed className="size-5 text-white" />
                </div>
                <div>
                  <div className="text-gray-500 text-sm">Chambres</div>
                  <div>{model.specs.split("•")[0].trim()}</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-orange-50 rounded-xl p-6 border-2 border-blue-100">
              <div className="flex items-center gap-3 mb-2">
                <div className="size-10 bg-orange-600 rounded-lg flex items-center justify-center">
                  <Bath className="size-5 text-white" />
                </div>
                <div>
                  <div className="text-gray-500 text-sm">Salles de bain</div>
                  <div>{model.specs.split("•")[1].trim()}</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-orange-50 rounded-xl p-6 border-2 border-blue-100">
              <div className="flex items-center gap-3 mb-2">
                <div className="size-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Square className="size-5 text-white" />
                </div>
                <div>
                  <div className="text-gray-500 text-sm">Surface</div>
                  <div>{model.surface}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 mb-8 text-white">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-white/80 mb-1">Prix estimatif à partir de</div>
                <div className="text-3xl">{model.price}</div>
              </div>
              <div className="text-white/80 text-sm max-w-xs">
                * Prix indicatif pouvant varier selon les matériaux et finitions choisis
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="mb-4 flex items-center gap-2">
              <div className="size-8 bg-orange-600 rounded-lg flex items-center justify-center">
                <Check className="size-5 text-white" />
              </div>
              Caractéristiques incluses
            </h3>
            <div className="grid md:grid-cols-2 gap-3">
              {model.features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-orange-50 transition-colors">
                  <div className="size-5 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="size-3 text-white" />
                  </div>
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              onClick={scrollToContact}
              className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
              size="lg"
            >
              Demander un devis gratuit
              <ArrowRight className="ml-2 size-5" />
            </Button>
            <Button 
              onClick={onClose}
              variant="outline"
              className="border-2 border-orange-600 text-orange-600 hover:bg-orange-50"
              size="lg"
            >
              Voir d'autres modèles
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
