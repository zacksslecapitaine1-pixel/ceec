import Navbar from "@/composants/Navbar";
import Footer from "@/composants/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/composants/ui/input";
import { Textarea } from "@/composants/ui/textarea";
import { Label } from "@/composants/ui/label";
import { Heart, Gift, Calendar, Users } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const LiliaFondation = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    cadeau: "",
    raison: "",
    moment: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.nom || !formData.prenom || !formData.cadeau || !formData.raison || !formData.moment) {
      toast({
        title: "Erreur",
        description: "Veuillez remplir tous les champs",
        variant: "destructive",
      });
      return;
    }

    const message = `🎁 *Nouvelle Demande de Don - Lilia Fondation*

👤 *Nom:* ${formData.nom}
👤 *Prénom:* ${formData.prenom}
🎁 *Cadeau proposé:* ${formData.cadeau}
💝 *Raison du don:* ${formData.raison}
📅 *Moment souhaité:* ${formData.moment}`;

    const encodedMessage = encodeURIComponent(message);
    
    // Ouvre WhatsApp avec le premier numéro, l'utilisateur peut aussi contacter le second
    const primaryNumber = "22870473212";
    const secondaryNumber = "22897849090";
    const whatsappUrl = `https://wa.me/${primaryNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, "_blank");
    
    toast({
      title: "Redirection vers WhatsApp",
      description: "Votre demande de don va être envoyée via WhatsApp",
    });

    setFormData({
      nom: "",
      prenom: "",
      cadeau: "",
      raison: "",
      moment: "",
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-secondary to-background">
        <div className="container mx-auto px-4 text-center">
          <div className="w-20 h-20 rounded-full gradient-flame flex items-center justify-center mx-auto mb-6">
            <Heart className="text-primary-foreground" size={40} />
          </div>
          <h1 className="font-heading text-4xl md:text-5xl text-secondary-foreground mb-4">
            Lilia Fondation
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Ensemble, apportons de la joie aux orphelins. Chaque don compte et fait une différence dans leur vie.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-6 rounded-xl border border-border bg-card">
              <div className="w-14 h-14 rounded-lg gradient-flame flex items-center justify-center mx-auto mb-4">
                <Gift className="text-primary-foreground" size={28} />
              </div>
              <h3 className="font-heading text-xl text-card-foreground mb-2">Offrez un Cadeau</h3>
              <p className="text-sm text-muted-foreground">
                Jouets, vêtements, fournitures scolaires... Chaque cadeau apporte du bonheur.
              </p>
            </div>
            <div className="text-center p-6 rounded-xl border border-border bg-card">
              <div className="w-14 h-14 rounded-lg gradient-flame flex items-center justify-center mx-auto mb-4">
                <Users className="text-primary-foreground" size={28} />
              </div>
              <h3 className="font-heading text-xl text-card-foreground mb-2">Soutenez les Orphelins</h3>
              <p className="text-sm text-muted-foreground">
                Votre générosité aide à améliorer la vie de nombreux enfants dans le besoin.
              </p>
            </div>
            <div className="text-center p-6 rounded-xl border border-border bg-card">
              <div className="w-14 h-14 rounded-lg gradient-flame flex items-center justify-center mx-auto mb-4">
                <Calendar className="text-primary-foreground" size={28} />
              </div>
              <h3 className="font-heading text-xl text-card-foreground mb-2">Planifiez Votre Visite</h3>
              <p className="text-sm text-muted-foreground">
                Choisissez le moment idéal pour venir remettre votre don en personne.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="font-heading text-3xl text-secondary-foreground mb-4">
                Formulaire de Don
              </h2>
              <div className="w-20 h-1 gradient-flame mx-auto rounded-full" />
              <p className="mt-4 text-muted-foreground">
                Remplissez ce formulaire pour nous informer de votre intention de don.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 bg-card p-8 rounded-xl border border-border shadow-elegant">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="nom" className="text-card-foreground">Nom *</Label>
                  <Input
                    id="nom"
                    name="nom"
                    value={formData.nom}
                    onChange={handleChange}
                    placeholder="Votre nom"
                    className="bg-background border-border"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="prenom" className="text-card-foreground">Prénom *</Label>
                  <Input
                    id="prenom"
                    name="prenom"
                    value={formData.prenom}
                    onChange={handleChange}
                    placeholder="Votre prénom"
                    className="bg-background border-border"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="cadeau" className="text-card-foreground">
                  Cadeau que vous aimeriez offrir *
                </Label>
                <Textarea
                  id="cadeau"
                  name="cadeau"
                  value={formData.cadeau}
                  onChange={handleChange}
                  placeholder="Décrivez le cadeau que vous souhaitez offrir (jouets, vêtements, nourriture, fournitures scolaires, etc.)"
                  className="bg-background border-border min-h-[100px]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="raison" className="text-card-foreground">
                  Pourquoi souhaitez-vous faire ce don ? *
                </Label>
                <Textarea
                  id="raison"
                  name="raison"
                  value={formData.raison}
                  onChange={handleChange}
                  placeholder="Partagez votre motivation et ce qui vous pousse à aider les orphelins"
                  className="bg-background border-border min-h-[100px]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="moment" className="text-card-foreground">
                  Quand souhaitez-vous venir donner votre offre ? *
                </Label>
                <Input
                  id="moment"
                  name="moment"
                  value={formData.moment}
                  onChange={handleChange}
                  placeholder="Ex: Dimanche après le culte, Samedi matin, etc."
                  className="bg-background border-border"
                />
              </div>

              <Button type="submit" className="w-full gradient-flame text-primary-foreground hover:opacity-90">
                <Heart className="mr-2" size={20} />
                Envoyer ma demande de don
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                Votre demande sera envoyée via WhatsApp. Nous vous contacterons pour confirmer les détails.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 text-center">
          <blockquote className="max-w-3xl mx-auto">
            <p className="text-xl md:text-2xl text-muted-foreground italic mb-4">
              "La religion pure et sans tache, devant Dieu notre Père, consiste à visiter les orphelins et les veuves dans leurs afflictions."
            </p>
            <cite className="text-primary font-heading">— Jacques 1:27</cite>
          </blockquote>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LiliaFondation;
