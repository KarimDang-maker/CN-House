import { Star, MapPin, Calendar, CheckCircle, ArrowLeft } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { testimonials } from "../data/testimonialsData";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export function Testimonials() {
  const [selectedTestimonial, setSelectedTestimonial] = useState<typeof testimonials[0] | null>(null);

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-blue-600 mb-4">Témoignages</h2>
          <h3 className="mb-4">
            Ce que disent nos clients
          </h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            La satisfaction de nos clients est notre plus belle récompense.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="border-2 hover:border-orange-600 transition-all cursor-pointer group hover:shadow-xl"
              onClick={() => setSelectedTestimonial(testimonial)}
            >
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="size-5 fill-orange-600 text-orange-600" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic line-clamp-3">"{testimonial.text}"</p>
                <div className="flex items-center gap-3 mb-4">
                  <Avatar>
                    <AvatarFallback className="bg-blue-600 text-white">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div>{testimonial.name}</div>
                    <div className="text-gray-500 text-sm">{testimonial.location}</div>
                  </div>
                </div>
                <p className="text-orange-600 text-sm font-semibold group-hover:translate-x-2 transition-transform">
                  Lire le témoignage complet →
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Modal Dialog */}
      <Dialog open={!!selectedTestimonial} onOpenChange={(open) => !open && setSelectedTestimonial(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <AnimatePresence mode="wait">
            {selectedTestimonial && (
              <motion.div
                key={selectedTestimonial.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <DialogHeader className="pb-6 border-b">
                  <div className="flex items-start gap-6">
                    {/* Photo du client */}
                    <div className="relative">
                      <div className="w-24 h-24 rounded-full overflow-hidden ring-4 ring-orange-600/20">
                        <ImageWithFallback
                          src={selectedTestimonial.image}
                          alt={selectedTestimonial.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="absolute -bottom-2 -right-2 bg-orange-600 rounded-full p-2">
                        <Star className="size-4 fill-white text-white" />
                      </div>
                    </div>

                    <div className="flex-1">
                      <DialogTitle className="text-2xl mb-2">{selectedTestimonial.name}</DialogTitle>
                      <DialogDescription className="sr-only">
                        Témoignage complet de {selectedTestimonial.name} sur son projet {selectedTestimonial.project}
                      </DialogDescription>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
                        <div className="flex items-center gap-1">
                          <MapPin className="size-4 text-orange-600" />
                          <span>{selectedTestimonial.location}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="size-4 text-blue-600" />
                          <span>{selectedTestimonial.completionDate}</span>
                        </div>
                      </div>
                      <div className="inline-block bg-gradient-to-r from-orange-100 to-blue-100 px-4 py-2 rounded-full">
                        <span className="font-semibold text-gray-900 text-sm">{selectedTestimonial.project}</span>
                      </div>
                      <div className="flex gap-1 mt-3">
                        {Array.from({ length: selectedTestimonial.rating }).map((_, i) => (
                          <Star key={i} className="size-5 fill-orange-600 text-orange-600" />
                        ))}
                      </div>
                    </div>
                  </div>
                </DialogHeader>

                <div className="py-6 space-y-6">
                  {/* Témoignage complet */}
                  <div>
                    <div className="prose max-w-none">
                      {selectedTestimonial.fullTestimonial.split('\n\n').map((paragraph, index) => (
                        <motion.p
                          key={index}
                          className="text-gray-700 mb-4 leading-relaxed"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                        >
                          {paragraph}
                        </motion.p>
                      ))}
                    </div>
                  </div>

                  {/* Points forts */}
                  <div className="bg-gradient-to-br from-orange-50 to-blue-50 rounded-xl p-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <CheckCircle className="size-5 text-orange-600" />
                      Les points forts de cette expérience
                    </h4>
                    <div className="grid md:grid-cols-2 gap-3">
                      {selectedTestimonial.highlights.map((highlight, index) => (
                        <motion.div
                          key={index}
                          className="flex items-start gap-3 p-3 bg-white rounded-lg"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
                        >
                          <div className="bg-orange-100 rounded-full p-1 mt-0.5">
                            <CheckCircle className="size-4 text-orange-600" />
                          </div>
                          <span className="text-gray-700 text-sm">{highlight}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Back button */}
                  <div className="pt-4 border-t flex justify-center">
                    <button
                      onClick={() => setSelectedTestimonial(null)}
                      className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-600 to-blue-600 text-white rounded-xl hover:shadow-lg transition-all font-semibold"
                    >
                      <ArrowLeft className="size-5" />
                      Retour aux témoignages
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </DialogContent>
      </Dialog>
    </section>
  );
}