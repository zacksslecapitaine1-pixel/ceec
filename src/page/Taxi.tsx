import { useState } from "react";
import Navbar from "@/composants/Navbar";
import Footer from "@/composants/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/composants/ui/input";
import { Label } from "@/composants/ui/label";
import { Car, Send, MapPin } from "lucide-react";
import { toast } from "sonner";

const Taxi = () => {
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    nbPersonnes: "",
    nbTaxis: "",
    lieuDepart: "",
    lieuArrivee: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.nom.trim() || !formData.prenom.trim() || !formData.nbPersonnes || !formData.nbTaxis || !formData.lieuDepart.trim() || !formData.lieuArrivee.trim()) {
      toast.error("Veuillez remplir tous les champs");
      return;
    }
    
    setIsSubmitting(true);
    
    const message = `*Demande de Taxi - CEEC Jérusalem's Blessing*%0A%0A*Nom:* ${encodeURIComponent(formData.nom)}%0A*Prénom:* ${encodeURIComponent(formData.prenom)}%0A*Nombre de personnes:* ${formData.nbPersonnes}%0A*Nombre de taxis:* ${formData.nbTaxis}%0A*Lieu de départ:* ${encodeURIComponent(formData.lieuDepart)}%0A*Lieu d'arrivée:* ${encodeURIComponent(formData.lieuArrivee)}`;
    
    const phoneNumber = "22893567306";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    
    window.open(whatsappUrl, "_blank");
    
    toast.success("Redirection vers WhatsApp...");
    setIsSubmitting(false);
    
    setFormData({
      nom: "",
      prenom: "",
      nbPersonnes: "",
      nbTaxis: "",
      lieuDepart: "",
      lieuArrivee: "",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 gradient-dark">
        <div className="container mx-auto px-4 text-center">
          <div className="w-16 h-16 rounded-full gradient-flame flex items-center justify-center mx-auto mb-6">
            <Car className="text-primary-foreground" size={32} />
          </div>
          <h1 className="font-heading text-4xl md:text-5xl text-primary-foreground mb-4">
            Demande de Taxi
          </h1>
          <div className="w-20 h-1 gradient-flame mx-auto rounded-full mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Profitez de notre service de transport pour vos déplacements liés à l'église.
          </p>
        </div>
      </section>
      
      {/* Form Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-6 p-8 rounded-xl border border-border bg-card shadow-elegant">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nom">Nom *</Label>
                  <Input
                    id="nom"
                    value={formData.nom}
                    onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                    placeholder="Votre nom"
                    maxLength={50}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="prenom">Prénom *</Label>
                  <Input
                    id="prenom"
                    value={formData.prenom}
                    onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                    placeholder="Votre prénom"
                    maxLength={50}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nbPersonnes">Nombre de personnes *</Label>
                  <Input
                    id="nbPersonnes"
                    type="number"
                    min="1"
                    max="50"
                    value={formData.nbPersonnes}
                    onChange={(e) => setFormData({ ...formData, nbPersonnes: e.target.value })}
                    placeholder="Ex: 3"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="nbTaxis">Nombre de taxis *</Label>
                  <Input
                    id="nbTaxis"
                    type="number"
                    min="1"
                    max="20"
                    value={formData.nbTaxis}
                    onChange={(e) => setFormData({ ...formData, nbTaxis: e.target.value })}
                    placeholder="Ex: 1"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="lieuDepart">
                  <MapPin size={14} className="inline mr-1" />
                  Lieu de départ *
                </Label>
                <Input
                  id="lieuDepart"
                  value={formData.lieuDepart}
                  onChange={(e) => setFormData({ ...formData, lieuDepart: e.target.value })}
                  placeholder="Adresse de départ"
                  maxLength={200}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="lieuArrivee">
                  <MapPin size={14} className="inline mr-1" />
                  Lieu d'arrivée *
                </Label>
                <Input
                  id="lieuArrivee"
                  value={formData.lieuArrivee}
                  onChange={(e) => setFormData({ ...formData, lieuArrivee: e.target.value })}
                  placeholder="Adresse d'arrivée"
                  maxLength={200}
                />
              </div>
              
              <Button 
                type="submit" 
                variant="church" 
                size="lg" 
                className="w-full"
                disabled={isSubmitting}
              >
                <Send size={18} />
                Envoyer via WhatsApp
              </Button>
              
              <p className="text-xs text-muted-foreground text-center">
                Votre demande sera envoyée au: 93 56 73 06 ou 90 28 05 85
              </p>
            </form>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Taxi;
