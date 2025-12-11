import { FileText, PenTool, Package, Hammer, CheckCircle, Key, ArrowLeft, Clock, CheckSquare } from "lucide-react";
import { processSteps } from "../data/processData";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { motion, AnimatePresence } from "motion/react";

export function Process() {
  const [selectedStep, setSelectedStep] = useState<typeof processSteps[0] | null>(null);

  const steps = [
    {
      icon: FileText,
      title: "Étude du Projet",
      description: "Analyse de vos besoins, budget et terrain pour définir votre projet idéal"
    },
    {
      icon: PenTool,
      title: "Conception",
      description: "Création des plans architecturaux personnalisés selon vos préférences"
    },
    {
      icon: Package,
      title: "Choix des Matériaux",
      description: "Sélection des matériaux avec notre accompagnement ou achat direct"
    },
    {
      icon: Hammer,
      title: "Construction",
      description: "Réalisation des travaux par nos équipes professionnelles qualifiées"
    },
    {
      icon: CheckCircle,
      title: "Suivi & Contrôle",
      description: "Supervision continue et rapports réguliers sur l'avancement"
    },
    {
      icon: Key,
      title: "Livraison Clé en Main",
      description: "Remise de votre maison finalisée, prête à être habitée"
    }
  ];

  return (
    <section id="processus" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-blue-600 mb-4">Notre Processus</h2>
          <h3 className="mb-4">
            6 étapes pour concrétiser votre projet
          </h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Un accompagnement structuré et transparent du premier contact à la remise des clés.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Timeline line for desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-blue-200 -translate-y-1/2" />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const detailedStep = processSteps[index];
              return (
                <div key={index} className="relative">
                  <div 
                    className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all relative z-10 cursor-pointer group hover:scale-105"
                    onClick={() => setSelectedStep(detailedStep)}
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div className="size-14 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-orange-600 transition-colors">
                        <Icon className="size-7 text-white" />
                      </div>
                      <div className="size-8 bg-orange-600 rounded-full flex items-center justify-center">
                        <span className="text-white">{index + 1}</span>
                      </div>
                    </div>
                    <h4 className="mb-3 group-hover:text-orange-600 transition-colors">{step.title}</h4>
                    <p className="text-gray-600 mb-3">{step.description}</p>
                    <p className="text-orange-600 text-sm font-semibold group-hover:translate-x-2 transition-transform">
                      En savoir plus →
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 max-w-3xl mx-auto">
            Chaque étape est soigneusement planifiée et vous êtes informé en temps réel. Notre équipe reste à votre écoute pour garantir votre satisfaction.
          </p>
        </div>
      </div>

      {/* Modal Dialog */}
      <Dialog open={!!selectedStep} onOpenChange={(open) => !open && setSelectedStep(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <AnimatePresence mode="wait">
            {selectedStep && (
              <motion.div
                key={selectedStep.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <DialogHeader className="pb-6 border-b">
                  <div className="flex items-start gap-4">
                    <div className="bg-gradient-to-br from-orange-600 to-blue-600 text-white p-4 rounded-xl">
                      <selectedStep.icon className="size-8" />
                    </div>
                    <div className="flex-1">
                      <DialogTitle className="text-2xl mb-2">{selectedStep.title}</DialogTitle>
                      <DialogDescription className="sr-only">
                        Détails de l'étape {selectedStep.title} - {selectedStep.duration}
                      </DialogDescription>
                      <p className="text-gray-600">{selectedStep.detailedDescription}</p>
                      <div className="flex items-center gap-2 mt-3 text-orange-600">
                        <Clock className="size-4" />
                        <span className="text-sm font-semibold">Durée : {selectedStep.duration}</span>
                      </div>
                    </div>
                  </div>
                </DialogHeader>

                <div className="py-6 space-y-6">
                  {/* Sub-steps */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <CheckSquare className="size-5 text-orange-600" />
                      Les étapes détaillées
                    </h4>
                    <div className="space-y-3">
                      {selectedStep.subSteps.map((subStep, index) => (
                        <motion.div
                          key={index}
                          className="flex gap-4 p-4 bg-gradient-to-r from-orange-50 to-blue-50 rounded-xl hover:from-orange-100 hover:to-blue-100 transition-colors"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                        >
                          <div className="bg-gradient-to-br from-orange-600 to-blue-600 text-white rounded-full size-8 flex items-center justify-center flex-shrink-0 mt-1">
                            <span className="font-semibold">{index + 1}</span>
                          </div>
                          <div className="flex-1">
                            <h5 className="font-semibold text-gray-900 mb-1">{subStep.title}</h5>
                            <p className="text-gray-600 text-sm">{subStep.description}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Deliverables */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <CheckCircle className="size-5 text-blue-600" />
                      Ce que vous recevez
                    </h4>
                    <div className="grid md:grid-cols-2 gap-3">
                      {selectedStep.deliverables.map((deliverable, index) => (
                        <motion.div
                          key={index}
                          className="flex items-start gap-3 p-3 bg-white rounded-lg border-2 border-gray-100 hover:border-orange-600 transition-colors"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: 0.5 + index * 0.05 }}
                        >
                          <div className="bg-blue-100 rounded-full p-1 mt-0.5">
                            <CheckCircle className="size-4 text-blue-600" />
                          </div>
                          <span className="text-gray-700 text-sm">{deliverable}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Back button */}
                  <div className="pt-4 border-t flex justify-center">
                    <button
                      onClick={() => setSelectedStep(null)}
                      className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-600 to-blue-600 text-white rounded-xl hover:shadow-lg transition-all font-semibold"
                    >
                      <ArrowLeft className="size-5" />
                      Retour au processus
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