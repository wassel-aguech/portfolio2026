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
    title: 'E-Commerce Platform',
    desc: 'Full-stack shop with Spring Boot REST API, JWT auth, Stripe payments and Angular storefront. Dockerized with CI/CD.',
    tech: ['Spring Boot', 'Angular', 'PostgreSQL', 'Docker'],
    emoji: '🛒',
    gradient: 'linear-gradient(135deg,#00e5a0,#00b8ff)',
    github: 'https://github.com/wassel-aguech',
    demo: '#',
    category: 'Full-Stack'
  },
  {
    title: 'TaskFlow AI Assistant',
    desc: 'AI-assisted productivity app: Angular frontend + Spring AI backend, vector search, chat + task automation.',
    tech: ['Angular', 'Spring AI', 'OpenAI', 'Redis'],
    emoji: '🤖',
    gradient: 'linear-gradient(135deg,#a78bfa,#00b8ff)',
    github: 'https://github.com/wassel-aguech',
    demo: '#',
    category: 'AI'
  },
  {
    title: 'Banking Dashboard',
    desc: 'Secure banking admin with role-based access, charts, PDF reports, microservices & Kubernetes ready.',
    tech: ['Java', 'Spring Security', 'Angular', 'MySQL'],
    emoji: '🏦',
    gradient: 'linear-gradient(135deg,#ff9f43,#ff5e7a)',
    github: 'https://github.com/wassel-aguech',
    demo: '#',
    category: 'Full-Stack'
  },
  {
    title: 'DevOps Monitor',
    desc: 'Docker container monitoring with real-time logs, alerts and Angular dashboard. Prometheus + Grafana.',
    tech: ['Docker', 'Angular', 'Spring Boot', 'Prometheus'],
    emoji: '🐳',
    gradient: 'linear-gradient(135deg,#00b8ff,#004cff)',
    github: 'https://github.com/wassel-aguech',
    demo: '#',
    category: 'DevOps'
  },
  {
    title: 'Restaurant Booking',
    desc: 'Table reservation PWA with calendar, QR check-in, multilingual FR/AR/EN and push notifications.',
    tech: ['Angular', 'Firebase', 'PWA', 'TypeScript'],
    emoji: '🍽️',
    gradient: 'linear-gradient(135deg,#00e5a0,#a3e635)',
    github: 'https://github.com/wassel-aguech',
    demo: '#',
    category: 'Frontend'
  },
  {
    title: 'Portfolio API',
    desc: 'Headless CMS + REST API for portfolio content, contact messages and blog with Spring Boot + Swagger.',
    tech: ['Spring Boot', 'MongoDB', 'Swagger', 'JWT'],
    emoji: '⚡',
    gradient: 'linear-gradient(135deg,#f472b6,#a78bfa)',
    github: 'https://github.com/wassel-aguech',
    demo: '#',
    category: 'Backend'
  }
];

export const SKILLS = [
  { name: 'Java / Spring Boot', level: 90, icon: '☕' },
  { name: 'Angular / TypeScript', level: 88, icon: '🅰️' },
  { name: 'HTML / CSS / JS', level: 92, icon: '🎨' },
  { name: 'PostgreSQL / MySQL', level: 82, icon: '🗄️' },
  { name: 'Docker / CI-CD', level: 80, icon: '🐳' },
  { name: 'Git / GitHub', level: 90, icon: '🌿' },
  { name: 'REST / Microservices', level: 85, icon: '🔗' },
  { name: 'AI-Assisted Dev', level: 87, icon: '🤖' }
];

export const EXPERIENCE = [
  {
    role: 'Full-Stack Developer — Freelance',
    period: '2024 — Present',
    desc: 'Building SaaS, e-commerce and dashboards for clients with Angular + Spring Boot. Docker deployments, AI-assisted delivery 2x faster.',
    tags: ['Angular', 'Spring Boot', 'Docker']
  },
  {
    role: 'Java Backend Developer — Internship',
    period: '2023 — 2024',
    desc: 'Developed REST microservices, JWT security, JPA/Hibernate optimization, unit tests with JUnit + Mockito.',
    tags: ['Java', 'Spring Security', 'JUnit']
  },
  {
    role: 'Frontend Developer — Projects',
    period: '2022 — 2023',
    desc: 'Built 15+ responsive UIs, PWA, RxJS state management, Figma to Angular pixel-perfect integration.',
    tags: ['TypeScript', 'RxJS', 'Figma']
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
