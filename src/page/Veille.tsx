import { useState } from "react";
import Navbar from "@/composants/Navbar";
import Footer from "@/composants/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/composants/ui/input";
import { Textarea } from "@/composants/ui/textarea";
import { Label } from "@/composants/ui/label";
import { Moon, Send, AlertCircle } from "lucide-react";
import { toast } from "sonner";

const Veille = () => {
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    heureArrivee: "",
    heureDepart: "",
    raison: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.nom.trim() || !formData.prenom.trim() || !formData.heureArrivee || !formData.heureDepart || !formData.raison.trim()) {
      toast.error("Veuillez remplir tous les champs");
      return;
    }
    
    setIsSubmitting(true);
    
    const message = `*Demande de Veille - CEEC Jérusalem's Blessing*%0A%0A*Nom:* ${encodeURIComponent(formData.nom)}%0A*Prénom:* ${encodeURIComponent(formData.prenom)}%0A*Heure d'arrivée:* ${formData.heureArrivee}%0A*Heure de départ:* ${formData.heureDepart}%0A*Raison:* ${encodeURIComponent(formData.raison)}`;
    
    const phoneNumber = "22870473212";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    
    window.open(whatsappUrl, "_blank");
    
    toast.success("Redirection vers WhatsApp...");
    setIsSubmitting(false);
    
    setFormData({
      nom: "",
      prenom: "",
      heureArrivee: "",
      heureDepart: "",
      raison: "",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 gradient-dark">
        <div className="container mx-auto px-4 text-center">
          <div className="w-16 h-16 rounded-full gradient-flame flex items-center justify-center mx-auto mb-6">
            <Moon className="text-primary-foreground" size={32} />
          </div>
          <h1 className="font-heading text-4xl md:text-5xl text-primary-foreground mb-4">
            Demande de Veille
          </h1>
          <div className="w-20 h-1 gradient-flame mx-auto rounded-full mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Réservez un moment de prière nocturne dans notre espace de recueillement.
          </p>
        </div>
      </section>
      
      {/* Form Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-xl mx-auto">
            {/* Info Alert */}
            <div className="flex items-start gap-3 p-4 mb-6 rounded-lg bg-accent/20 border border-accent/30">
              <AlertCircle className="text-accent mt-0.5" size={20} />
              <p className="text-sm text-foreground">
                <strong>Note:</strong> La durée maximale de veille est de 12 heures.
              </p>
            </div>
            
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
                  <Label htmlFor="heureArrivee">Heure d'arrivée *</Label>
                  <Input
                    id="heureArrivee"
                    type="time"
                    value={formData.heureArrivee}
                    onChange={(e) => setFormData({ ...formData, heureArrivee: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="heureDepart">Heure de départ *</Label>
                  <Input
                    id="heureDepart"
                    type="time"
                    value={formData.heureDepart}
                    onChange={(e) => setFormData({ ...formData, heureDepart: e.target.value })}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="raison">Raison de la veille *</Label>
                <Textarea
                  id="raison"
                  value={formData.raison}
                  onChange={(e) => setFormData({ ...formData, raison: e.target.value })}
                  placeholder="Décrivez brièvement la raison de votre veille..."
                  rows={4}
                  maxLength={500}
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

export default Veille;
