import Navbar from "@/composants/Navbar";
import Hero from "@/composants/Hero";
import Gallery from "@/composants/Gallery";
import SocialMedia from "@/composants/SocialMedia";
import Footer from "@/composants/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Calendar, Moon, Car, Phone, Heart } from "lucide-react";

const services = [
  {
    icon: Calendar,
    title: "Prise de Rendez-vous",
    description: "Planifiez une rencontre avec nos pasteurs pour un accompagnement spirituel personnalisé.",
    link: "/rendez-vous",
  },
  {
    icon: Moon,
    title: "Demande de Veille",
    description: "Réservez un moment de prière nocturne dans notre espace de recueillement.",
    link: "/veille",
  },
  {
    icon: Car,
    title: "Service de Taxi",
    description: "Profitez de notre service de transport pour vos déplacements liés à l'église.",
    link: "/taxi",
  },
  {
    icon: Heart,
    title: "Lilia Fondation",
    description: "Offrez des cadeaux aux orphelins et apportez de la joie dans leur vie.",
    link: "/lilia-fondation",
  },
  {
    icon: Phone,
    title: "Contact",
    description: "Contactez-nous pour toute question ou besoin d'information.",
    link: "/contact",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      
      {/* Services Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-red-800 mb-4">
              Nos Services
            </h2>
            <div className="w-20 h-1 gradient-flame mx-auto rounded-full" />
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              Découvrez les différentes façons dont nous pouvons vous accompagner dans votre parcours spirituel.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Link 
                key={index} 
                to={service.link}
                className="group"
              >
                <div className="h-full p-6 rounded-xl border border-border bg-card hover:shadow-elegant hover:border-primary/30 transition-all duration-300 hover:-translate-y-1">
                  <div className="w-14 h-14 rounded-lg gradient-flame flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <service.icon className="text-primary-foreground" size={28} />
                  </div>
                  <h3 className="font-heading text-xl text-card-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      <Gallery />
      <SocialMedia />
      <Footer />
    </div>
  );
};

export default Index;
