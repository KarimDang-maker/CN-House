import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { type Service } from "../data/servicesData";
import { ArrowLeft, Check, Phone, Mail, Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";

interface ServiceDetailsPageProps {
  service: Service;
  onBackClick: () => void;
}

export function ServiceDetailsPage({ service, onBackClick }: ServiceDetailsPageProps) {
  const [activeTab, setActiveTab] = useState<"description" | "benefits" | "process">("description");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const Icon = service.icon;

  // Auto-play carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % service.images.length);
    }, 4000); // Change image every 4 seconds

    return () => clearInterval(interval);
  }, [service.images.length]);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % service.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + service.images.length) % service.images.length);
  };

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
            <span>Retour aux services</span>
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
                  src={service.images[currentImageIndex]}
                  alt={`${service.title} - Image ${currentImageIndex + 1}`}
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
                {currentImageIndex + 1} / {service.images.length}
              </span>
            </div>

            {/* Dot Indicators */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
              {service.images.map((_, index) => (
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

            {/* Icon overlay */}
            <div className="absolute bottom-6 left-6 z-10">
              <motion.div 
                className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <div className="flex items-center gap-3">
                  <div className="size-12 bg-gradient-to-br from-blue-100 to-orange-100 rounded-lg flex items-center justify-center">
                    <Icon className="size-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Service</p>
                    <p className="text-gray-900 font-semibold">{service.title}</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h1 className="text-gray-900 mb-4">{service.title}</h1>
            <p className="text-gray-600 text-lg mb-6">{service.shortDescription}</p>
            <p className="text-gray-700 mb-8">{service.fullDescription}</p>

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
          <div className="flex gap-4 mb-8 border-b-2 border-gray-200 overflow-x-auto">
            <button
              onClick={() => setActiveTab("description")}
              className={`px-6 py-3 font-semibold transition-all relative whitespace-nowrap ${
                activeTab === "description"
                  ? "text-orange-600"
                  : "text-gray-600 hover:text-orange-600"
              }`}
            >
              Caractéristiques
              {activeTab === "description" && (
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-orange-600 rounded-t-full"
                  layoutId="activeTab"
                />
              )}
            </button>
            <button
              onClick={() => setActiveTab("benefits")}
              className={`px-6 py-3 font-semibold transition-all relative whitespace-nowrap ${
                activeTab === "benefits"
                  ? "text-orange-600"
                  : "text-gray-600 hover:text-orange-600"
              }`}
            >
              Avantages
              {activeTab === "benefits" && (
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-orange-600 rounded-t-full"
                  layoutId="activeTab"
                />
              )}
            </button>
            <button
              onClick={() => setActiveTab("process")}
              className={`px-6 py-3 font-semibold transition-all relative whitespace-nowrap ${
                activeTab === "process"
                  ? "text-orange-600"
                  : "text-gray-600 hover:text-orange-600"
              }`}
            >
              Notre processus
              {activeTab === "process" && (
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-orange-600 rounded-t-full"
                  layoutId="activeTab"
                />
              )}
            </button>
          </div>

          {/* Tab Content - Caractéristiques */}
          {activeTab === "description" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-2xl p-8 shadow-lg"
            >
              <h3 className="text-gray-900 mb-6">Ce qui est inclus dans ce service</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {service.features.map((feature, index) => (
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

          {/* Tab Content - Avantages */}
          {activeTab === "benefits" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-2xl p-8 shadow-lg"
            >
              <h3 className="text-gray-900 mb-6">Pourquoi choisir ce service ?</h3>
              <div className="space-y-4">
                {service.benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-r from-orange-50 to-blue-50 hover:from-orange-100 hover:to-blue-100 transition-colors"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <div className="bg-gradient-to-br from-orange-600 to-blue-600 text-white rounded-full size-8 flex items-center justify-center flex-shrink-0">
                      <Check className="size-5" />
                    </div>
                    <p className="text-gray-700 text-lg">{benefit}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Tab Content - Processus */}
          {activeTab === "process" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-2xl p-8 shadow-lg"
            >
              <h3 className="text-gray-900 mb-6">Comment ça fonctionne ?</h3>
              <div className="space-y-6">
                {service.process.map((step, index) => (
                  <motion.div
                    key={index}
                    className="flex gap-6 relative"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    {/* Connector line */}
                    {index < service.process.length - 1 && (
                      <div className="absolute left-6 top-16 w-0.5 h-full bg-gradient-to-b from-orange-600 to-blue-600" />
                    )}
                    
                    {/* Step number */}
                    <div className="relative">
                      <div className="bg-gradient-to-br from-orange-600 to-blue-600 text-white rounded-full size-12 flex items-center justify-center flex-shrink-0 shadow-lg z-10">
                        <span className="text-xl font-bold">{step.step}</span>
                      </div>
                    </div>
                    
                    {/* Step content */}
                    <div className="flex-1 pb-8">
                      <h4 className="text-gray-900 mb-2">{step.title}</h4>
                      <p className="text-gray-600">{step.description}</p>
                    </div>
                  </motion.div>
                ))}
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
            <h3 className="text-white mb-4">Intéressé par ce service ?</h3>
            <p className="text-white/90 mb-8 max-w-2xl mx-auto">
              Notre équipe d'experts est à votre disposition pour discuter de votre projet et vous proposer une solution sur-mesure adaptée à vos besoins.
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
