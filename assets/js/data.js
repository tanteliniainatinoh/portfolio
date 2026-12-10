/* ==========================================================================
   DONNÉES DU PORTFOLIO
   --------------------------------------------------------------------------
   C'est le SEUL fichier à modifier pour mettre à jour le contenu du site.
   Tout est affiché automatiquement (statistiques, filtres, timeline...).

   Astuces :
   - Dates au format "AAAA-MM" (ex : "2025-06") ou "AAAA" (ex : "2025").
   - Icônes "devicon" : nom de la techno sur https://devicon.dev (ex : "react").
   - Icônes "fa" : classe Font Awesome (ex : "fa-solid fa-plug").
   - Images de projet : placez-les dans assets/img/projects/ puis
     indiquez le chemin, ex : images: ["assets/img/projects/recrutement-1.jpg"]
   ========================================================================== */

window.PORTFOLIO = {

  /* ---------------------------------------------------------------- PROFIL */
  profile: {
    firstName: "Tanteliniaina",
    lastName: "Martinoh",
    familyName: "RAKOTOVAO",
    shortName: "Martinoh",
    role: "Développeur Fullstack",
    location: "Fianarantsoa, Madagascar",
    address: "Ambodirano, Fianarantsoa — Madagascar",
    timezone: "Indian/Antananarivo",
    available: true,
    availableText: "Disponible pour de nouvelles missions",
    photo: "assets/img/profile.jpg",
    email: "tanteliniainatinoh@gmail.com",
    phone: "034 80 278 80",
    phoneLink: "+261348027880",

    // Phrases qui défilent dans l'accueil
    roles: [
      "des applications web",
      "des API REST robustes",
      "des interfaces Next.js et React",
      "des solutions Laravel",
      "des solutions de machine learning"
    ],

    intro:
      "Je conçois, développe et déploie des applications web fullstack en intégrant la sécurité dès la conception. Je réalise aussi des projets d’intelligence artificielle et de machine learning avec Python.",

    bio: [
      "Développeur fullstack, j’ai terminé la deuxième année du master professionnel en informatique à l’ENI. Je fais actuellement partie de la startup 4unit-vision.",
      "J’ai déjà conçu et développé plusieurs applications web.",
      "J’interviens de la conception à la mise en production, avec une attention particulière à la performance, à la sécurité et à l’expérience utilisateur."
    ],

    quote:
      "Curieux, organisé et attentif aux détails, je m'efforce de transformer les idées en applications web claires, fiables et faciles à utiliser.",

    // Ce que je fais (section À propos)
    services: [
      { icon: "fa-solid fa-display", title: "Frontend", text: "Interfaces réactives et soignées avec Next.js, React.js et Vue.js." },
      { icon: "fa-solid fa-server", title: "Backend & API", text: "API REST fiables et sécurisées avec Laravel, Node.js, Django et FastAPI." },
      { icon: "fa-solid fa-database", title: "Données", text: "Modélisation et bases de données MySQL, PostgreSQL, MongoDB." },
      { icon: "fa-solid fa-cloud-arrow-up", title: "Déploiement", text: "Mise en production d’applications web." },
      { icon: "fa-solid fa-brain", title: "Intelligence artificielle", text: "Développement de solutions de machine learning avec Python." }
    ],

    socials: [
      { name: "GitHub", icon: "fa-brands fa-github", url: "https://github.com/tanteliniainatinoh" },
      { name: "WhatsApp", icon: "fa-brands fa-whatsapp", url: "https://wa.me/261348027880" },
      { name: "Facebook", icon: "fa-brands fa-facebook-f", url: "https://facebook.com/tinoh.rakotovao" }
    ]
  },

  /* ----------------------------------------------------------- COMPÉTENCES */
  skills: [
    {
      category: "Langages",
      icon: "fa-solid fa-code",
      items: [
        { name: "PHP", devicon: "php" },
        { name: "Python", devicon: "python" },
        { name: "JavaScript", devicon: "javascript" },
        { name: "HTML5", devicon: "html5" },
        { name: "CSS3", devicon: "css3" }
      ]
    },
    {
      category: "Frontend",
      icon: "fa-solid fa-display",
      items: [
        { name: "Next.js", devicon: "nextjs" },
        { name: "React.js", devicon: "react" },
        { name: "Vue.js", devicon: "vuejs" },
        { name: "Bootstrap", devicon: "bootstrap" },
        { name: "Tailwind CSS", devicon: "tailwindcss" }
      ]
    },
    {
      category: "Backend",
      icon: "fa-solid fa-server",
      items: [
        { name: "Laravel", devicon: "laravel" },
        { name: "Node.js", devicon: "nodejs" },
        { name: "Django", devicon: "django", iconSrc: "assets/img/django.svg" },
        { name: "FastAPI", devicon: "fastapi" },
        { name: "API REST", fa: "fa-solid fa-plug", color: "#ffb347" }
      ]
    },
    {
      category: "Bases de données",
      icon: "fa-solid fa-database",
      items: [
        { name: "MySQL", devicon: "mysql" },
        { name: "PostgreSQL", devicon: "postgresql" },
        { name: "MongoDB", devicon: "mongodb" },
        { name: "Redis", devicon: "redis" }
      ]
    },
    {
      category: "Déploiement & outils",
      icon: "fa-solid fa-screwdriver-wrench",
      items: [
        { name: "Git", devicon: "git" },
        { name: "GitLab", devicon: "gitlab" },
        { name: "Déploiement web", fa: "fa-solid fa-cloud-arrow-up", color: "#57c8ff" },
        { name: "Docker", devicon: "docker" },
        { name: "Postman", devicon: "postman" },
        { name: "Swagger", devicon: "swagger" },
        { name: "Agile / Scrum", fa: "fa-solid fa-arrows-spin", color: "#a78bfa" },
        { name: "UML", fa: "fa-solid fa-diagram-project", color: "#57c8ff" }
      ]
    },
    {
      category: "Intelligence artificielle",
      icon: "fa-solid fa-brain",
      items: [
        { name: "Machine learning avec Python", fa: "fa-solid fa-brain", color: "#a78bfa" },
        { name: "Intégration de l’API OpenAI", fa: "fa-solid fa-plug", color: "#10a37f" },
        { name: "Entraînement et évaluation de modèles avec scikit-learn (classification, régression, mesure des performances)", fa: "fa-solid fa-chart-line", color: "#a78bfa" }
      ]
    }
  ],

  /* ------------------------------------------------------------ EXPÉRIENCES */
  experiences: [
    {
      poste: "Développeur Fullstack",
      entreprise: "4unit-vision",
      url: "https://4unit-vision.mg",
      enCours: true,
      description: "Participation aux activités de développement web au sein de la startup 4unit-vision."
    },
    {
      poste: "Stagiaire Développeur Fullstack",
      entreprise: "Gendarmerie nationale",
      dateDebut: "2026-06",
      dateFin: "2026-10",
      enCours: false,
      description: "Conception et réalisation d’une plateforme web de gestion sportive pour suivre et analyser les performances des joueurs.",
      competences: ["Laravel", "Next.js", "PostgreSQL", "Redis"]
    },
    {
      poste: "Développeur Fullstack",
      entreprise: "La Reine d’Ankara",
      dateDebut: "2026-09",
      dateFin: "2026-12",
      enCours: false,
      description: "Développement d’une plateforme web pour l’activité hôtelière de La Reine d’Ankara.",
      competences: ["Next.js", "Laravel", "PostgreSQL"]
    },
    {
      poste: "Développeur Fullstack",
      entreprise: "INSTAT",
      lieu: "Fianarantsoa, Madagascar",
      dateDebut: "2025-06",
      dateFin: "2025-10",
      enCours: false,
      description:
        "Développement d'une plateforme de recrutement avec gestion des offres d'emploi et module de candidature en ligne.",
      competences: ["Laravel", "MySQL"]
    },
    {
      poste: "Développeur Fullstack",
      entreprise: "IT-Gen",
      lieu: "Fianarantsoa, Madagascar",
      dateDebut: "2025-02",
      dateFin: "2025-04",
      enCours: false,
      description:
        "Développement d'une plateforme de gestion de communauté avec système de membres, rôles et permissions, et module de publication et d'interaction.",
      competences: ["React", "Laravel", "MySQL"]
    },
    {
      poste: "Stagiaire Développeur Fullstack",
      entreprise: "INSTAT",
      lieu: "Fianarantsoa, Madagascar",
      dateDebut: "2024-09",
      dateFin: "2024-12",
      enCours: false,
      description:
        "Développement d'un système de gestion des actes d'état civil. Mise en place d'un module de génération et d'archivage des documents administratifs.",
      competences: ["React", "Laravel", "MySQL"]
    },
    {
      poste: "Stagiaire Développeur Web",
      entreprise: "APMF",
      lieu: "Fianarantsoa, Madagascar",
      dateDebut: "2023-09",
      dateFin: "2023-12",
      enCours: false,
      description:
        "Développement d'un système de gestion des textes juridiques en vigueur. Mise en place d'un système de recherche et consultation par catégorie, date ou mot-clé.",
      competences: ["PHP", "MySQL"]
    }
  ],

  /* -------------------------------------------------------------- FORMATION */
  formation: [
    {
      diplome: "Master professionnel en informatique (ingénieur) — 2e année",
      etablissement: "ENI — École Nationale d'Informatique",
      lieu: "Fianarantsoa, Madagascar",
      dateDebut: "2025",
      dateFin: "2026",
      enCours: false,
      mention: "",
      description:
        "Formation d'ingénieur en informatique avec spécialisation en développement logiciel et architecture système."
    },
    {
      diplome: "Master Professionnel en Informatique — 1ère année",
      etablissement: "ENI — École Nationale d'Informatique",
      lieu: "Fianarantsoa, Madagascar",
      dateDebut: "2024",
      dateFin: "2025",
      enCours: false,
      mention: "",
      description:
        "Approfondissement des architectures logicielles, bases de données avancées et méthodologies Agile."
    },
    {
      diplome: "Licence Professionnelle en Informatique — 3ème année",
      etablissement: "ENI — École Nationale d'Informatique",
      lieu: "Fianarantsoa, Madagascar",
      dateDebut: "2023",
      dateFin: "2024",
      enCours: false,
      mention: "Diplômé en décembre 2024",
      description:
        "Développement web avancé, gestion de projets et conception de systèmes d'information."
    },
    {
      diplome: "Licence Professionnelle en Informatique — 2ème année",
      etablissement: "ENI — École Nationale d'Informatique",
      lieu: "Fianarantsoa, Madagascar",
      dateDebut: "2022",
      dateFin: "2023",
      enCours: false,
      mention: "",
      description:
        "Algorithmique avancée, bases de données relationnelles et développement d'applications web."
    },
    {
      diplome: "Licence Professionnelle en Informatique — 1ère année",
      etablissement: "ENI — École Nationale d'Informatique",
      lieu: "Fianarantsoa, Madagascar",
      dateDebut: "2021",
      dateFin: "2022",
      enCours: false,
      mention: "",
      description:
        "Fondamentaux de l'informatique, programmation, réseaux et systèmes d'exploitation."
    }
  ],

  /* ---------------------------------------------------------------- PROJETS */
  projects: [
    {
      title: "Gestion sportive et suivi des performances",
      description: "Plateforme web de gestion sportive pour suivre et analyser les performances des joueurs, conçue pendant un stage à la Gendarmerie nationale.",
      stack: ["Laravel", "Next.js", "PostgreSQL", "Redis"],
      emoji: "⚽",
      client: "Gendarmerie nationale",
      featured: true
    },
    {
      title: "Plateforme hôtelière",
      description: "Plateforme web développée pour l’activité hôtelière de La Reine d’Ankara.",
      stack: ["Next.js", "Laravel", "PostgreSQL"],
      emoji: "🏨",
      client: "La Reine d’Ankara",
      featured: true
    },
    {
      title: "Plateforme de recrutement",
      description:
        "Développement d'une plateforme de recrutement complète avec gestion des offres d'emploi, publication et module de candidature en ligne.",
      stack: ["Laravel", "MySQL"],
      emoji: "💼",
      client: "INSTAT",
      year: "2025",
      featured: true,
      github: "",
      live: "",
      images: []
    },
    {
      title: "Gestion de communauté",
      description:
        "Application de gestion de communauté avec système de membres, rôles et permissions, et module de publication et d'interaction.",
      stack: ["React", "Laravel", "MySQL"],
      emoji: "👥",
      client: "IT-Gen",
      year: "2025",
      featured: true,
      github: "",
      live: "",
      images: []
    },
    {
      title: "Quiz & Évaluation avec OpenAI",
      description:
        "Système de quiz et d'évaluation automatisé avec génération de questions via l'API OpenAI et correction automatique des résultats.",
      stack: ["React", "Node.js", "OpenAI API"],
      emoji: "🤖",
      client: "Projet académique",
      year: "2025",
      featured: true,
      github: "",
      live: "",
      images: []
    },
    {
      title: "Gestion d'État Civil",
      description:
        "Système de gestion des actes d'état civil avec module de génération et d'archivage des documents administratifs.",
      stack: ["React", "Laravel", "MySQL"],
      emoji: "🏛️",
      client: "INSTAT",
      year: "2024",
      featured: false,
      github: "",
      live: "",
      images: []
    },
    {
      title: "Gestion de Parking Réservé",
      description:
        "Système de gestion de parking avec suivi en temps réel de l'occupation et de la disponibilité des places.",
      stack: ["React", "Node.js", "MongoDB"],
      emoji: "🅿️",
      client: "Projet académique",
      year: "2024",
      featured: false,
      github: "",
      live: "",
      images: []
    },
    {
      title: "Gestion des Stagiaires",
      description:
        "Application de suivi des stages avec système d'évaluation des performances des stagiaires et tableau de bord de reporting.",
      stack: ["React", "Node.js", "PostgreSQL"],
      emoji: "🎓",
      client: "Projet académique",
      year: "2024",
      featured: false,
      github: "",
      live: "",
      images: []
    },
    {
      title: "Gestion des Textes Juridiques",
      description:
        "Système de recherche et consultation des textes juridiques en vigueur avec filtrage par catégorie, date ou mot-clé.",
      stack: ["PHP", "MySQL"],
      emoji: "⚖️",
      client: "APMF",
      year: "2023",
      featured: false,
      github: "",
      live: "",
      images: []
    },
    {
      title: "Réservation de Docteur en Ligne",
      description:
        "Plateforme de réservation médicale en ligne avec gestion des disponibilités des médecins et système de planning.",
      stack: ["PHP", "MySQL"],
      emoji: "🏥",
      client: "Softlab",
      year: "2023",
      featured: false,
      github: "",
      live: "",
      images: []
    }
  ]
};
