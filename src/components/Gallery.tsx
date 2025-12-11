import { ImageWithFallback } from "./figma/ImageWithFallback";
import { categories, models } from "../data/modelsData";
import { ArrowRight, Home, Building2, DollarSign, Crown } from "lucide-react";
import { motion } from "motion/react";

interface GalleryProps {
  onCategoryClick: (categoryId: string) => void;
}

export function Gallery({ onCategoryClick }: GalleryProps) {
  const categoryIcons = {
    "villa-moderne": Building2,
    "maison-familiale": Home,
    "maison-economique": DollarSign,
    "villa-prestige": Crown,
  };

  const getCategoryImage = (categoryId: string) => {
    const firstModel = models.find(m => m.category === categoryId);
    return firstModel?.image || "";
  };

  const getModelCount = (categoryId: string) => {
    return models.filter(m => m.category === categoryId).length;
  };

  return (
    <section id="realisations" className="py-20 bg-gradient-to-br from-orange-50 via-white to-blue-50 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-orange-200/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2 
            className="bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Nos Modèles 3D
          </motion.h2>
          <motion.h3 
            className="mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Découvrez nos collections de maisons
          </motion.h3>
          <motion.p 
            className="text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Explorez notre catalogue de modèles 3D personnalisables, conçus spécialement pour les familles camerounaises.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => {
            const Icon = categoryIcons[category.id as keyof typeof categoryIcons];
            const modelCount = getModelCount(category.id);
            
            return (
              <motion.div
                key={category.id}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all cursor-pointer bg-white"
                onClick={() => onCategoryClick(category.id)}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
              >
                <div className="relative h-72 overflow-hidden">
                  <ImageWithFallback
                    src={getCategoryImage(category.id)}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
                  
                  {/* Icon */}
                  <motion.div 
                    className="absolute top-6 left-6 bg-orange-600 text-white p-4 rounded-2xl shadow-lg"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Icon className="size-8" />
                  </motion.div>

                  {/* Model count badge */}
                  <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-sm text-orange-600 px-4 py-2 rounded-full shadow-lg">
                    <span className="font-semibold">{modelCount} modèles</span>
                  </div>
                </div>

                <div className="p-6 bg-gradient-to-br from-white to-orange-50/30">
                  <h4 className="text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                    {category.name}
                  </h4>
                  <p className="text-gray-600 text-sm mb-4">
                    {category.description}
                  </p>
                  
                  <div className="flex items-center gap-2 text-orange-600 group-hover:gap-3 transition-all">
                    <span className="text-sm font-medium">Explorer la collection</span>
                    <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

                {/* Hover border effect */}
                <div className="absolute inset-0 border-4 border-orange-600 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </motion.div>
            );
          })}
        </div>

        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="inline-block bg-gradient-to-r from-orange-100 to-blue-100 rounded-2xl px-8 py-4 shadow-md">
            <p className="text-gray-700">
              ✨ Tous nos modèles sont <span className="text-orange-600 font-semibold">100% personnalisables</span> selon vos besoins et votre budget
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}