import { useState } from "react";
import { Home, Menu, X } from "lucide-react";
import { Button } from "./ui/button";

interface HeaderProps {
  onNavigateHome?: () => void;
}

export function Header({ onNavigateHome }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    // If we have a navigate home function and we're not on home page
    if (onNavigateHome) {
      onNavigateHome();
      // Wait for navigation to complete before scrolling
      setTimeout(() => {
        const element = document.getElementById(id);
        element?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const element = document.getElementById(id);
      element?.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-orange-200 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => onNavigateHome?.()}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="bg-gradient-to-br from-orange-600 to-blue-600 p-2 rounded-xl">
              <Home className="size-6 text-white" />
            </div>
            <span className="bg-gradient-to-r from-orange-600 to-blue-600 bg-clip-text text-transparent font-bold">
              CN House
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <button onClick={() => scrollToSection("accueil")} className="text-gray-700 hover:text-orange-600 transition-colors">
              Accueil
            </button>
            <button onClick={() => scrollToSection("a-propos")} className="text-gray-700 hover:text-orange-600 transition-colors">
              À propos
            </button>
            <button onClick={() => scrollToSection("services")} className="text-gray-700 hover:text-orange-600 transition-colors">
              Services
            </button>
            <button onClick={() => scrollToSection("processus")} className="text-gray-700 hover:text-orange-600 transition-colors">
              Processus
            </button>
            <button onClick={() => scrollToSection("realisations")} className="text-gray-700 hover:text-orange-600 transition-colors">
              Modèles 3D
            </button>
            <Button onClick={() => scrollToSection("contact")} className="bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 shadow-md">
              Contact
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-orange-600"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden pt-4 pb-2 flex flex-col gap-4">
            <button onClick={() => scrollToSection("accueil")} className="text-gray-700 hover:text-orange-600 transition-colors text-left">
              Accueil
            </button>
            <button onClick={() => scrollToSection("a-propos")} className="text-gray-700 hover:text-orange-600 transition-colors text-left">
              À propos
            </button>
            <button onClick={() => scrollToSection("services")} className="text-gray-700 hover:text-orange-600 transition-colors text-left">
              Services
            </button>
            <button onClick={() => scrollToSection("processus")} className="text-gray-700 hover:text-orange-600 transition-colors text-left">
              Processus
            </button>
            <button onClick={() => scrollToSection("realisations")} className="text-gray-700 hover:text-orange-600 transition-colors text-left">
              Modèles 3D
            </button>
            <Button onClick={() => scrollToSection("contact")} className="bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 w-full">
              Contact
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}