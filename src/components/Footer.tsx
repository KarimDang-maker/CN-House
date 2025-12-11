import { Home, Facebook, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-gray-900 text-white py-12 border-t-4 border-orange-600">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Home className="size-8 text-blue-600" />
              <span className="text-blue-600">CN House</span>
            </div>
            <p className="text-gray-400">
              Construire des maisons modernes et durables pour les familles camerounaises.
            </p>
          </div>

          <div>
            <h4 className="text-white mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => scrollToSection("accueil")} className="text-gray-400 hover:text-blue-600 transition-colors">
                  Accueil
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("a-propos")} className="text-gray-400 hover:text-blue-600 transition-colors">
                  À propos
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("services")} className="text-gray-400 hover:text-blue-600 transition-colors">
                  Services
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("realisations")} className="text-gray-400 hover:text-blue-600 transition-colors">
                  Modèles 3D
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Construction clé en main</li>
              <li>Conception architecturale</li>
              <li>Suivi de chantier</li>
              <li>Conseil en matériaux</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white mb-4">Suivez-nous</h4>
            <div className="flex gap-4">
              <a href="#" className="size-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Facebook className="size-5" />
              </a>
              <a href="#" className="size-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Instagram className="size-5" />
              </a>
              <a href="#" className="size-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Linkedin className="size-5" />
              </a>
            </div>
            <div className="mt-6">
              <p className="text-gray-400 text-sm">
                contact@cnhouse.cm<br />
                +237 6XX XX XX XX
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2025 CN House. Tous droits réservés. Construisons ensemble votre avenir.</p>
        </div>
      </div>
    </footer>
  );
}