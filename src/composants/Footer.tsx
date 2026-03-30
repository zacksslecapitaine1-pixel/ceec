import { Link } from "react-router-dom";
import { Phone, MapPin, Clock } from "lucide-react";
import logo from "@/assets/logo.jpeg";

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo & About */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img 
                src={logo} 
                alt="CEEC Jérusalem's Blessing" 
                className="h-16 w-16 rounded-full object-cover"
              />
              <div>
                <h3 className="font-heading text-lg text-black">
                  Jérusalem's Blessing
                </h3>
                <p className="text-sm text-red-800">C.E.E.C</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Une communauté de foi, d'amour et d'espérance. Rejoignez-nous pour célébrer ensemble la grâce divine.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-heading text-primary text-lg">Liens Rapides</h4>
            <nav className="flex flex-col gap-2">
              <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Accueil
              </Link>
              <Link to="/services" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Services
              </Link>
              <Link to="/rendez-vous" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Prise de rendez-vous
              </Link>
              <Link to="/veille" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Demande de veille
              </Link>
              <Link to="/taxi" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Demande de taxi
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-heading text-primary text-lg">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone size={16} className="text-primary" />
                <span>90 47 32 12 / 97 84 90 90</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-muted-foreground">
                <Clock size={16} className="text-primary mt-0.5" />
                <div>
                  <p>Dimanche: 8h30</p>
                  <p>Mercredi: 18h30</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-primary/20 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} CEEC Jérusalem's Blessing. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
