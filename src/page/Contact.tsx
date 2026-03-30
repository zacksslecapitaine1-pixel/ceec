import Navbar from "@/composants/Navbar";
import Footer from "@/composants/Footer";
import { Phone, Clock, Mail } from "lucide-react";

const contacts = [
  {
    title: "Secrétariat",
    numbers: ["90 47 32 12", "97 84 90 90"],
    description: "Pour toute information générale, prise de rendez-vous ou demande de veille.",
  },
  {
    title: "Service Taxi",
    numbers: ["93 56 73 06", "90 28 05 85"],
    description: "Pour réserver un taxi pour vos déplacements liés à l'église.",
  },
];

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 gradient-dark">
        <div className="container mx-auto px-4 text-center">
          <div className="w-16 h-16 rounded-full gradient-flame flex items-center justify-center mx-auto mb-6">
            <Phone className="text-primary-foreground" size={32} />
          </div>
          <h1 className="font-heading text-4xl md:text-5xl text-primary-foreground mb-4">
            Contactez-nous
          </h1>
          <div className="w-20 h-1 gradient-flame mx-auto rounded-full mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Nous sommes à votre écoute. N'hésitez pas à nous contacter pour toute question.
          </p>
        </div>
      </section>
      
      {/* Contact Cards */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {contacts.map((contact, index) => (
              <div 
                key={index}
                className="p-8 rounded-xl border border-border bg-card shadow-elegant hover:shadow-flame transition-shadow duration-300"
              >
                <h3 className="font-heading text-2xl text-card-foreground mb-4">
                  {contact.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-6">
                  {contact.description}
                </p>
                <div className="space-y-3">
                  {contact.numbers.map((number, idx) => (
                    <a 
                      key={idx}
                      href={`tel:${number.replace(/\s/g, "")}`}
                      className="flex items-center gap-3 p-3 rounded-lg bg-muted hover:bg-primary/10 transition-colors group"
                    >
                      <div className="w-10 h-10 rounded-full gradient-flame flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Phone className="text-primary-foreground" size={18} />
                      </div>
                      <span className="text-lg font-semibold text-card-foreground group-hover:text-primary transition-colors">
                        {number}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          {/* Service Hours */}
          <div className="mt-16 max-w-2xl mx-auto">
            <div className="p-8 rounded-xl bg-church-cream border border-primary/10">
              <div className="flex items-center gap-3 mb-6">
                <Clock className="text-primary" size={24} />
                <h3 className="font-heading text-xl text-secondary">
                  Horaires des Cultes
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-card">
                  <p className="text-primary font-heading text-sm mb-1">Culte du Dimanche</p>
                  <p className="text-foreground font-semibold">8h30</p>
                </div>
                <div className="p-4 rounded-lg bg-card">
                  <p className="text-primary font-heading text-sm mb-1">Armée du Soir</p>
                  <p className="text-foreground font-semibold">Mercredi 18h30</p>
                </div>
                <div className="p-4 rounded-lg bg-card">
                  <p className="text-primary font-heading text-sm mb-1">Évangélisation</p>
                  <p className="text-foreground font-semibold">Samedi 14h30</p>
                </div>
                <div className="p-4 rounded-lg bg-card">
                  <p className="text-primary font-heading text-sm mb-1">Évangélisation</p>
                  <p className="text-foreground font-semibold">Mercredi 15h</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Contact;
