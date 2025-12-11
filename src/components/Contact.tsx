import { useState } from "react";
import { MapPin, Phone, Mail, Send } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { toast } from "sonner@2.0.3";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message envoyé avec succès ! Nous vous contacterons bientôt.");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-blue-600 mb-4">Contactez-nous</h2>
          <h3 className="mb-4">
            Démarrons votre projet ensemble
          </h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Vous avez un projet de construction ? Contactez-nous pour une consultation gratuite.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div>
            <h4 className="mb-6">Envoyez-nous un message</h4>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Input
                  type="text"
                  name="name"
                  placeholder="Votre nom complet"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <Input
                  type="email"
                  name="email"
                  placeholder="Votre email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <Input
                  type="tel"
                  name="phone"
                  placeholder="Votre numéro de téléphone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <Textarea
                  name="message"
                  placeholder="Décrivez votre projet..."
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  required
                />
              </div>
              <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-orange-600 hover:from-blue-700 hover:to-orange-700">
                Envoyer le message
                <Send className="ml-2 size-4" />
              </Button>
            </form>
          </div>

          <div>
            <h4 className="mb-6">Nos coordonnées</h4>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="size-12 bg-gradient-to-br from-blue-100 to-orange-100 rounded-lg flex items-center justify-center">
                    <MapPin className="size-6 text-blue-600" />
                  </div>
                </div>
                <div>
                  <h5 className="mb-1">Adresse</h5>
                  <p className="text-gray-600">
                    Douala, Cameroun<br />
                    Yaoundé, Cameroun
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="size-12 bg-gradient-to-br from-blue-100 to-orange-100 rounded-lg flex items-center justify-center">
                    <Phone className="size-6 text-orange-600" />
                  </div>
                </div>
                <div>
                  <h5 className="mb-1">Téléphone</h5>
                  <p className="text-gray-600">
                    +237 6XX XX XX XX<br />
                    +237 6XX XX XX XX
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="size-12 bg-gradient-to-br from-blue-100 to-orange-100 rounded-lg flex items-center justify-center">
                    <Mail className="size-6 text-blue-600" />
                  </div>
                </div>
                <div>
                  <h5 className="mb-1">Email</h5>
                  <p className="text-gray-600">
                    contact@cnhouse.cm<br />
                    info@cnhouse.cm
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 bg-blue-50 rounded-xl p-6">
              <h5 className="mb-3">Heures d'ouverture</h5>
              <div className="space-y-2 text-gray-600">
                <div className="flex justify-between">
                  <span>Lundi - Vendredi</span>
                  <span>8h30 - 16h30</span>
                </div>
                <div className="flex justify-between">
                  <span>Samedi</span>
                  <span>Fermé</span>
                </div>
                <div className="flex justify-between">
                  <span>Dimanche</span>
                  <span>Fermé</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}