export interface Project {
  title: string;
  desc: string;
  tech: string[];
  emoji: string;
  gradient: string;
  image: string;
  github: string;
  demo: string;
  category: string;
}

export const PROFILE = {
  name: 'Wassel Aguech',
  role: 'Full-Stack Web Developer',
  tagline: 'Java • Spring Boot • Angular • Docker • AI-Assisted Development',
  email: 'wasselaguech@gmail.com',
  location: 'Tunis, Tunisia • Open to Remote',
  github: 'https://github.com/wassel-aguech',
  linkedin: 'https://www.linkedin.com/in/wassel-aguech-410918186/',
  photo: 'assets/profile.jpg',
  cv: '#contact'
};

export const PROJECTS: Project[] = [
  {
    title: 'Tunisie Déco — E-commerce Platform | Fév. 2025',
    desc: 'Plateforme e-commerce Full Stack : gestion utilisateurs, authentification et autorisation par rôles, panier, commandes, ventes, profils utilisateurs et suivi historique d\'achats.',
    tech: ['Angular', 'Spring Boot', 'Spring Security', 'SQL'],
    emoji: '🛒',
    gradient: 'linear-gradient(135deg,#00e5a0,#00b8ff)',
    image: 'assets/tunisiedeco.jpg',
    github: 'https://github.com/wassel-aguech',
    demo: '#',
    category: 'Full-Stack'
  },
  {
    title: 'WasselTech — Blog technologique | Sept. 2026',
    desc: 'Plateforme blog techno à API REST : interface dynamique, chatbot intelligent d\'assistance informatique, communication temps réel via WebSocket.',
    tech: ['Angular', 'Spring Boot', 'WebSocket', 'REST API'],
    emoji: '💡',
    gradient: 'linear-gradient(135deg,#a78bfa,#00b8ff)',
    image: 'assets/wasseltech.png',
    github: 'https://github.com/wassel-aguech',
    demo: '#',
    category: 'Full-Stack'
  },
  {
    title: 'SuperWassel — Jeux en ligne | Nov. 2026',
    desc: 'Plateforme web interactive 2D et 3D : interfaces dynamiques, mécanismes d\'interaction avec les jeux, navigation et lancement des jeux.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    emoji: '🎮',
    gradient: 'linear-gradient(135deg,#ff9f43,#ff5e7a)',
    image: 'assets/superwassel.png',
    github: 'https://github.com/wassel-aguech',
    demo: '#',
    category: 'Frontend'
  }
];

export const SKILLS = [
  { name: 'Java / Spring Boot / Security', level: 90, icon: '☕' },
  { name: 'Angular / TypeScript', level: 88, icon: '🅰️' },
  { name: 'HTML5 / CSS3 / Bootstrap', level: 92, icon: '🎨' },
  { name: 'JavaScript / REST API / WebSocket', level: 86, icon: '🔗' },
  { name: 'SQL / SQL Server / NoSQL', level: 82, icon: '🗄️' },
  { name: 'C / C++ / C#', level: 75, icon: '💻' },
  { name: 'Git / GitHub / Postman', level: 90, icon: '🌿' },
  { name: 'Docker / VS Code / IntelliJ', level: 80, icon: '🐳' },
  { name: 'AI-Assisted Dev / Claude Code', level: 87, icon: '🤖' }
];

export const EXPERIENCE = [
  {
    role: 'Formateur en développement web — AllTest Consulting, Tunis',
    period: 'Janv. 2025 — Nov. 2025',
    desc: 'Formations Front-End (HTML, CSS, JavaScript, Bootstrap, Angular) et Back-End (Java, Spring Boot). API REST, SQL / NoSQL, algorithmique et encadrement de projets Full Stack Angular + Spring Boot.',
    tags: ['Angular', 'Spring Boot', 'Java']
  },
  {
    role: 'Stagiaire développeur web — GauravGo Games Technologies, Inde (Remote)',
    period: 'Août 2025 — Sept. 2025',
    desc: 'Portfolio personnel avec Angular et TypeScript : interface responsive, composants réutilisables, sections Présentation, Compétences, Projets et Contact.',
    tags: ['Angular', 'TypeScript', 'Responsive UI']
  },
  {
    role: 'Développeur Full Stack (Stage Master) — KFY, Tunis',
    period: 'Janv. 2019 — Juil. 2019',
    desc: 'Application web de gestion d\'école primaire : Front Angular, Back Java Spring Boot. Modules enseignants, élèves, classes, devoirs, salles, emplois du temps. Base SQL et API REST intégrées et testées.',
    tags: ['Angular', 'Spring Boot', 'SQL']
  },
  {
    role: 'Développeur C# (Stage Licence) — Form@net, Sfax',
    period: 'Janv. 2014 — Juin 2014',
    desc: 'Application Desktop de gestion budgétaire en C# : budgets, dépenses, opérations financières. Base SQL Server, tests et validation fonctionnelle.',
    tags: ['C#', 'SQL Server']
  }
];

export const TESTIMONIALS = [
  { name: 'Amine B.', role: 'Startup Founder', text: 'Wassel delivered our MVP in 3 weeks. Clean code, fast communication, real full-stack autonomy.', emoji: '🚀' },
  { name: 'Sarah M.', role: 'Project Manager', text: 'Rare mix of backend rigor and frontend polish. Docker setup saved us hours every deploy.', emoji: '⭐' },
  { name: 'Yassine K.', role: 'Senior Dev', text: 'Strong Spring Boot + Angular skills. His AI-assisted workflow is impressively efficient.', emoji: '💡' }
];

export interface LocalizedText { fr: string; en: string; }

export interface BlogPost {
  slug: string;
  title: LocalizedText;
  date: string;
  read: LocalizedText;
  emoji: string;
  tag: string;
  excerpt: LocalizedText;
  content: { fr: string[]; en: string[] };
}

export const POSTS: BlogPost[] = [
  {
    slug: 'spring-boot-angular-clean-architecture',
    title: {
      fr: 'Spring Boot + Angular : architecture full-stack propre',
      en: 'Spring Boot + Angular: clean full-stack architecture'
    },
    date: 'Nov 2026',
    read: { fr: '6 min', en: '6 min read' },
    emoji: '🏗️',
    tag: 'Architecture',
    excerpt: {
      fr: "Comment structurer une app full-stack maintenable : API REST sécurisée avec Spring Security + front-end Angular modulaire.",
      en: 'How to structure a maintainable full-stack app: REST API secured with Spring Security + modular Angular front-end.'
    },
    content: {
      fr: [
        "Une architecture full-stack propre commence par une séparation claire des responsabilités : Spring Boot expose une API REST sécurisée, Angular la consomme avec des services typés et une structure modulaire.",
        "Côté back-end, organisez par fonctionnalité (auth, user, product, order) avec des couches controller / service / repository. Sécurisez tout avec Spring Security + JWT, validez les DTO, et gardez la logique métier dans les services.",
        "Côté front-end, utilisez un module par fonctionnalité, un dossier core pour les intercepteurs (JWT, gestion d'erreurs) et des composants UI partagés. Communiquez via des services HttpClient qui retournent des Observables.",
        "Bonnes pratiques : versionnez votre API (/api/v1), gérez CORS proprement, paginez les listes, centralisez la gestion d'erreurs, et Dockerisez les deux parties pour un déploiement reproductible."
      ],
      en: [
        'A clean full-stack architecture starts with a clear separation of responsibilities: Spring Boot exposes a secure REST API, Angular consumes it with typed services and a modular structure.',
        'On the backend, organize by feature (auth, user, product, order) with controller / service / repository layers. Secure everything with Spring Security + JWT, validate DTOs, and keep business logic in services.',
        'On the frontend, use one module per feature, a core folder for interceptors (JWT, error handling) and shared UI components. Communicate via HttpClient services returning Observables.',
        'Best practices: version your API (/api/v1), handle CORS properly, paginate lists, centralize error handling, and Dockerize both parts for a reproducible deployment.'
      ]
    }
  },
  {
    slug: 'dockerize-java-angular-10-minutes',
    title: {
      fr: 'Dockerisez votre app Java + Angular en 10 minutes',
      en: 'Dockerize your Java + Angular app in 10 minutes'
    },
    date: 'Oct 2026',
    read: { fr: '8 min', en: '8 min read' },
    emoji: '🐳',
    tag: 'DevOps',
    excerpt: {
      fr: 'Deux Dockerfiles + un docker-compose.yml pour lancer Spring Boot, Angular et la base de données partout.',
      en: 'Two Dockerfiles + one docker-compose.yml to run Spring Boot, Angular and database anywhere.'
    },
    content: {
      fr: [
        'Docker supprime le fameux « ça marche sur ma machine ». Il ne faut que trois fichiers : un Dockerfile back-end (multi-stage Maven + JRE), un Dockerfile front-end (build Node + Nginx), et un docker-compose.yml.',
        "Exemple back-end : construisez le JAR avec maven:3.9-eclipse-temurin-17, puis copiez-le dans une image légère eclipse-temurin:17-jre et lancez java -jar app.jar.",
        "Exemple front-end : buildez avec node:18-alpine (npm ci + npm run build), puis servez dist/ avec Nginx. Ajoutez une règle reverse-proxy pour que /api pointe vers le conteneur Spring Boot.",
        'Enfin, orchestrez avec docker-compose : un service pour l’API, un pour le front-end, un pour la base. Une commande — docker compose up --build — et votre app Java + Angular tourne partout en 10 minutes.'
      ],
      en: [
        'Docker removes the classic “it works on my machine” problem. You only need three files: a backend Dockerfile (multi-stage Maven + JRE), a frontend Dockerfile (Node build + Nginx), and a docker-compose.yml.',
        'Backend example: build the JAR with maven:3.9-eclipse-temurin-17, then copy it into a lightweight eclipse-temurin:17-jre image and run java -jar app.jar.',
        'Frontend example: build with node:18-alpine (npm ci + npm run build), then serve dist/ with Nginx. Add a reverse-proxy rule so /api points to the Spring Boot container.',
        'Finally, orchestrate with docker-compose: one service for the API, one for the frontend, one for the database. One command — docker compose up --build — and your Java + Angular app runs anywhere in 10 minutes.'
      ]
    }
  },
  {
    slug: 'code-faster-with-ai-quality',
    title: {
      fr: 'Comment je code 2x plus vite avec l’IA (sans perdre en qualité)',
      en: 'How I code 2x faster with AI (without losing quality)'
    },
    date: 'Sep 2026',
    read: { fr: '5 min', en: '5 min read' },
    emoji: '🤖',
    tag: 'AI',
    excerpt: {
      fr: "Mon workflow assisté par IA : scaffolding, tests et revues avec Claude Code tout en gardant le contrôle.",
      en: 'My AI-assisted workflow: scaffolding, tests and reviews with Claude Code while keeping full control.'
    },
    content: {
      fr: [
        "L’IA ne remplace pas le développeur — elle l’accélère. Mon workflow : je définis l’architecture et les critères d’acceptation, l’IA génère le scaffolding (entités, DTO, CRUD, composants Angular).",
        "Deuxième étape : je demande à l’IA de générer les tests unitaires et d’intégration, puis je relis chaque ligne. Si une suggestion n’est pas claire, je demande une explication ou une alternative.",
        "Troisième étape : j’utilise l’IA pour la revue de code (sécurité, performance, nommage), la documentation et les messages de commit. Je lance toujours l’app, je vérifie les cas limites et je garde un historique Git propre.",
        "Résultat : je livre environ 2x plus vite sur les tâches répétitives, tout en gardant une qualité élevée car l’humain reste l’architecte et le validateur."
      ],
      en: [
        'AI does not replace the developer — it accelerates them. My workflow: I define the architecture and acceptance criteria, AI generates the scaffolding (entities, DTOs, CRUD, Angular components).',
        'Second step: ask AI to generate unit and integration tests, then review every line. If a suggestion is unclear, I ask for an explanation or an alternative.',
        'Third step: use AI for code review (security, performance, naming), documentation and commit messages. I always run the app, check edge cases and keep Git history clean.',
        'Result: I ship about 2x faster on repetitive tasks, while quality stays high because the human remains the architect and validator.'
      ]
    }
  }
];

export const EDUCATION = [
  {
    degree: { fr: "Master en génie logiciel et développement rapide d'applications", en: 'Master in Software Engineering and Rapid Application Development' },
    school: 'ISET Sousse',
    location: { fr: 'Sousse, Tunisie', en: 'Sousse, Tunisia' },
    period: { fr: 'Sept. 2025 — Juil. 2027', en: 'Sep. 2025 — Jul. 2027' },
    current: true
  },
  {
    degree: { fr: 'Master en génie logiciel', en: 'Master in Software Engineering' },
    school: 'Université fédérale de Kazan',
    location: { fr: 'Kazan, Russie', en: 'Kazan, Russia' },
    period: { fr: 'Sept. 2015 — Juil. 2019', en: 'Sep. 2015 — Jul. 2019' }
  },
  {
    degree: { fr: "Licence appliquée en technologies de l'informatique", en: 'Applied Bachelor in Information Technology' },
    school: 'ISET Sfax',
    location: { fr: 'Sfax, Tunisie', en: 'Sfax, Tunisia' },
    period: { fr: 'Sept. 2011 — Juin 2014', en: 'Sep. 2011 — Jun. 2014' }
  }
];

export const CERTIFICATIONS = [
  {
    org: 'Five Points',
    title: { fr: 'Formation professionnelle Développeur Web Java Full Stack (Front-End, algorithmique, Java, POO, Spring Boot, SQL, projet Full Stack Angular + Spring Boot)', en: 'Professional training Java Full Stack Web Developer (Front-End, algorithms, Java, OOP, Spring Boot, SQL, Angular + Spring Boot Full Stack project)' },
    year: '2022 — 2023'
  },
  {
    org: 'Anthropic',
    title: { fr: 'Claude Code 101 et Claude Code in Action', en: 'Claude Code 101 and Claude Code in Action' },
    year: '2026'
  },
  {
    org: 'Sololearn / freeCodeCamp / DataCamp / IBM / Udemy',
    title: { fr: 'HTML/CSS/Bootstrap, Java/Spring Boot, Angular, JavaScript/TypeScript', en: 'HTML/CSS/Bootstrap, Java/Spring Boot, Angular, JavaScript/TypeScript' },
    year: '2024'
  },
  {
    org: 'Google',
    title: { fr: 'Marketing digital', en: 'Digital Marketing' },
    year: '2022'
  },
  {
    org: 'Université fédérale de Kazan',
    title: { fr: 'Langue russe', en: 'Russian language' },
    year: '2016'
  }
];

export const LANGUAGES = [
  { name: { fr: 'Arabe', en: 'Arabic' }, level: { fr: 'Langue maternelle', en: 'Native' } },
  { name: { fr: 'Français', en: 'French' }, level: { fr: 'Courant', en: 'Fluent' } },
  { name: { fr: 'Russe', en: 'Russian' }, level: { fr: 'Courant', en: 'Fluent' } },
  { name: { fr: 'Anglais', en: 'English' }, level: { fr: 'Intermédiaire', en: 'Intermediate' } }
];
