import type {
  Availability,
  Certification,
  EducationItem,
  EsportsEvent,
  ExperienceRole,
  LanguageItem,
  LocalizedText,
  SkillGroup,
} from "@/types/career";

export const esports: {
  company: string;
  role: LocalizedText;
  contract: LocalizedText;
  intro: LocalizedText;
  events: EsportsEvent[];
} = {
  company: "ESL FACEIT Group",
  role: { en: "Esports Referee", fr: "Arbitre e-sport" },
  contract: { en: "Freelance", fr: "Freelance" },
  intro: {
    en: "I referee international competitions across multiple titles and formats — from the Esports World Cup to Call of Duty Challengers and DreamHack.",
    fr: "J'arbitre des compétitions internationales sur plusieurs jeux et formats — de l'Esports World Cup aux Challengers Call of Duty et DreamHack.",
  },
  events: [
    {
      name: { en: "Esports World Cup 2026", fr: "Esports World Cup 2026" },
      period: { en: "July – August 2026", fr: "juillet – août 2026" },
      location: { en: "Paris, France", fr: "Paris, France" },
      games: {
        en: "8 disciplines · Street Fighter 6, Tekken 8, EA FC 26, Rocket League, chess, Call of Duty: Black Ops 7, CS2, Warzone",
        fr: "8 disciplines · Street Fighter 6, Tekken 8, EA FC 26, Rocket League, échecs, Call of Duty: Black Ops 7, CS2, Warzone",
      },
      bullets: [
        {
          en: "Enforced competition rules and protected match integrity across eight different titles.",
          fr: "Application des règles et préservation de l'intégrité des matchs sur huit jeux différents.",
        },
        {
          en: "Coordinated with tournament operations, broadcast production and team staff on a tight multi-day schedule.",
          fr: "Coordination avec les opérations du tournoi, la production broadcast et les équipes sur un planning multi-jours serré.",
        },
        {
          en: "Handled disputes, match flow and last-minute changes under pressure.",
          fr: "Gestion des litiges, du déroulement des matchs et des changements de dernière minute sous pression.",
        },
      ],
    },
    {
      name: {
        en: "CDL Major 4 Challengers",
        fr: "CDL Major 4 Challengers",
      },
      period: { en: "June 2026", fr: "juin 2026" },
      location: { en: "Paris, France", fr: "Paris, France" },
      games: {
        en: "Call of Duty: Black Ops 7",
        fr: "Call of Duty: Black Ops 7",
      },
      bullets: [
        {
          en: "Refereed the Challengers bracket across a multi-day Call of Duty event.",
          fr: "Arbitrage du tableau Challengers sur un événement Call of Duty de plusieurs jours.",
        },
        {
          en: "Maintained consistent rulings and clear communication with teams and coaches.",
          fr: "Application cohérente des décisions et communication claire avec les équipes et les coachs.",
        },
        {
          en: "Worked with tournament operations to keep matches on schedule.",
          fr: "Collaboration avec les opérations du tournoi pour respecter le planning des matchs.",
        },
      ],
    },
    {
      name: {
        en: "Delta Force Invitational — DreamHack Stockholm",
        fr: "Delta Force Invitational — DreamHack Stockholm",
      },
      period: { en: "November 2026", fr: "novembre 2026" },
      location: { en: "Stockholm, Sweden", fr: "Stockholm, Suède" },
      games: { en: "Delta Force", fr: "Delta Force" },
      bullets: [
        {
          en: "Refereed the Delta Force Invitational at DreamHack Stockholm.",
          fr: "Arbitrage du Delta Force Invitational à DreamHack Stockholm.",
        },
        {
          en: "Managed match operations and rule enforcement with international teams.",
          fr: "Gestion des opérations de match et des règles avec des équipes internationales.",
        },
        {
          en: "Coordinated with broadcast and production staff on a live event schedule.",
          fr: "Coordination avec les équipes broadcast et production sur un planning live.",
        },
      ],
    },
  ],
};

export const roles: ExperienceRole[] = [
  {
    company: "HAPAX",
    role: {
      en: "CTO & Gameplay Programmer",
      fr: "CTO & Programmeur gameplay",
    },
    contract: { en: "Full-time (CDI)", fr: "CDI" },
    period: { en: "Nov 2024 – Mar 2026", fr: "nov. 2024 – mars 2026" },
    location: { en: "Remote", fr: "À distance" },
    summary: {
      en: "Technical direction and gameplay programming for Unity and Unreal Engine projects, with ownership of backend, cloud and delivery pipelines.",
      fr: "Direction technique et programmation gameplay sur des projets Unity et Unreal Engine, avec la responsabilité du backend, du cloud et des pipelines de livraison.",
    },
    bullets: [
      {
        en: "Led technical direction and gameplay systems in C++, C# and Blueprints across Unity and Unreal Engine.",
        fr: "Direction technique et systèmes de gameplay en C++, C# et Blueprints sur Unity et Unreal Engine.",
      },
      {
        en: "Designed and integrated innovative gameplay mechanics while supervising backend, API, cloud and CI/CD architecture.",
        fr: "Conception et intégration de mécaniques de gameplay, avec supervision de l'architecture backend, API, cloud et CI/CD.",
      },
      {
        en: "Coordinated multidisciplinary developers and designers to keep technical and creative delivery aligned.",
        fr: "Coordination d'équipes pluridisciplinaires de développeurs et designers pour aligner delivery technique et créatif.",
      },
    ],
    tags: ["C++", "C#", "Blueprints", "Unity", "Unreal Engine", "Backend", "CI/CD"],
  },
  {
    company: "Havoc Interactive",
    role: { en: "Founder & Developer", fr: "Fondateur & Développeur" },
    contract: { en: "Independent studio", fr: "Studio indépendant" },
    period: { en: "2025 – Present", fr: "2025 – aujourd'hui" },
    location: { en: "Remote", fr: "À distance" },
    summary: {
      en: "Founded an independent studio and built its live games end to end — gameplay, backend, infrastructure, monetisation and community.",
      fr: "Création d'un studio indépendant et développement complet de ses jeux live — gameplay, backend, infrastructure, monétisation et communauté.",
    },
    bullets: [
      {
        en: "Designed, built and operate HAVOC: The New Reckoning and SpellBound: Survival.",
        fr: "Conception, développement et exploitation de HAVOC: The New Reckoning et SpellBound: Survival.",
      },
      {
        en: "Own gameplay, real-time multiplayer, authentication, databases, security and payment integrations.",
        fr: "Responsabilité du gameplay, du multijoueur temps réel, de l'authentification, des bases de données, de la sécurité et des paiements.",
      },
      {
        en: "Grew and supported an active player community through regular updates and direct feedback loops.",
        fr: "Développement et animation d'une communauté active via des mises à jour régulières et des boucles de feedback directes.",
      },
    ],
    tags: ["Unreal Engine", "Unity", "TypeScript", "C++", "C#", "Backend", "Live Service"],
  },
  {
    company: "MangaDemon",
    role: { en: "Community Manager", fr: "Community Manager" },
    contract: { en: "Full-time (CDI)", fr: "CDI" },
    period: { en: "May 2023 – Nov 2025", fr: "mai 2023 – nov. 2025" },
    location: { en: "Remote", fr: "À distance" },
    summary: {
      en: "Managed a 10k+ member community around manga scanlation and the browser RPG Veyra.",
      fr: "Gestion d'une communauté de plus de 10 000 membres autour de la scanlation manga et du RPG navigateur Veyra.",
    },
    bullets: [
      {
        en: "Ran Discord and social platforms, moderation, events and daily player interaction.",
        fr: "Animation de Discord et des réseaux sociaux, modération, événements et interaction quotidienne avec les membres.",
      },
      {
        en: "Created content and coordinated releases with development and marketing.",
        fr: "Création de contenu et coordination des sorties avec le développement et le marketing.",
      },
      {
        en: "Collected player feedback to improve the community experience and game updates.",
        fr: "Collecte des retours joueurs pour améliorer l'expérience communautaire et les mises à jour du jeu.",
      },
    ],
    tags: ["Discord", "Social Media", "Events", "Moderation", "Community"],
  },
];

export const education: EducationItem[] = [
  {
    school: "G. Tech (Gaming Campus)",
    degree: {
      en: "Master, Game Design & Development",
      fr: "Master, Conception et développement de jeux",
    },
    years: "2026 – Present",
  },
  {
    school: "G. Tech (Gaming Campus)",
    degree: {
      en: "Bachelor, Game Design & Development",
      fr: "Bachelor, Conception et développement de jeux",
    },
    years: "2025 – 2026",
  },
  {
    school: "Futurae",
    degree: {
      en: "Bachelor, Computer Games & Programming",
      fr: "Bachelor, Jeux vidéo et programmation",
    },
    years: "2023 – 2025",
  },
];

export const certifications: Certification[] = [
  {
    name: {
      en: "PIX Certification",
      fr: "Certification PIX",
    },
    year: "2022",
  },
  {
    name: {
      en: "Cambridge First Certificate in English (C1)",
      fr: "Cambridge First Certificate in English (C1)",
    },
    year: "2021",
  },
  {
    name: {
      en: "French Baccalaureate — Life & Earth Sciences and Mathematics",
      fr: "Baccalauréat — spécialités SVT et Mathématiques",
    },
    year: "2022",
  },
];

export const languages: LanguageItem[] = [
  { name: { en: "French", fr: "Français" }, level: { en: "Native", fr: "Natif" } },
  { name: { en: "English", fr: "Anglais" }, level: { en: "C2", fr: "C2" } },
  { name: { en: "Arabic", fr: "Arabe" }, level: { en: "Native", fr: "Natif" } },
  {
    name: { en: "Darija (Moroccan Arabic)", fr: "Darija (arabe marocain)" },
    level: { en: "Native", fr: "Natif" },
  },
  { name: { en: "Spanish", fr: "Espagnol" }, level: { en: "B1", fr: "B1" } },
  { name: { en: "Russian", fr: "Russe" }, level: { en: "A1", fr: "A1" } },
];

export const availability: Availability = {
  location: {
    en: "Paris / Île-de-France, France",
    fr: "Paris / Île-de-France, France",
  },
  status: {
    en: "Open to opportunities — on-site, hybrid or remote",
    fr: "Ouvert aux opportunités — sur site, hybride ou à distance",
  },
};

export const skillGroups: SkillGroup[] = [
  {
    title: { en: "Gameplay & Engines", fr: "Gameplay & moteurs" },
    description: {
      en: "Gameplay systems and tools across Unreal Engine and Unity, from prototype to shipped build.",
      fr: "Systèmes de gameplay et outils sur Unreal Engine et Unity, du prototype au build livré.",
    },
    items: [
      "Unreal Engine",
      "C++",
      "Blueprints",
      "Unity",
      "C#",
      "Gameplay systems",
      "Level design",
      "Playtesting",
      "Performance optimization",
    ],
  },
  {
    title: { en: "Multiplayer & Netcode", fr: "Multijoueur & netcode" },
    description: {
      en: "Real-time networked gameplay with authority, prediction and validation.",
      fr: "Gameplay réseau temps réel avec autorité, prédiction et validation.",
    },
    items: [
      "Client/server architecture",
      "Replication",
      "Latency & prediction",
      "Matchmaking",
      "Server-side validation",
      "Reconnection",
    ],
  },
  {
    title: { en: "Backend & Web", fr: "Backend & web" },
    description: {
      en: "Full-stack systems behind browser games: accounts, persistence, payments and live operations.",
      fr: "Systèmes full-stack des jeux navigateur : comptes, persistance, paiements et opérations live.",
    },
    items: [
      "TypeScript",
      ".NET / ASP.NET",
      "REST APIs",
      "MongoDB",
      "Docker",
      "CI/CD",
      "Cloud",
      "Auth & security",
      "Stripe / PayPal",
    ],
  },
  {
    title: { en: "Tools & Pipelines", fr: "Outils & pipelines" },
    description: {
      en: "Content and production tooling used across game and asset pipelines.",
      fr: "Outils de contenu et de production utilisés sur les pipelines de jeux et d'assets.",
    },
    items: ["Git / GitHub", "Jira", "Blender", "Photoshop", "OBS", "Sony Vegas", "Unreal Insights"],
  },
  {
    title: { en: "Esports & Community", fr: "E-sport & communauté" },
    description: {
      en: "Competition operations and community management in high-pressure environments.",
      fr: "Opérations de compétition et community management dans des environnements à haute pression.",
    },
    items: [
      "Rules enforcement",
      "Tournament operations",
      "Dispute handling",
      "Multi-game coordination",
      "Discord",
      "Social media",
      "Events",
    ],
  },
];
