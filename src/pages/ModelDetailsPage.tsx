import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { type Model } from "../data/modelsData";
import { ArrowLeft, Bed, Bath, Maximize2, Check, Phone, Mail, Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";

interface ModelDetailsPageProps {
  model: Model;
  onBackClick: () => void;
}

export function ModelDetailsPage({ model, onBackClick }: ModelDetailsPageProps) {
  const [activeTab, setActiveTab] = useState<"features" | "payment">("features");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Default images if model doesn't have multiple images
  const defaultImages = [
    model.image,
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZSUyMGV4dGVyaW9yfGVufDF8fHx8MTc2Mzc4MzUwOXww&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1628744876525-f2678d8af47f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZSUyMGludGVyaW9yJTIwbGl2aW5nfGVufDF8fHx8MTc2MzcyNjU0Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1592506119503-c0b18879bd5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZSUyMGtpdGNoZW58ZW58MXx8fHwxNzYzODMzODUyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1625579002297-aeebbf69de89?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3VzZSUyMGJlZHJvb218ZW58MXx8fHwxNzYzODMzODUxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1696237583261-029171ee31fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZSUyMGdhcmRlbnxlbnwxfHx8fDE3NjM4MzM4NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
  ];

  const images = model.images && model.images.length > 0 ? model.images : defaultImages;

  // Auto-play carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 4000); // Change image every 4 seconds

    return () => clearInterval(interval);
  }, [images.length]);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  // Extract bedroom and bathroom counts
  const bedroomMatch = model.specs.match(/(\d+)\s*chambre/i);
  const bathroomMatch = model.specs.match(/(\d+)\s*salle/i);
  const bedrooms = bedroomMatch ? bedroomMatch[1] : "—";
  const bathrooms = bathroomMatch ? bathroomMatch[1] : "—";

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50">
      {/* Header */}
      <motion.div 
        className="bg-gradient-to-br from-orange-600 via-orange-500 to-blue-600 py-8 relative overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
        <div className="container mx-auto px-4 relative z-10">
          <motion.button
            onClick={onBackClick}
            className="flex items-center gap-2 text-white hover:text-orange-200 transition-colors group"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ x: -5 }}
          >
            <ArrowLeft className="size-5 group-hover:-translate-x-1 transition-transform" />
            <span>Retour à la collection</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Image Carousel */}
          <motion.div
            className="relative rounded-2xl overflow-hidden shadow-2xl h-[500px] bg-gray-900"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {/* Carousel Images */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentImageIndex}
                className="absolute inset-0"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
              >
                <ImageWithFallback
                  src={images[currentImageIndex]}
                  alt={`${model.title} - Image ${currentImageIndex + 1}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-all z-10 group"
              aria-label="Image précédente"
            >
              <ChevronLeft className="size-6 group-hover:-translate-x-0.5 transition-transform" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-all z-10 group"
              aria-label="Image suivante"
            >
              <ChevronRight className="size-6 group-hover:translate-x-0.5 transition-transform" />
            </button>

            {/* Image Counter */}
            <div className="absolute top-6 right-6 bg-black/50 backdrop-blur-sm text-white px-4 py-2 rounded-full z-10">
              <span className="text-sm font-medium">
                {currentImageIndex + 1} / {images.length}
              </span>
            </div>

            {/* Dot Indicators */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentImageIndex
                      ? "bg-orange-600 w-8"
                      : "bg-white/50 hover:bg-white/80"
                  }`}
                  aria-label={`Aller à l'image ${index + 1}`}
                />
              ))}
            </div>

            {/* Price overlay */}
            <div className="absolute bottom-6 left-6 z-10">
              <motion.div 
                className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <p className="text-gray-600 text-sm mb-1">Prix de construction</p>
                <p className="text-orange-600 text-3xl font-bold">{model.price}</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h1 className="text-gray-900 mb-4">{model.title}</h1>
            <p className="text-gray-600 text-lg mb-8">{model.description}</p>

            {/* Specs Grid */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <motion.div 
                className="bg-white rounded-xl p-4 shadow-md border-2 border-orange-100 hover:border-orange-600 transition-colors"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <Bed className="size-8 text-orange-600 mb-2" />
                <p className="text-gray-600 text-sm mb-1">Chambres</p>
                <p className="text-gray-900 font-semibold text-xl">{bedrooms}</p>
              </motion.div>

              <motion.div 
                className="bg-white rounded-xl p-4 shadow-md border-2 border-orange-100 hover:border-orange-600 transition-colors"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <Bath className="size-8 text-orange-600 mb-2" />
                <p className="text-gray-600 text-sm mb-1">Salles de bain</p>
                <p className="text-gray-900 font-semibold text-xl">{bathrooms}</p>
              </motion.div>

              <motion.div 
                className="bg-white rounded-xl p-4 shadow-md border-2 border-orange-100 hover:border-orange-600 transition-colors"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <Maximize2 className="size-8 text-orange-600 mb-2" />
                <p className="text-gray-600 text-sm mb-1">Surface</p>
                <p className="text-gray-900 font-semibold text-xl">{model.surface}</p>
              </motion.div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onBackClick();
                  setTimeout(() => {
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
                className="flex-1 bg-gradient-to-r from-orange-600 to-orange-500 text-white px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all text-center font-semibold"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Phone className="inline-block size-5 mr-2" />
                Nous contacter
              </motion.a>
              
              <motion.a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onBackClick();
                  setTimeout(() => {
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
                className="flex-1 bg-white text-orange-600 border-2 border-orange-600 px-8 py-4 rounded-xl shadow-lg hover:shadow-xl hover:bg-orange-50 transition-all text-center font-semibold"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Calendar className="inline-block size-5 mr-2" />
                Prendre RDV
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="flex gap-4 mb-8 border-b-2 border-gray-200">
            <button
              onClick={() => setActiveTab("features")}
              className={`px-6 py-3 font-semibold transition-all relative ${
                activeTab === "features"
                  ? "text-orange-600"
                  : "text-gray-600 hover:text-orange-600"
              }`}
            >
              Caractéristiques
              {activeTab === "features" && (
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-orange-600 rounded-t-full"
                  layoutId="activeTab"
                />
              )}
            </button>
            <button
              onClick={() => setActiveTab("payment")}
              className={`px-6 py-3 font-semibold transition-all relative ${
                activeTab === "payment"
                  ? "text-orange-600"
                  : "text-gray-600 hover:text-orange-600"
              }`}
            >
              Modes de paiement
              {activeTab === "payment" && (
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-orange-600 rounded-t-full"
                  layoutId="activeTab"
                />
              )}
            </button>
          </div>

          {/* Tab Content */}
          {activeTab === "features" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-2xl p-8 shadow-lg"
            >
              <h3 className="text-gray-900 mb-6">Équipements et finitions inclus</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {model.features.map((feature, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start gap-3 p-3 rounded-xl hover:bg-orange-50 transition-colors"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <div className="bg-orange-100 rounded-full p-1 mt-0.5">
                      <Check className="size-4 text-orange-600" />
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "payment" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="grid md:grid-cols-2 gap-6"
            >
              {/* Mode 1 */}
              <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-orange-100 hover:border-orange-600 transition-colors">
                <div className="bg-gradient-to-br from-orange-600 to-orange-500 text-white w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                  <span className="text-2xl font-bold">1</span>
                </div>
                <h4 className="text-gray-900 mb-3">Paiement Cash</h4>
                <p className="text-gray-600 mb-4">
                  Payez le montant total et bénéficiez d'une remise spéciale.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-gray-700">
                    <Check className="size-5 text-orange-600 mt-0.5 flex-shrink-0" />
                    <span>Réduction de 5% sur le montant total</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-700">
                    <Check className="size-5 text-orange-600 mt-0.5 flex-shrink-0" />
                    <span>Livraison prioritaire</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-700">
                    <Check className="size-5 text-orange-600 mt-0.5 flex-shrink-0" />
                    <span>Garantie étendue 2 ans</span>
                  </li>
                </ul>
              </div>

              {/* Mode 2 */}
              <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-blue-100 hover:border-blue-600 transition-colors">
                <div className="bg-gradient-to-br from-blue-600 to-blue-500 text-white w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                  <span className="text-2xl font-bold">2</span>
                </div>
                <h4 className="text-gray-900 mb-3">Paiement Échelonné</h4>
                <p className="text-gray-600 mb-4">
                  Payez en plusieurs tranches selon l'avancement des travaux.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-gray-700">
                    <Check className="size-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span>30% à la signature du contrat</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-700">
                    <Check className="size-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span>40% à mi-parcours des travaux</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-700">
                    <Check className="size-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span>30% à la livraison</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-16 bg-gradient-to-r from-orange-600 to-blue-600 rounded-2xl p-12 text-center relative overflow-hidden shadow-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
          <div className="relative z-10">
            <h3 className="text-white mb-4">Prêt à concrétiser votre projet ?</h3>
            <p className="text-white/90 mb-8 max-w-2xl mx-auto">
              Notre équipe d'experts est à votre disposition pour personnaliser ce modèle selon vos besoins et votre budget.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onBackClick();
                  setTimeout(() => {
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
                className="bg-white text-orange-600 px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all font-semibold inline-flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Phone className="size-5" />
                Appelez-nous maintenant
              </motion.a>
              <motion.a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onBackClick();
                  setTimeout(() => {
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
                className="bg-orange-600 text-white px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all font-semibold inline-flex items-center justify-center gap-2 border-2 border-white"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mail className="size-5" />
                Envoyez-nous un email
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
