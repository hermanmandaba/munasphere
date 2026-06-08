// src/data/index.ts

export const NAV_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#apropos", label: "À propos" },
  { href: "#realisations", label: "Réalisations" },
  { href: "#equipe", label: "Équipe" },
  { href: "#contact", label: "Contact" },
];

export const MARQUEE_ITEMS = [
  "Stratégie de marque",
  "Marketing digital",
  "Création de contenu",
  "Community management",
  "Publicité en ligne",
  "Identité visuelle",
  "Conseil en communication",
  "Growth hacking",
];

export type Service = {
  number: string;
  icon: string;
  title: string;
  description: string;
  tags: string[];
};

export const SERVICES: Service[] = [
  {
    number: "01",
    icon: "◈",
    title: "Stratégie de Marque",
    description:
      "Nous construisons des identités de marque mémorables qui résonnent avec votre audience cible. Positionnement, naming, territoire de marque — nous définissons votre ADN.",
    tags: ["Branding", "Positionnement", "Naming", "Charte graphique"],
  },
  {
    number: "02",
    icon: "⟡",
    title: "Marketing Digital",
    description:
      "Campagnes SEA/SEO, email marketing, automation — nous activons tous les leviers du digital pour maximiser votre visibilité et convertir votre audience.",
    tags: ["SEO / SEA", "Email marketing", "Automation", "Analytics"],
  },
  {
    number: "03",
    icon: "✦",
    title: "Création de Contenu",
    description:
      "Des contenus qui captivent, inspirent et convertissent. Copywriting, design graphique, vidéo, motion design — nous produisons la matière de votre récit.",
    tags: ["Copywriting", "Design", "Vidéo", "Motion"],
  },
  {
    number: "04",
    icon: "◎",
    title: "Community Management",
    description:
      "Présence, cohérence, engagement. Nous gérons vos réseaux sociaux avec une stratégie éditoriale taillée sur mesure pour chaque plateforme.",
    tags: ["Social media", "Modération", "Calendrier éditorial", "Reporting"],
  },
  {
    number: "05",
    icon: "▷",
    title: "Publicité & Media",
    description:
      "Planification, achat et optimisation de vos campagnes publicitaires on & offline. Meta Ads, Google Ads, affichage — nous gérons votre budget avec précision.",
    tags: ["Meta Ads", "Google Ads", "Programmatique", "OOH"],
  },
  {
    number: "06",
    icon: "⌘",
    title: "Conseil & Formation",
    description:
      "Accompagnement stratégique, audits de communication et formations sur mesure pour vos équipes. Nous transférons notre expertise pour vous rendre autonomes.",
    tags: ["Audit", "Formation", "Coaching", "Workshops"],
  },
];

export type Project = {
  id: string;
  category: string;
  title: string;
  client: string;
  description: string;
  bg: string;
  emoji: string;
  tags: string[];
  wide?: boolean;
};

export const PROJECTS: Project[] = [
  {
    id: "p1",
    category: "Branding",
    title: "Refonte identitaire complète",
    client: "BanquiPay",
    description: "Repositionnement et nouvelle identité visuelle pour une fintech émergente.",
    bg: "linear-gradient(135deg, #0E0E1A 0%, #431407 50%, #EA580C 100%)",
    emoji: "💳",
    tags: ["Branding", "UI/UX", "Motion"],
    wide: true,
  },
  {
    id: "p2",
    category: "Campagne digitale",
    title: "Lancement produit 360°",
    client: "Savana Foods",
    description: "Stratégie de lancement multi-canaux pour une marque agroalimentaire.",
    bg: "linear-gradient(135deg, #0a1a0a 0%, #14532d 60%, #22c55e 100%)",
    emoji: "🌿",
    tags: ["Social Media", "SEA", "Contenu"],
  },
  {
    id: "p3",
    category: "Community",
    title: "Croissance × 5 en 6 mois",
    client: "Mode Authentique",
    description: "Stratégie éditoriale et community management pour une marque de mode africaine.",
    bg: "linear-gradient(135deg, #1a0a10 0%, #6b1d3c 60%, #f43f5e 100%)",
    emoji: "👗",
    tags: ["Community", "Contenu", "Influenceurs"],
  },
  {
    id: "p4",
    category: "Publicité",
    title: "ROI × 8 sur Meta Ads",
    client: "ImmoCentrafrique",
    description: "Campagnes Meta Ads ultra-ciblées pour un promoteur immobilier.",
    bg: "linear-gradient(135deg, #0a0f1a 0%, #1e3a5f 60%, #06b6d4 100%)",
    emoji: "🏗️",
    tags: ["Meta Ads", "Google Ads", "Analytics"],
    wide: true,
  },
];

export const STATS = [
  { value: "120+", label: "Clients accompagnés" },
  { value: "5M+", label: "Personnes atteintes" },
  { value: "98%", label: "Taux de satisfaction" },
  { value: "4 ans", label: "D'expertise" },
];

export type TeamMember = {
  initials: string;
  name: string;
  role: string;
  bio: string;
  color: string;
};

export const TEAM: TeamMember[] = [
  {
    initials: "ML",
    name: "Muna Letchia",
    role: "Fondatrice & Directrice Stratégie",
    bio: "Passionnée de communication et de marketing digital depuis plus de 10 ans, Muna a fondé munas'phere pour offrir à l'Afrique centrale une agence de niveau international.",
    color: "#EA580C",
  },
  {
    initials: "KD",
    name: "Kévin Dossou",
    role: "Directeur Créatif",
    bio: "Designer et storyteller, Kévin orchestre la vision créative de l'agence avec une sensibilité rare pour les cultures africaines contemporaines.",
    color: "#06B6D4",
  },
  {
    initials: "AB",
    name: "Amina Baldé",
    role: "Responsable Digital & Data",
    bio: "Experte en analytics et growth hacking, Amina transforme les données en décisions stratégiques et pilote les performances de nos campagnes.",
    color: "#F43F5E",
  },
  {
    initials: "SN",
    name: "Samuel Ngakoutou",
    role: "Community Manager Senior",
    bio: "Maître des réseaux sociaux, Samuel crée des communautés engagées et des contenus qui génèrent de vraies conversations.",
    color: "#22C55E",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "munas'phere a transformé notre communication. En 3 mois, notre présence en ligne a explosé et les leads ont suivi. Une équipe d'exception.",
    author: "Clarisse Mbeki",
    role: "DG — BanquiPay",
    initials: "CM",
  },
  {
    quote:
      "Leur approche stratégique est différente de tout ce que j'avais vu. Ils comprennent vraiment les codes du marché africain et y ajoutent une expertise digitale redoutable.",
    author: "Ibrahim Touré",
    role: "CEO — Savana Foods",
    initials: "IT",
  },
  {
    quote:
      "En 6 mois avec munas'phere, notre communauté Instagram est passée de 2K à 24K abonnés avec un taux d'engagement qui dépasse tout ce qu'on espérait.",
    author: "Yasmine Koné",
    role: "Fondatrice — Mode Authentique",
    initials: "YK",
  },
];

export const PROCESS_STEPS = [
  {
    num: "01",
    title: "Découverte",
    desc: "Audit de votre situation actuelle, analyse de votre marché et de vos concurrents. On apprend à vous connaître avant de vous conseiller.",
  },
  {
    num: "02",
    title: "Stratégie",
    desc: "Définition d'une stratégie de communication sur mesure avec des objectifs précis, des KPIs clairs et un plan d'action détaillé.",
  },
  {
    num: "03",
    title: "Création",
    desc: "Conception et production de tous les actifs créatifs — visuels, contenus, campagnes — avec des allers-retours jusqu'à la perfection.",
  },
  {
    num: "04",
    title: "Activation",
    desc: "Déploiement de la stratégie sur tous les canaux définis, suivi en temps réel des performances et optimisation continue.",
  },
];

export const CONTACT_CHANNELS = [
  { icon: "📍", label: "Adresse", value: "Bangui, République Centrafricaine" },
  { icon: "✉️", label: "Email", value: "hello@munasphere.com" },
  { icon: "📱", label: "WhatsApp", value: "+236 XX XX XX XX" },
];
