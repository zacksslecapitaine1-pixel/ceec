import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import logo from "@/assets/logo.jpeg";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight - 80,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/90 via-secondary/80 to-secondary/95" />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center pt-20">
        {/* Logo */}
        <div className="mb-8 animate-float">
          <img 
            src={logo} 
            alt="CEEC Jérusalem's Blessing" 
            className="mx-auto h-32 w-32 md:h-40 md:w-40 rounded-full object-cover shadow-flame animate-flame"
          />
        </div>
        
        {/* Title */}
        <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl text-black mb-4 animate-fade-up">
          Jérusalem's Blessing
        </h1>
        
        <p className="text-xl md:text-2xl text-red-800 font-heading tracking-widest mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
  C.E.E.C
        </p>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-up" style={{ animationDelay: "0.2s" }}>
          Une communauté de foi, d'amour et d'espérance où chaque âme trouve sa place dans la grâce divine.
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-up" style={{ animationDelay: "0.3s" }}>
          <Link to="/rendez-vous">
            <Button variant="hero" size="hero">
              Prendre Rendez-vous
            </Button>
          </Link>
          <Link to="/services">
            <Button variant="heroOutline" size="hero">
              Nos Services
            </Button>
          </Link>
        </div>
        
        {/* Service Hours */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: "0.4s" }}>
          <div className="bg-secondary/60 backdrop-blur-sm rounded-lg p-4 border border-primary/20">
            <p className="text-black font-heading text-sm mb-1">Culte du Dimanche</p>
            <p className="text-red-800 text-lg font-semibold">8h30</p>
          </div>
          <div className="bg-secondary/60 backdrop-blur-sm rounded-lg p-4 border border-primary/20">
            <p className="text-black font-heading text-sm mb-1">Armée du Soir</p>
            <p className="text-red-800 text-lg font-semibold">Mercredi 18h30</p>
          </div>
          <div className="bg-secondary/60 backdrop-blur-sm rounded-lg p-4 border border-primary/20">
            <p className="text-black font-heading text-sm mb-1">Évangélisation</p>
            <p className="text-red-800 text-lg font-semibold">Sam 14h30 / Mer 15h</p>

          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <button 
        onClick={scrollToContent}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-primary-foreground/60 hover:text-primary transition-colors animate-bounce"
      >
        <ChevronDown size={32} />
      </button>
    </section>
  );
};

export default Hero;
