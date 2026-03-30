import { useState } from "react";
import Navbar from "@/composants/Navbar";
import Footer from "@/composants/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/composants/ui/input";
import { Textarea } from "@/composants/ui/textarea";
import { Label } from "@/composants/ui/label";
import { RadioGroup, RadioGroupItem } from "@/composants/ui/radio-group";
import { Calendar, Send } from "lucide-react";
import { toast } from "sonner";

const RendezVous = () => {
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    raison: "",
    moment: "apres-culte",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.nom.trim() || !formData.prenom.trim() || !formData.raison.trim()) {
      toast.error("Veuillez remplir tous les champs");
      return;
    }
    
    setIsSubmitting(true);
    
    const momentText = formData.moment === "apres-culte" 
      ? "Après culte" 
      : "Jour ouvrable";
    
    const message = `*Demande de Rendez-vous - CEEC Jérusalem's Blessing*%0A%0A*Nom:* ${encodeURIComponent(formData.nom)}%0A*Prénom:* ${encodeURIComponent(formData.prenom)}%0A*Raison:* ${encodeURIComponent(formData.raison)}%0A*Moment souhaité:* ${momentText}`;
    
    const phoneNumber = "22870473212";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    
    window.open(whatsappUrl, "_blank");
    
    toast.success("Redirection vers WhatsApp...");
    setIsSubmitting(false);
    
    setFormData({
      nom: "",
      prenom: "",
      raison: "",
      moment: "apres-culte",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 gradient-dark">
        <div className="container mx-auto px-4 text-center">
          <div className="w-16 h-16 rounded-full gradient-flame flex items-center justify-center mx-auto mb-6">
            <Calendar className="text-primary-foreground" size={32} />
          </div>
          <h1 className="font-heading text-4xl md:text-5xl text-primary-foreground mb-4">
            Prise de Rendez-vous
          </h1>
          <div className="w-20 h-1 gradient-flame mx-auto rounded-full mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Planifiez une rencontre avec nos pasteurs pour un accompagnement spirituel personnalisé.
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
              
              <div className="space-y-2">
                <Label htmlFor="raison">Raison de la visite *</Label>
                <Textarea
                  id="raison"
                  value={formData.raison}
                  onChange={(e) => setFormData({ ...formData, raison: e.target.value })}
                  placeholder="Décrivez brièvement la raison de votre visite..."
                  rows={4}
                  maxLength={500}
                />
              </div>
              
              <div className="space-y-3">
                <Label>Moment souhaité *</Label>
                <RadioGroup
                  value={formData.moment}
                  onValueChange={(value) => setFormData({ ...formData, moment: value })}
                  className="flex flex-col gap-3"
                >
                  <div className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:border-primary/30 transition-colors">
                    <RadioGroupItem value="apres-culte" id="apres-culte" />
                    <Label htmlFor="apres-culte" className="cursor-pointer">Après culte (Dimanche)</Label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:border-primary/30 transition-colors">
                    <RadioGroupItem value="jour-ouvrable" id="jour-ouvrable" />
                    <Label htmlFor="jour-ouvrable" className="cursor-pointer">Jour ouvrable</Label>
                  </div>
                </RadioGroup>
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
                Votre demande sera envoyée au: 70 47 32 12 ou 97 84 90 90
              </p>
            </form>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default RendezVous;
