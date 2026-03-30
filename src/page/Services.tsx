import Navbar from "@/composants/Navbar";
import Footer from "@/composants/Footer";
import { Clock, MapPin, BookOpen, Music, Users, Heart } from "lucide-react";

const servicesList = [
  {
    icon: BookOpen,
    title: "Culte du Dimanche",
    time: "8h30",
    description: "Notre culte principal avec louange, prière et enseignement de la Parole.",
  },
  {
    icon: Music,
    title: "Armée du Soir",
    time: "Mercredi 18h30",
    description: "Un moment de prière intense et de combat spirituel.",
  },
  {
    icon: Users,
    title: "Évangélisation",
    time: "Samedi 14h30 / Mercredi 15h",
    description: "Partage de la bonne nouvelle dans notre communauté.",
  },
];

const ministries = [
  {
    icon: Heart,
    title: "Accompagnement Pastoral",
    description: "Nos pasteurs sont disponibles pour vous écouter et vous guider dans vos défis personnels.",
  },
  {
    icon: BookOpen,
    title: "Étude Biblique",
    description: "Approfondissez votre connaissance des Écritures à travers nos sessions d'étude.",
  },
  {
    icon: Music,
    title: "Ministère de Louange",
    description: "Rejoignez notre chorale et participez à la louange de notre Seigneur.",
  },
];

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 gradient-dark">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading text-4xl md:text-5xl text-primary-foreground mb-4">
            Nos Services
          </h1>
          <div className="w-20 h-1 gradient-flame mx-auto rounded-full mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Découvrez les différentes activités et services proposés par notre église.
          </p>
        </div>
      </section>
      
      {/* Schedule Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-secondary mb-4">
              Horaires des Cultes
            </h2>
            <div className="w-20 h-1 gradient-flame mx-auto rounded-full" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {servicesList.map((service, index) => (
              <div 
                key={index}
                className="group p-8 rounded-xl border border-border bg-card hover:shadow-elegant hover:border-primary/30 transition-all duration-300 text-center"
              >
                <div className="w-16 h-16 rounded-full gradient-flame flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <service.icon className="text-primary-foreground" size={32} />
                </div>
                <h3 className="font-heading text-xl text-card-foreground mb-2">
                  {service.title}
                </h3>
                <div className="flex items-center justify-center gap-2 text-primary font-semibold mb-4">
                  <Clock size={16} />
                  <span>{service.time}</span>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Ministries Section */}
      <section className="py-20 bg-church-cream">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-secondary mb-4">
              Nos Ministères
            </h2>
            <div className="w-20 h-1 gradient-flame mx-auto rounded-full" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {ministries.map((ministry, index) => (
              <div 
                key={index}
                className="p-6 rounded-xl bg-card shadow-elegant"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <ministry.icon className="text-primary" size={24} />
                </div>
                <h3 className="font-heading text-lg text-card-foreground mb-2">
                  {ministry.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {ministry.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Services;
