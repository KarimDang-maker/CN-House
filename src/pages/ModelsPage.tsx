import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { models, categories } from "../data/modelsData";
import { useState } from "react";
import { ModelDetails } from "../components/ModelDetails";
import { ArrowLeft, Home, Maximize2, DollarSign } from "lucide-react";

export function ModelsPage() {
  const { category } = useParams<{ category: string }>();
  const [selectedModel, setSelectedModel] = useState<number | null>(null);

  const categoryInfo = categories.find(cat => cat.id === category);
  const categoryModels = models.filter(model => model.category === category);

  if (!categoryInfo || categoryModels.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="mb-4">Catégorie non trouvée</h2>
          <Link 
            to="/#realisations"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg hover:from-blue-700 hover:to-blue-600 transition-all"
          >
            <ArrowLeft className="size-4" />
            Retour aux catégories
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-orange-50">
      {/* Header Section with Breadcrumb */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-600 via-blue-500 to-orange-600 text-white py-16"
      >
        <div className="container mx-auto px-4">
          <Link 
            to="/#realisations"
            className="inline-flex items-center gap-2 mb-6 text-white/90 hover:text-white transition-colors group"
          >
            <ArrowLeft className="size-4 group-hover:-translate-x-1 transition-transform" />
            <span>Retour aux catégories</span>
          </Link>
          
          <div className="flex items-center gap-4 mb-4">
            <span className="text-6xl">{categoryInfo.icon}</span>
            <div>
              <motion.h1 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="mb-2"
              >
                {categoryInfo.name}
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="text-blue-100 text-lg"
              >
                {categoryInfo.description}
              </motion.p>
            </div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex items-center gap-6 mt-6 text-blue-100"
          >
            <div className="flex items-center gap-2">
              <Home className="size-5" />
              <span>{categoryModels.length} modèles disponibles</span>
            </div>
            <div className="h-4 w-px bg-blue-300"></div>
            <span>Tous personnalisables</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Models Grid */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categoryModels.map((model, index) => (
            <motion.div
              key={model.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-orange-400 cursor-pointer"
              onClick={() => setSelectedModel(index)}
            >
              {/* Image Section */}
              <div className="relative overflow-hidden h-64">
                <ImageWithFallback
                  src={model.image}
                  alt={model.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <span className="text-white flex items-center gap-2">
                      <Maximize2 className="size-4" />
                      Voir les détails
                    </span>
                  </div>
                </div>
                
                {/* Price Badge */}
                <div className="absolute top-4 right-4">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: index * 0.1 + 0.3, type: "spring" }}
                    className="bg-gradient-to-br from-orange-500 to-orange-600 text-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2"
                  >
                    <DollarSign className="size-4" />
                    <span className="font-semibold">{model.price.split(' ')[0]}M</span>
                  </motion.div>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6">
                <h3 className="mb-2 text-gray-900 group-hover:text-blue-600 transition-colors">
                  {model.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {model.description}
                </p>

                {/* Specs */}
                <div className="flex items-center gap-4 mb-4 text-sm">
                  <div className="flex items-center gap-1 text-gray-700">
                    <Home className="size-4 text-blue-600" />
                    <span>{model.surface}</span>
                  </div>
                  <div className="h-4 w-px bg-gray-300"></div>
                  <span className="text-gray-700">{model.specs}</span>
                </div>

                {/* Features Preview */}
                <div className="flex flex-wrap gap-2">
                  {model.features.slice(0, 3).map((feature, i) => (
                    <span 
                      key={i}
                      className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs border border-blue-100"
                    >
                      {feature}
                    </span>
                  ))}
                  {model.features.length > 3 && (
                    <span className="px-3 py-1 bg-orange-50 text-orange-600 rounded-full text-xs border border-orange-200 font-semibold">
                      +{model.features.length - 3} autres
                    </span>
                  )}
                </div>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full mt-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg font-medium hover:from-blue-700 hover:to-blue-600 transition-all shadow-md hover:shadow-lg"
                >
                  Découvrir ce modèle
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 bg-gradient-to-r from-blue-600 via-blue-500 to-orange-600 rounded-2xl p-8 text-white text-center"
        >
          <h3 className="mb-3">Tous nos modèles sont personnalisables</h3>
          <p className="mb-6 text-blue-100 max-w-2xl mx-auto">
            Chaque projet est unique. Nous adaptons nos modèles selon vos besoins, votre budget et vos préférences en matière de matériaux et de finitions.
          </p>
          <Link
            to="/#contact"
            className="inline-flex items-center gap-2 px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl"
          >
            Demander un devis personnalisé
          </Link>
        </motion.div>
      </div>

      {/* Model Details Modal */}
      {selectedModel !== null && (
        <ModelDetails 
          model={categoryModels[selectedModel]} 
          onClose={() => setSelectedModel(null)} 
        />
      )}
    </div>
  );
}
