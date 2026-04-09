export type Program = {
  id: string;
  title: string;
  domain:
    | "Informatique & Technologies"
    | "Marketing & Digital"
    | "Banque & Finance"
    | "Gestion & Management"
    | "Commerce & Logistique";
  level: "Bachelor (Bac +3)" | "Master / MBA (Bac +5)";
  duration: string;
  description: string;
  outcomes: string[];
};

export const programs: Program[] = [
  {
    id: "informatique-reseau",
    title: "Informatique & Réseau",
    domain: "Informatique & Technologies",
    level: "Bachelor (Bac +3)",
    duration: "3 ans",
    description: "Développement, réseaux, systèmes et bases solides pour évoluer vers la cybersécurité et l’ingénierie IT.",
    outcomes: ["Technicien Réseau", "Développeur Junior", "Support IT", "Administrateur Systèmes Junior"]
  },
  {
    id: "admin-si",
    title: "Administrateur des Systèmes d’Information",
    domain: "Informatique & Technologies",
    level: "Bachelor (Bac +3)",
    duration: "3 ans",
    description: "Administration systèmes, infrastructures, services numériques et bonnes pratiques de sécurité.",
    outcomes: ["Administrateur SI", "Administrateur Systèmes", "Technicien Réseau", "Support N2/N3"]
  },
  {
    id: "ia-big-data",
    title: "Intelligence Artificielle & Big Data",
    domain: "Informatique & Technologies",
    level: "Master / MBA (Bac +5)",
    duration: "2 ans",
    description: "Concevez des systèmes de décision, pipelines data et produits IA orientés business.",
    outcomes: ["Data Scientist", "ML Engineer", "Consultant IA"]
  },
  {
    id: "ia-blockchain",
    title: "Intelligence Artificielle & Blockchain",
    domain: "Informatique & Technologies",
    level: "Master / MBA (Bac +5)",
    duration: "2 ans",
    description: "IA appliquée, data et technologies blockchain pour des solutions fiables, traçables et sécurisées.",
    outcomes: ["Ingénieur IA", "Data Analyst", "Développeur Blockchain", "Consultant Transformation Digitale"]
  },
  {
    id: "digital-marketing",
    title: "Marketing Digital & Social Media",
    domain: "Marketing & Digital",
    level: "Bachelor (Bac +3)",
    duration: "3 ans",
    description: "Construisez des stratégies d’acquisition, branding et performance sur les plateformes digitales.",
    outcomes: ["Traffic Manager", "Social Media Manager", "Brand Specialist"]
  },
  {
    id: "finance-digital",
    title: "Banque, Finance & Digital",
    domain: "Banque & Finance",
    level: "Master / MBA (Bac +5)",
    duration: "2 ans",
    description: "Alliez finance, innovation digitale et management de la transformation.",
    outcomes: ["Analyste Financier", "Consultant Fintech", "Chargé de Clientèle", "Risk Analyst"]
  },
  {
    id: "grh-digital",
    title: "Gestion des Ressources Humaines & Digital",
    domain: "Gestion & Management",
    level: "Bachelor (Bac +3)",
    duration: "3 ans",
    description: "RH moderne, outils digitaux, organisation et pilotage des talents dans une logique de performance.",
    outcomes: ["Assistant RH", "Chargé de Recrutement", "Gestionnaire Paie Junior", "People Ops Junior"]
  },
  {
    id: "management-projets",
    title: "Management des Projets",
    domain: "Gestion & Management",
    level: "Master / MBA (Bac +5)",
    duration: "2 ans",
    description: "Méthodes, planification, leadership et suivi de projets (digital, business, transformation).",
    outcomes: ["Chef de Projet", "PMO", "Business Analyst", "Consultant Organisation"]
  },
  {
    id: "controle-gestion",
    title: "Pilotage et Contrôle de Gestion",
    domain: "Gestion & Management",
    level: "Master / MBA (Bac +5)",
    duration: "2 ans",
    description: "Pilotage de la performance, budgets, tableaux de bord et aide à la décision.",
    outcomes: ["Contrôleur de Gestion", "Analyste Performance", "Auditeur Junior", "Assistant DAF"]
  },
  {
    id: "achat-logistique",
    title: "Achat & Logistique",
    domain: "Commerce & Logistique",
    level: "Bachelor (Bac +3)",
    duration: "3 ans",
    description: "Supply chain, achats, approvisionnements et logistique pour optimiser coûts, délais et qualité.",
    outcomes: ["Assistant Logistique", "Approvisionneur", "Assistant Achats", "Agent Supply Chain"]
  }
];

export const stats = [
  { label: "Etudiants", value: 1200, suffix: "+" },
  { label: "Entreprises partenaires", value: 180, suffix: "+" },
  { label: "Formations professionnalisantes", value: 24, suffix: "" },
  { label: "Taux d’employabilité", value: 92, suffix: "%" }
];

export const testimonials = [
  {
    name: "Kossi Mensah",
    role: "Avis • il y a 2 mois • ❤️ 12 • ⭐⭐⭐⭐⭐",
    quote:
      "Franchement, j’étais sceptique au début mais cette université m’a vraiment surpris. Les cours sont bien structurés, les professeurs prennent le temps d’expliquer et surtout il y a un vrai suivi. Aujourd’hui je me sens beaucoup plus confiant pour mon avenir professionnel.",
    image: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    name: "Aïcha Bello",
    role: "Avis • il y a 3 mois • ❤️ 8 • ⭐⭐⭐⭐⭐",
    quote:
      "Une expérience incroyable ! L’environnement est sérieux et motivant. J’ai particulièrement aimé les projets pratiques qui m’ont permis d’appliquer directement ce que j’apprends. Je recommande à 100%.",
    image: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    name: "Franck Agbeko",
    role: "Avis • il y a 1 mois • ❤️ 15 • ⭐⭐⭐⭐⭐",
    quote:
      "Le Collège de Paris Supérieur m’a ouvert beaucoup d’opportunités. Grâce à leur approche moderne et orientée vers le marché du travail, j’ai déjà acquis des compétences concrètes en informatique. C’est clairement un bon investissement.",
    image: "https://randomuser.me/api/portraits/men/75.jpg"
  },
  {
    name: "Nadine Kouassi",
    role: "Avis • il y a 6 mois • ❤️ 6 • ⭐⭐⭐⭐⭐",
    quote:
      "Très bonne école ! L’administration est réactive et les enseignants sont accessibles. On sent qu’ils veulent vraiment la réussite des étudiants. Je ne regrette pas mon choix.",
    image: "https://randomuser.me/api/portraits/women/68.jpg"
  },
  {
    name: "Samuel Tchalla",
    role: "Avis • il y a 4 mois",
    quote:
      "Ce que j’aime ici, c’est l’ambiance : sérieuse mais pas stressante. On est bien encadré et motivé à donner le meilleur de soi-même. Les infrastructures sont propres et adaptées.",
    image: "https://randomuser.me/api/portraits/men/54.jpg"
  }
];

export const galleryImages = [
  "/images/campus-1.jpg",
  "/images/campus-2.jpg",
  "/images/campus-3.jpg",
  "/images/campus-4.jpg",
  "/images/campus-5.jpg",
  "/images/campus-6.jpg",
  "/images/campus-7.jpg",
  "/images/campus-8.jpg",
  "/images/campus-9.jpg",
  "/images/campus-10.jpg",
  "/images/campus-11.jpg",
  "/images/campus-12.jpg"
];

export const blogPosts = [
  {
    slug: "ia-pedagogie-projet",
    title: "Comment l’IA transforme la pédagogie projet",
    excerpt: "Nouveaux outils, nouvelles compétences, nouvelles opportunités internationales.",
    date: "2026-01-14"
  },
  {
    slug: "alternance-et-employabilite",
    title: "Alternance, stages et employabilité: notre modèle",
    excerpt: "Une immersion progressive pour une insertion professionnelle rapide.",
    date: "2026-01-22"
  },
  {
    slug: "masterclass-growth",
    title: "Masterclass Growth Marketing: retour d’expérience",
    excerpt: "Stratégies de croissance data-driven appliquées sur des cas réels.",
    date: "2026-02-02"
  }
];

export const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/formations", label: "Formations" },
  { href: "/admission", label: "Admission" },
  { href: "/a-propos", label: "A propos" },
  { href: "/contact", label: "Contact" },
  { href: "/blog", label: "Blog" }
];

export const campusInfo = {
  name: "College de Paris Supérieur-Togo",
  address: "563G+HM3, Lomé",
  phoneDisplay: "+228 93 23 64 28",
  phoneE164: "+22893236428",
  hoursStatus: "Ouvert · Ferme à 17:00",
  google: {
    reviewsLabel: "7 avis Google",
    source: "College de Paris Supérieur-Togo",
    excerpt:
      "Collège de Paris Supérieur Togo est un établissement d'enseignement supérieur membre du groupe Collège de Paris. Le groupe ayant pour mission de rendre l'excellence accessible à l'international, Collège de Paris Supérieur Togo est l'une des..."
  },
  updates: [
    {
      date: "2026-04-03",
      text: "💻 Fiche métier : Développeur web — Le digital évolue vite… et les développeurs web sont au cœur de cette transformation."
    },
    {
      date: "2026-03-27",
      text: "💻 Le numérique a besoin de profils solides. Pourquoi pas vous ? Aujourd’hui, les…"
    }
  ],
  links: {
    mapsEmbed: "https://www.google.com/maps?q=563G%2BHM3%2C%20Lom%C3%A9&output=embed",
    mapsSearch: "https://www.google.com/maps/search/?api=1&query=563G%2BHM3%2C%20Lom%C3%A9"
  }
} as const;
