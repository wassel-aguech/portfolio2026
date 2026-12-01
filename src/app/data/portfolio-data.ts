export interface Project {
  title: string;
  desc: string;
  tech: string[];
  emoji: string;
  gradient: string;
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

export const POSTS = [
  { title: 'Spring Boot + Angular: clean full-stack architecture', date: 'Nov 2026', read: '6 min', emoji: '🏗️', tag: 'Architecture' },
  { title: 'Dockerize your Java + Angular app in 10 minutes', date: 'Oct 2026', read: '8 min', emoji: '🐳', tag: 'DevOps' },
  { title: 'How I code 2x faster with AI (without losing quality)', date: 'Sep 2026', read: '5 min', emoji: '🤖', tag: 'AI' }
];
