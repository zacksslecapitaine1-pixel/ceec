# CEEC Jérusalem's Blessing — Site de l'église

Site web de l'église **CEEC Jérusalem's Blessing** (Église de Foi, d'Amour et d'Espérance) : présentation, services, prise de rendez-vous, veille, taxi et Lilia Fondation.

**Démo :** https://zacksslecapitaine1-pixel.github.io/ceec/

## Pages

Accueil · Services · Rendez-vous · Veille · Taxi · Lilia Fondation · Contact

## Stack technique

React 18 · TypeScript · Vite · Tailwind CSS · shadcn/ui · React Router

## Architecture

```
ceec/
├── src/
│   ├── page/          Index, Services, RendezVous, Veille, Taxi, LiliaFondation, Contact, NotFound
│   ├── composants/    Navbar, Footer et composants du site
│   ├── components/ui/ composants shadcn/ui
│   ├── hooks/ lib/ assets/
│   └── App.tsx        routes
├── public/
├── index.html
├── vite.config.ts
└── .github/workflows/ déploiement GitHub Pages
```

## Installation

```bash
npm install
npm run dev      # développement
npm run build    # production
```

## Déploiement

Le workflow GitHub Actions construit le site et le publie sur GitHub Pages à chaque push sur `master`.

## Auteur

Créé par **Zackss (Oumate Razakou)** — [Dev.zak](https://dev-zak.netlify.app), développeur Full Stack & automatisation IA à Lomé, Togo.
