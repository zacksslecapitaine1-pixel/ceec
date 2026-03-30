import { Facebook, Youtube } from "lucide-react";

// TikTok icon component since lucide doesn't have it
const TikTokIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const socialLinks = [
  {
    name: "Facebook",
    icon: Facebook,
    url: "https://www.facebook.com/share/1EvcFtnpSN/?mibextid=wwXIfr",
    color: "hover:bg-[#1877F2]",
    description: "Suivez nos actualités et événements",
  },
  {
    name: "YouTube",
    icon: Youtube,
    url: "https://youtube.com/@propheteraphaelkpekpassi8982?si=yRUvW_A_NIe9FalI",
    color: "hover:bg-[#FF0000]",
    description: "Regardez nos cultes en ligne",
  },
  {
    name: "TikTok",
    icon: TikTokIcon,
    url: "https://www.tiktok.com/@jerusalemsblessing1?_r=1&_t=ZN-937MSerpuYk",
    color: "hover:bg-[#000000]",
    description: "Découvrez nos moments de joie",
  },
];

const SocialMedia = () => {
  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl text-red-800 mb-4">
            Suivez-nous sur les Réseaux Sociaux
          </h2>
          <div className="w-20 h-1 gradient-flame mx-auto rounded-full" />
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Restez connectés avec notre communauté et ne manquez aucune de nos activités.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex flex-col items-center p-8 rounded-xl bg-secondary/50 border border-primary/20 transition-all duration-300 hover:scale-105 hover:shadow-flame ${social.color} hover:border-transparent`}
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary-foreground/20 transition-colors">
                <social.icon className="text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="font-heading text-xl text-primary-foreground mb-2">
                {social.name}
              </h3>
              <p className="text-sm text-muted-foreground text-center group-hover:text-primary-foreground/80 transition-colors">
                {social.description}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialMedia;
