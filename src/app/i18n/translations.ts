import { Locale } from './locale';

export interface UiStrings {
  meta: { title: string; description: string };
  nav: {
    about: string;
    skills: string;
    experience: string;
    projects: string;
    education: string;
    contact: string;
    contactCta: string;
    language: string;
    menu: string;
    close: string;
  };
  hero: {
    available: string;
    greeting: string;
    intro: string;
    viewProjects: string;
    contactMe: string;
    downloadCv: string;
  };
  about: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    p1: string;
    p2: string;
    whatIDo: string;
    frontend: string;
    frontendDesc: string;
    backend: string;
    backendDesc: string;
    devops: string;
    devopsDesc: string;
    teaching: string;
    teachingDesc: string;
    downloadCv: string;
  };
  skills: { eyebrow: string; title: string; titleAccent: string; subtitle: string };
  experience: { eyebrow: string; title: string; titleAccent: string; subtitle: string };
  projects: { eyebrow: string; title: string; titleAccent: string; subtitle: string };
  blog: { eyebrow: string; title: string; titleAccent: string; subtitle: string; readArticle: string };
  article: {
    backToArticles: string;
    backToHome: string;
    notFoundTitle: string;
    notFoundText: string;
    otherArticles: string;
    share: string;
    copyLink: string;
    copied: string;
    backToTop: string;
  };
  education: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    educationTitle: string;
    certificationsTitle: string;
    languagesTitle: string;
    current: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    subjectPlaceholder: string;
    messagePlaceholder: string;
    send: string;
    mailNote: string;
    contactInfo: string;
    services: string;
    servicesList: string;
  };
  footer: { rights: string; backToTop: string };
}

export const UI: Record<Locale, UiStrings> = {
  fr: {
    meta: {
      title: 'Wassel Aguech | Développeur Web Full Stack',
      description:
        'Portfolio de Wassel Aguech, développeur web full stack spécialisé en Java, Spring Boot et Angular. Basé à Sousse, Tunisie.'
    },
    nav: {
      about: 'À propos',
      skills: 'Compétences',
      experience: 'Parcours',
      projects: 'Projets',
      education: 'Formation',
      contact: 'Contact',
      contactCta: 'Me contacter',
      language: 'Changer la langue',
      menu: 'Ouvrir le menu',
      close: 'Fermer le menu'
    },
    hero: {
      available: "Recherche un stage de fin d'études (PFE)",
      greeting: 'Bonjour, je suis',
      intro:
        "Je conçois des API REST sécurisées et des applications web complètes, de la base de données à l'interface.",
      viewProjects: 'Voir mes projets',
      contactMe: 'Me contacter',
      downloadCv: 'Télécharger mon CV'
    },
    about: {
      eyebrow: 'À propos',
      title: 'Développeur',
      titleAccent: 'full stack',
      p1:
        "Je suis Wassel Aguech, développeur web full stack basé à Sousse. Je travaille principalement avec Java, Spring Boot et Angular, et je conçois des API REST sécurisées avec Spring Security.",
      p2:
        "J'ai également enseigné le développement web, ce qui m'a appris à expliquer des notions techniques complexes et à accompagner des projets du début à la livraison. Je m'intéresse à Docker et au développement assisté par IA.",
      whatIDo: 'Ce que je fais',
      frontend: 'Front-end',
      frontendDesc: 'Angular, TypeScript, HTML5, CSS3 et Bootstrap, avec des interfaces responsives.',
      backend: 'Back-end',
      backendDesc: 'Spring Boot, Spring Security, API REST et WebSocket, connectés à SQL et NoSQL.',
      devops: 'DevOps',
      devopsDesc: 'Docker, Git et GitHub pour livrer et maintenir les applications.',
      teaching: 'Formation',
      teachingDesc: 'Animation de formations en développement web et encadrement de projets full stack.',
      downloadCv: 'Télécharger mon CV'
    },
    skills: {
      eyebrow: 'Compétences',
      title: 'Compétences',
      titleAccent: 'techniques',
      subtitle: "Les technologies que j'utilise au quotidien."
    },
    experience: {
      eyebrow: 'Expérience',
      title: 'Parcours',
      titleAccent: 'professionnel',
      subtitle: 'Formation, stages et expériences en développement web.'
    },
    projects: {
      eyebrow: 'Projets',
      title: 'Projets',
      titleAccent: 'sélectionnés',
      subtitle: 'Trois projets représentatifs de mon travail full stack et front-end.'
    },
    blog: {
      eyebrow: 'Blog',
      title: 'Derniers',
      titleAccent: 'articles',
      subtitle: "Je partage ce que j'apprends sur Java, Angular & l'IA.",
      readArticle: 'Lire l\'article →'
    },
    article: {
      backToArticles: '← Retour aux articles',
      backToHome: "← Retour à l'accueil",
      notFoundTitle: 'Article introuvable',
      notFoundText: "Cet article n'existe pas ou a été déplacé.",
      otherArticles: 'Autres articles',
      share: 'Partager :',
      copyLink: 'Copier le lien',
      copied: 'Lien copié !',
      backToTop: 'Haut'
    },
    education: {
      eyebrow: 'Formation',
      title: 'Formation et',
      titleAccent: 'certifications',
      subtitle: 'Mon parcours académique, mes certifications et les langues que je pratique.',
      educationTitle: 'Diplômes',
      certificationsTitle: 'Certifications',
      languagesTitle: 'Langues',
      current: 'En cours'
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Travaillons',
      titleAccent: 'ensemble',
      subtitle:
        "Disponible pour un stage de fin d'études, une collaboration ou une opportunité full stack.",
      namePlaceholder: 'Votre nom *',
      emailPlaceholder: 'Votre email *',
      subjectPlaceholder: 'Sujet (par exemple, stage PFE)',
      messagePlaceholder: 'Votre message...',
      send: 'Envoyer le message',
      mailNote: "Votre client mail va s'ouvrir. Vous pouvez aussi écrire directement à",
      contactInfo: 'Coordonnées',
      services: 'Ce que je peux faire',
      servicesList:
        'Applications web, API REST, interfaces Angular, back-end Spring Boot, Docker et formation.'
    },
    footer: {
      rights: 'Tous droits réservés.',
      backToTop: 'Retour en haut'
    }
  },
  en: {
    meta: {
      title: 'Wassel Aguech | Full Stack Web Developer',
      description:
        'Portfolio of Wassel Aguech, full stack web developer specialized in Java, Spring Boot and Angular. Based in Sousse, Tunisia.'
    },
    nav: {
      about: 'About',
      skills: 'Skills',
      experience: 'Experience',
      projects: 'Projects',
      education: 'Education',
      contact: 'Contact',
      contactCta: 'Get in touch',
      language: 'Change language',
      menu: 'Open menu',
      close: 'Close menu'
    },
    hero: {
      available: 'Looking for a final-year internship (PFE)',
      greeting: "Hello, I'm",
      intro:
        'I build secure REST APIs and complete web applications, from the database to the interface.',
      viewProjects: 'View my projects',
      contactMe: 'Contact me',
      downloadCv: 'Download my CV'
    },
    about: {
      eyebrow: 'About',
      title: 'Full stack',
      titleAccent: 'developer',
      p1:
        "I'm Wassel Aguech, a full stack web developer based in Sousse. I mainly work with Java, Spring Boot and Angular, and I build secure REST APIs with Spring Security.",
      p2:
        "I have also taught web development, which taught me to explain complex technical concepts and guide projects from start to delivery. I'm interested in Docker and AI-assisted development.",
      whatIDo: 'What I do',
      frontend: 'Front-end',
      frontendDesc: 'Angular, TypeScript, HTML5, CSS3 and Bootstrap, with responsive interfaces.',
      backend: 'Back-end',
      backendDesc: 'Spring Boot, Spring Security, REST APIs and WebSocket, connected to SQL and NoSQL.',
      devops: 'DevOps',
      devopsDesc: 'Docker, Git and GitHub to ship and maintain applications.',
      teaching: 'Teaching',
      teachingDesc: 'Web development training and full stack project mentoring.',
      downloadCv: 'Download my CV'
    },
    skills: {
      eyebrow: 'Skills',
      title: 'Technical',
      titleAccent: 'skills',
      subtitle: 'The technologies I use every day.'
    },
    experience: {
      eyebrow: 'Experience',
      title: 'Professional',
      titleAccent: 'experience',
      subtitle: 'Training, internships and web development experience.'
    },
    projects: {
      eyebrow: 'Projects',
      title: 'Selected',
      titleAccent: 'projects',
      subtitle: 'Three projects that represent my full stack and front-end work.'
    },
    blog: {
      eyebrow: 'Blog',
      title: 'Latest',
      titleAccent: 'articles',
      subtitle: 'I share what I learn about Java, Angular & AI.',
      readArticle: 'Read article →'
    },
    article: {
      backToArticles: '← Back to articles',
      backToHome: '← Back to home',
      notFoundTitle: 'Article not found',
      notFoundText: 'This article does not exist or has been moved.',
      otherArticles: 'Other articles',
      share: 'Share:',
      copyLink: 'Copy link',
      copied: 'Link copied!',
      backToTop: 'Top'
    },
    education: {
      eyebrow: 'Education',
      title: 'Education and',
      titleAccent: 'certifications',
      subtitle: 'My academic background, certifications and the languages I speak.',
      educationTitle: 'Degrees',
      certificationsTitle: 'Certifications',
      languagesTitle: 'Languages',
      current: 'In progress'
    },
    contact: {
      eyebrow: 'Contact',
      title: "Let's work",
      titleAccent: 'together',
      subtitle:
        'Available for a final-year internship, a collaboration or a full stack opportunity.',
      namePlaceholder: 'Your name *',
      emailPlaceholder: 'Your email *',
      subjectPlaceholder: 'Subject (for example, PFE internship)',
      messagePlaceholder: 'Your message...',
      send: 'Send message',
      mailNote: 'Your mail client will open. You can also write directly to',
      contactInfo: 'Contact details',
      services: 'What I can do',
      servicesList:
        'Web applications, REST APIs, Angular interfaces, Spring Boot back ends, Docker and training.'
    },
    footer: {
      rights: 'All rights reserved.',
      backToTop: 'Back to top'
    }
  }
};
