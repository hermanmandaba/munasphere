# munas'phere — Site Vitrine

Site vitrine officiel de **munas'phere**, agence de conseil en communication & marketing digital.

## Stack technique

| Technologie | Version |
|---|---|
| **Next.js** | 15 (App Router) |
| **React** | 18 |
| **TypeScript** | 5 |
| **Tailwind CSS** | 3 |
| **Runtime** | Bun |

## Démarrage rapide

```bash
# Installer les dépendances
bun install

# Lancer le serveur de développement
bun dev

# Build de production
bun run build

# Démarrer en production
bun start
```

Le site sera disponible sur **http://localhost:3000**

## Structure du projet

```
src/
├── app/
│   ├── layout.tsx             ← Métadonnées & layout global
│   ├── page.tsx               ← Assemblage des sections
│   └── globals.css            ← Fonts (Clash Display + Satoshi), reset, keyframes
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx         ← Navigation sticky + menu mobile
│   │   └── Footer.tsx         ← Pied de page
│   │
│   ├── sections/
│   │   ├── HeroSection.tsx    ← Hero avec effet typewriter
│   │   ├── MarqueeStrip.tsx   ← Bandeau défilant
│   │   ├── ServicesSection.tsx
│   │   ├── AboutSection.tsx   ← Histoire + méthode en 4 étapes
│   │   ├── RealisationsSection.tsx ← Portfolio filtrable
│   │   ├── TeamSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   └── ContactSection.tsx ← Formulaire + WhatsApp
│   │
│   └── ui/
│       ├── Reveal.tsx         ← Composant animation au scroll
│       ├── Chip.tsx           ← Badge/tag
│       └── SectionLabel.tsx   ← Étiquette de section
│
├── data/
│   └── index.ts               ← Toutes les données du site
└── lib/
    └── useScrollAnimation.ts  ← Hook IntersectionObserver
```

## Personnalisation

Tout le contenu est centralisé dans `src/data/index.ts` :
- Services, projets, équipe, témoignages, stats, informations de contact.

Les couleurs et la typographie sont définies dans `tailwind.config.ts`.

## Polices utilisées

- **Clash Display** — police display (titres) via [Fontshare](https://www.fontshare.com/fonts/clash-display)
- **Satoshi** — police corps de texte via [Fontshare](https://www.fontshare.com/fonts/satoshi)
- **Fira Code** — monospace (accents décoratifs) via Google Fonts

## Déploiement

```bash
# Vercel (recommandé)
bunx vercel

# Build statique
bun run build && bun start
```
