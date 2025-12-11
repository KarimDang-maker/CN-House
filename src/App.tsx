import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { Process } from "./components/Process";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { Gallery } from "./components/Gallery";
import { Testimonials } from "./components/Testimonials";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { useState } from "react";
import { CategoryPage } from "./pages/CategoryPage";
import { ModelDetailsPage } from "./pages/ModelDetailsPage";
import { ServiceDetailsPage } from "./pages/ServiceDetailsPage";
import type { Model } from "./data/modelsData";
import { servicesData, type Service } from "./data/servicesData";

type View = 
  | { type: "home" } 
  | { type: "category"; categoryId: string } 
  | { type: "model"; model: Model }
  | { type: "service"; service: Service };

export default function App() {
  const [currentView, setCurrentView] = useState<View>({ type: "home" });

  const navigateToCategory = (categoryId: string) => {
    setCurrentView({ type: "category", categoryId });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigateToModel = (model: Model) => {
    setCurrentView({ type: "model", model });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigateToService = (serviceId: string) => {
    const service = servicesData.find(s => s.id === serviceId);
    if (service) {
      setCurrentView({ type: "service", service });
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const navigateToHome = () => {
    setCurrentView({ type: "home" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigateToHomeWithScroll = (sectionId: string) => {
    setCurrentView({ type: "home" });
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header onNavigateHome={navigateToHome} />
      
      {currentView.type === "home" && (
        <>
          <Hero />
          <About />
          <Services onServiceClick={navigateToService} />
          <Process />
          <WhyChooseUs />
          <Gallery onCategoryClick={navigateToCategory} />
          <Testimonials />
          <Contact />
        </>
      )}

      {currentView.type === "category" && (
        <CategoryPage 
          categoryId={currentView.categoryId}
          onModelClick={navigateToModel}
          onBackClick={() => navigateToHomeWithScroll("realisations")}
        />
      )}

      {currentView.type === "model" && (
        <ModelDetailsPage 
          model={currentView.model}
          onBackClick={() => {
            setCurrentView({ type: "category", categoryId: currentView.model.category });
            setTimeout(() => {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }, 0);
          }}
        />
      )}

      {currentView.type === "service" && (
        <ServiceDetailsPage 
          service={currentView.service}
          onBackClick={() => navigateToHomeWithScroll("services")}
        />
      )}

      <Footer />
    </div>
  );
}