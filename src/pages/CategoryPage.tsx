import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { categories, models, type Model } from "../data/modelsData";
import { ArrowLeft, Home, Building2, DollarSign, Crown, Eye, Maximize2, Bed, Bath } from "lucide-react";
import { motion } from "motion/react";

interface CategoryPageProps {
  categoryId: string;
  onModelClick: (model: Model) => void;
  onBackClick: () => void;
}

export function CategoryPage({ categoryId, onModelClick, onBackClick }: CategoryPageProps) {
  const category = categories.find(c => c.id === categoryId);
  const categoryModels = models.filter(m => m.category === categoryId);

  const categoryIcons = {
    "villa-moderne": Building2,
    "maison-familiale": Home,
    "maison-economique": DollarSign,
    "villa-prestige": Crown,
  };

  const Icon = categoryIcons[categoryId as keyof typeof categoryIcons];

  if (!category) {
    return (
      <div className="py-20 text-center">
        <p>Catégorie non trouvée</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50">
      {/* Hero Section */}
      <motion.section 
        className="relative py-32 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-600 via-orange-500 to-blue-600 opacity-95" />
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.button
            onClick={onBackClick}
            className="flex items-center gap-2 text-white hover:text-orange-200 transition-colors mb-8 group"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ x: -5 }}
          >
            <ArrowLeft className="size-5 group-hover:-translate-x-1 transition-transform" />
            <span>Retour aux modèles 3D</span>
          </motion.button>

          <div className="max-w-4xl">
            <motion.div 
              className="flex items-center gap-4 mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <motion.div 
                className="bg-white/20 backdrop-blur-sm text-white p-5 rounded-2xl"
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
              >
                <Icon className="size-12" />
              </motion.div>
              <div>
                <h1 className="text-white mb-2">{category.name}</h1>
                <p className="text-white/90 text-lg">{category.description}</p>
              </div>
            </motion.div>

            <motion.div 
              className="bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-full inline-block"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <span className="font-semibold">{categoryModels.length} modèles disponibles</span>
            </motion.div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
      </motion.section>

      {/* Models Grid */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categoryModels.map((model, index) => {
              // Extract bedroom and bathroom counts from specs
              const bedroomMatch = model.specs.match(/(\d+)\s*chambre/i);
              const bathroomMatch = model.specs.match(/(\d+)\s*salle/i);
              const bedrooms = bedroomMatch ? bedroomMatch[1] : "—";
              const bathrooms = bathroomMatch ? bathroomMatch[1] : "—";

              return (
                <motion.div
                  key={model.id}
                  className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all cursor-pointer bg-white"
                  onClick={() => onModelClick(model)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -8, transition: { duration: 0.3 } }}
                >
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <ImageWithFallback
                      src={model.image}
                      alt={model.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    
                    {/* Price badge */}
                    <div className="absolute top-4 right-4 bg-orange-600 text-white px-4 py-2 rounded-full shadow-lg">
                      <span className="font-semibold">{model.price}</span>
                    </div>

                    {/* View button on hover */}
                    <motion.div 
                      className="absolute inset-0 bg-orange-600/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      initial={false}
                    >
                      <div className="text-center text-white">
                        <Eye className="size-12 mx-auto mb-3" />
                        <span className="font-semibold text-lg">Voir les détails</span>
                      </div>
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="p-6 bg-gradient-to-br from-white to-orange-50/30">
                    <h3 className="text-gray-900 mb-3 group-hover:text-orange-600 transition-colors">
                      {model.title}
                    </h3>
                    
                    {/* Specs */}
                    <div className="grid grid-cols-3 gap-3 mb-4">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Bed className="size-4 text-orange-600" />
                        <span className="text-sm">{bedrooms} ch.</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Bath className="size-4 text-orange-600" />
                        <span className="text-sm">{bathrooms} sdb.</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Maximize2 className="size-4 text-orange-600" />
                        <span className="text-sm">{model.surface}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                      {model.description}
                    </p>

                    {/* CTA */}
                    <div className="flex items-center gap-2 text-orange-600">
                      <span className="text-sm font-medium">Découvrir ce modèle</span>
                      <ArrowLeft className="size-4 rotate-180 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>

                  {/* Hover border effect */}
                  <div className="absolute inset-0 border-4 border-orange-600 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                </motion.div>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <motion.div 
            className="mt-16 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <div className="inline-block bg-gradient-to-r from-orange-100 to-blue-100 rounded-2xl px-8 py-6 shadow-lg">
              <p className="text-gray-700 mb-3">
                <span className="text-orange-600 font-semibold">Vous ne trouvez pas ce que vous cherchez ?</span>
              </p>
              <p className="text-gray-600">
                Tous nos modèles sont personnalisables. Contactez-nous pour créer votre maison sur mesure !
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}