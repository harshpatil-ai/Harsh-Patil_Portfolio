export type ThemeId =
  | 'royal-purple'
  | 'minimal-luxury'
  | 'futuristic-ai'
  | 'creative-bento'
  | 'corporate';

export interface ThemeMeta {
  id: ThemeId;
  name: string;
  tagline: string;
  description: string;
  paletteSwatches: [string, string, string];
  photoFrameLabel: string;
}

export const THEMES: ThemeMeta[] = [
  {
    id: 'royal-purple',
    name: 'Royal Purple',
    tagline: 'Deep Royal Plum · Vibrant Orange',
    description:
      'Rich purple hero with orbiting tech icons, vibrant orange highlights, and off-white editorial contrast.',
    paletteSwatches: ['#1F0B3F', '#EA580C', '#FAF9FC'],
    photoFrameLabel: 'Orbital Halo Circle',
  },
  {
    id: 'minimal-luxury',
    name: 'Minimal Luxury',
    tagline: 'Ivory · Warm Beige · Editorial Ink',
    description:
      'Gallery-inspired editorial monograph with generous whitespace, serif typography, and calm motion.',
    paletteSwatches: ['#FAF7F2', '#EFE9DF', '#111111'],
    photoFrameLabel: 'Ivory Medallion Circle',
  },
  {
    id: 'futuristic-ai',
    name: 'Futuristic AI',
    tagline: 'Dark Navy · Neon Purple · Cyan',
    description:
      'Next-gen developer aesthetic with dark cyber-grid surfaces, luminous cyan borders, and glowing accents.',
    paletteSwatches: ['#050814', '#22D3EE', '#A855F7'],
    photoFrameLabel: 'Neon Cyber Ring',
  },
  {
    id: 'creative-bento',
    name: 'Creative Bento',
    tagline: 'Asymmetric Grid · Bold Color Tiles',
    description:
      'Dashboard-inspired multi-span Bento architecture pairing bold color tiles with crisp interactive cards.',
    paletteSwatches: ['#F2F4F8', '#2563EB', '#EA580C'],
    photoFrameLabel: 'Ink-Shadow Circle',
  },
  {
    id: 'corporate',
    name: 'Corporate Professional',
    tagline: 'Executive Navy · Crisp White · Blue',
    description:
      'Recruiter-ready structured layout with navy headers, clear scannable tables, and authoritative contrast.',
    paletteSwatches: ['#0F274A', '#2563EB', '#FFFFFF'],
    photoFrameLabel: 'Executive Ring Frame',
  },
];

export const HARSH_PROFILE = {
  fullName: 'Harsh Pramod Patil',
  initials: 'HP',
  brandName: 'HARSH PATIL',
  defaultPhotoUrl:
    '/assets/aistudio/WhatsApp_Image_2026-11-29_at_11.43.10_PM_558e7e18.jpeg',
  headline: 'Aspiring Software Developer',
  role: 'Full Stack Developer',
  animatedTaglineParts: [
    'ASPIRING WEB DEVELOPER',
    'C++ DSA',
    'COMPUTER ENGINEERING STUDENT',
    'PYTHON',
  ],
  location: 'Pune, Maharashtra, India',
  email: 'harshpatil5787@gmail.com',
  phone: '+91 81778 37882',
  languages: ['English', 'Hindi', 'Marathi'],
  shortIntro:
    'B.Tech Computer Engineering student at Dr. D. Y. Patil College of Engineering & Innovation, Pune. Passionate about building reliable full-stack applications with React, TypeScript, Python, Flask, and FastAPI alongside strong C++ problem-solving fundamentals.',
  aboutSummary:
    'I am Harsh Pramod Patil, a B.Tech Computer Engineering undergraduate in Pune focused on Full Stack Development, applied AI tooling, and clean software architecture. With an 8.98/10 first-year CGPA and 9.09 SGPA, I pair academic rigor with practical engineering builds, industry internships, and clear communication across English, Hindi, and Marathi.',
  voiceBioScript:
    'Hello, I am Harsh Pramod Patil, an aspiring software developer and full stack engineering student in Pune, India. Currently pursuing my Bachelor of Technology in Computer Engineering at Dr. D. Y. Patil College of Engineering and Innovation with an 8.98 CGPA and 9.09 SGPA, I build practical software using C++, Python, JavaScript, TypeScript, React, Flask, and FastAPI.',
  social: {
    linkedin: 'https://www.linkedin.com/in/harsh-patil-55a610383/',
    github: 'https://github.com/harshpatil-ai',
    instagram: 'https://www.instagram.com/harsh_p69247/',
    whatsapp: 'https://wa.me/qr/E26Q6DXDHPBXB1',
  },
};

export const EDUCATION_DATA = {
  college: 'Dr. D. Y. Patil College of Engineering & Innovation',
  degree: 'B.Tech Computer Engineering',
  university: 'Savitribai Phule Pune University',
  period: '2025–2029',
  cgpa: '8.98/10',
  sgpa: '9.09',
  location: 'Pune, Maharashtra, India',
  milestones: [
    {
      period: '2025 – 2026',
      title: 'First-Year Engineering Foundation',
      detail:
        'Completed First Year under Savitribai Phule Pune University with 8.98/10 CGPA and 9.09 SGPA, alongside C/C++ proficiency and Business Communication certifications.',
    },
    {
      period: '2026 – 2029',
      title: 'B.Tech Computer Engineering Track',
      detail:
        'Advancing full-stack web engineering (React, TypeScript, Flask, FastAPI), Data Structures & Algorithms, AI specialist training, and software architecture.',
    },
  ],
};

export interface SkillCategory {
  id: 'programming' | 'frontend' | 'backend' | 'core';
  title: string;
  subtitle: string;
  skills: Array<{
    name: string;
    detail: string;
  }>;
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages for systems, scripting & typed apps',
    skills: [
      { name: 'C++', detail: 'OOP, STL, memory & algorithmic problem solving' },
      { name: 'Python', detail: 'Backend APIs, automation & AI workflows' },
      { name: 'JavaScript', detail: 'Modern ES2022+ interactive web logic' },
      { name: 'TypeScript', detail: 'Type-safe frontend & full-stack tooling' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Responsive user interfaces & fast build tooling',
    skills: [
      { name: 'HTML', detail: 'Semantic, accessible document structure' },
      { name: 'CSS', detail: 'Responsive layouts, Tailwind CSS & animations' },
      { name: 'React', detail: 'Modular components, hooks & state patterns' },
      { name: 'Vite', detail: 'Fast development server & production bundling' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend and Tools',
    subtitle: 'API frameworks & collaborative version control',
    skills: [
      { name: 'Flask', detail: 'Lightweight Python web apps & REST endpoints' },
      { name: 'FastAPI', detail: 'High-speed typed Python API services' },
      { name: 'SQLite', detail: 'Relational persistence for transaction & app data' },
      { name: 'Git', detail: 'Branching, commits & clean change history' },
      { name: 'GitHub', detail: 'Open-source hosting & collaborative reviews' },
    ],
  },
  {
    id: 'core',
    title: 'Core Skills',
    subtitle: 'Engineering foundations & teamwork',
    skills: [
      {
        name: 'Data Structures and Algorithms',
        detail: 'Trees, graphs, sorting & complexity analysis',
      },
      {
        name: 'Problem Solving',
        detail: 'Structured decomposition of real-world constraints',
      },
      {
        name: 'Team Collaboration',
        detail: 'Clear communication across English, Hindi & Marathi',
      },
    ],
  },
];

export interface ProjectItem {
  id: string;
  title: string;
  type: string;
  status: 'Concept' | 'Live Application' | 'Concept / Planned Prototype';
  featured: boolean;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  visualKey: 'plantai' | 'financebot' | 'wastewise';
  audioNarration: string;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'plant-ai',
    title: 'Plant AI — Crop Disease Detection',
    type: 'AI-Powered Plant Health & Care App',
    status: 'Live Application',
    featured: true,
    description:
      'A Python and web-based plant health and crop disease detection application designed to help analyze leaf conditions and provide clear plant care guidance.',
    technologies: ['Python', 'React', 'TypeScript', 'FastAPI'],
    githubUrl: 'https://github.com/harshpatil-ai/Plant_Care_AI',
    liveDemoUrl: 'https://harshpatil-ai.github.io/Plant_Care_AI/',
    visualKey: 'plantai',
    audioNarration:
      'Plant AI is a live plant health and crop disease detection application by Harsh Patil, available with both a live GitHub Pages demo and source repository.',
  },
  {
    id: 'personal-finance-advisor-bot',
    title: 'Personal Finance Advisor Bot',
    type: 'Full Stack FinTech Web App',
    status: 'Live Application',
    featured: true,
    description:
      'Web application built with Python Flask REST API, SQLite, and HTML/CSS/JavaScript featuring income and expense tracking, transaction logging, category-wise analytics, budget tracking, and rule-based savings suggestions.',
    technologies: ['Python', 'Flask', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/harshpatil-ai/personal-finance-advisor-bot',
    liveDemoUrl:
      'https://aistudio.google.com/apps/4ae31270-1492-4a37-918e-37fe0b069a32?showAssistant=true&showPreview=true&fullscreenApplet=true',
    visualKey: 'financebot',
    audioNarration:
      'Personal Finance Advisor Bot is a live full-stack web application built with Python, Flask REST API, SQLite, and HTML, CSS, and JavaScript featuring transaction logging, category-wise analytics, budget tracking, and savings suggestions.',
  },
  {
    id: 'wastewise-smart-dustbin',
    title: 'WasteWise — Smart Dustbin',
    type: 'Community Engagement / Waste Management',
    status: 'Concept / Planned Prototype',
    featured: false,
    description:
      'A smart waste-management concept focused on bin-fill monitoring, alerts and encouraging people to keep surrounding areas clean. Interactive web demo live; physical hardware unit is a planned prototype not built yet.',
    technologies: ['IIoT Concept', 'Fill-Level Alerts', 'Community Engagement'],
    liveDemoUrl: 'https://refuse-optimizer.lovable.app',
    visualKey: 'wastewise',
    audioNarration:
      'WasteWise Smart Dustbin is a planned prototype and community waste-management concept with an interactive web demo focused on bin-fill level monitoring, alerts, and cleaner surroundings.',
  },
];

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  credentialDetail: string;
  category: 'AI & GenAI' | 'Engineering & Core' | 'Professional & IP';
  fileUrl?: string;
  downloadName?: string;
  fileType?: 'pdf' | 'image';
  isUserUploaded?: boolean;
}

export const INITIAL_CERTIFICATES: CertificateItem[] = [
  {
    id: 'edvyro-fullstack',
    title: 'Full Stack Development Virtual Internship',
    issuer: 'EdVyro (MSME Registered)',
    credentialDetail: '25 Aug – 6 Oct 2026 · 5-Task Program',
    category: 'Engineering & Core',
    fileUrl:
      '/assets/aistudio/EdVyro-Certificate-Full-Stack-Development-EDV-AUG26TOSEP26-550__1__f3cf3757.pdf',
    downloadName: 'EdVyro_Full_Stack_Internship_Harsh_Patil.pdf',
    fileType: 'pdf',
  },
  {
    id: 'smartbridge-bfsi',
    title: 'AI Specialist — BFSI Virtual Internship',
    issuer: 'SmartBridge + NASSCOM FutureSkills Prime',
    credentialDetail: '24 Aug – 26 Sep 2026 · Virtual Internship',
    category: 'AI & GenAI',
    fileUrl: '/certificates/SmartBridge_NASSCOM_BFSI_AI_Harsh_Patil.pdf',
    downloadName: 'SmartBridge_NASSCOM_BFSI_AI_Harsh_Patil.pdf',
    fileType: 'pdf',
  },
  {
    id: 'thiranex-cpp',
    title: 'C++ Programming Internship',
    issuer: 'Thiranex (MSME Registered)',
    credentialDetail: '21 Jun – 20 Jul 2026 · Internship Achievement',
    category: 'Engineering & Core',
    fileUrl:
      '/assets/aistudio/Thiranex_Certificate_Harsh_Patil_THX-JUN2126-092__1__b6296786.pdf',
    downloadName: 'Thiranex_CPP_Internship_Harsh_Patil.pdf',
    fileType: 'pdf',
  },
  {
    id: 'cisco-modern-ai',
    title: 'Introduction to Modern AI',
    issuer: 'Cisco Networking Academy',
    credentialDetail: 'Issued 15 Sep 2026 · Student Credential',
    category: 'AI & GenAI',
    fileUrl:
      '/assets/aistudio/IntrotoModernAIUpdate20260916-20-3zgi7__1__166fef50.pdf',
    downloadName: 'Cisco_Intro_to_Modern_AI_Harsh_Patil.pdf',
    fileType: 'pdf',
  },
  {
    id: 'adobe-genai',
    title: 'Generative AI Content Creation',
    issuer: 'Adobe, Coursera',
    credentialDetail: 'Issued 01 Nov 2025 · Course Certificate',
    category: 'AI & GenAI',
    fileUrl: '/certificates/Adobe_Generative_AI_Harsh_Patil.pdf',
    downloadName: 'Adobe_Generative_AI_Harsh_Patil.pdf',
    fileType: 'pdf',
  },
  {
    id: 'nptel-ip',
    title: 'Managing Intellectual Property in Universities',
    issuer: 'NPTEL, IIT Madras',
    credentialDetail: 'Elite · 71% Score',
    category: 'Professional & IP',
    fileUrl: '/certificates/NPTEL_Managing_IP_Harsh_Patil.pdf',
    downloadName: 'NPTEL_Managing_IP_Harsh_Patil.pdf',
    fileType: 'pdf',
  },
  {
    id: 'imarticus-cpp',
    title: 'C & C++ Programming',
    issuer: 'Imarticus Learning',
    credentialDetail: 'Grade A · Issued 08 May 2026',
    category: 'Engineering & Core',
    fileUrl: '/certificates/Imarticus_C_CPP_Harsh_Patil.pdf',
    downloadName: 'Imarticus_C_CPP_Harsh_Patil.pdf',
    fileType: 'pdf',
  },
  {
    id: 'mycaptain-cpp',
    title: 'C & C++ Industry Skills Achievement',
    issuer: 'MyCaptain',
    credentialDetail: 'Issued 08 May 2026 · Achievement Certificate',
    category: 'Engineering & Core',
    fileUrl:
      '/assets/aistudio/1778235288-mycaptain_completion_certificate_patil_harsh_pramod__1__4fcc6514.pdf',
    downloadName: 'MyCaptain_C_CPP_Harsh_Patil.pdf',
    fileType: 'pdf',
  },
  {
    id: 'imarticus-comm',
    title: 'Business Communication',
    issuer: 'Imarticus Learning',
    credentialDetail: 'Grade A+ · Issued 21 Jan 2026',
    category: 'Professional & IP',
    fileUrl: '/certificates/Imarticus_Business_Communication_Harsh_Patil.pdf',
    downloadName: 'Imarticus_Business_Communication_Harsh_Patil.pdf',
    fileType: 'pdf',
  },
  {
    id: 'pms-robotics',
    title: 'Industrial Automation and Robotics with IIoT',
    issuer: 'PMS Robotics Research Center, Pune',
    credentialDetail: '11–13 May 2026 · 3-Day Hands-On Training · UDYAM-MH-26-63666',
    category: 'Engineering & Core',
    fileUrl: '/assets/aistudio/IMG_20261120_144359_1.jpg__1__6a94cd01.jpeg',
    downloadName: 'PMS_Robotics_IIoT_Harsh_Patil.jpeg',
    fileType: 'image',
  },
];

export interface AchievementItem {
  id: string;
  title: string;
  metric: string;
  context: string;
}

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    id: 'ach-cgpa',
    title: 'First-Year Academic Distinction',
    metric: '8.98 CGPA · 9.09 SGPA',
    context:
      'Consistent high academic standing in B.Tech Computer Engineering under Savitribai Phule Pune University.',
  },
  {
    id: 'ach-edvyro',
    title: 'Full Stack Development Internship',
    metric: 'EdVyro · 5 Tasks Completed',
    context:
      'Completed 5 industry-aligned full-stack tasks (responsive UI, REST APIs, secure integration, and capstone) with 85–95/100 scores.',
  },
  {
    id: 'ach-nptel',
    title: 'NPTEL Elite Certification — IIT Madras',
    metric: '71% Elite',
    context:
      'Awarded Elite standing in Managing Intellectual Property in Universities.',
  },
  {
    id: 'ach-bfsi',
    title: 'AI Specialist — BFSI & Modern AI',
    metric: 'SmartBridge · Cisco · Adobe',
    context:
      'Completed virtual internship training in BFSI AI workflows alongside Cisco Networking Academy and Adobe Generative AI credentials.',
  },
  {
    id: 'ach-proficiency',
    title: 'C/C++ & Communication Distinctions',
    metric: 'Grade A+ · Grade A · Thiranex',
    context:
      'Earned Grade A+ in Business Communication, Grade A in C/C++ Programming (Imarticus), and completed a C++ internship at Thiranex.',
  },
  {
    id: 'ach-live-app',
    title: 'Live Full-Stack Project Deployment',
    metric: 'Personal Finance Bot',
    context:
      'Built and published a working Python + Flask personal finance dashboard with live demo and public GitHub repository.',
  },
];

export const CODING_JOURNEY_DATA = {
  githubHandle: 'harshpatil-ai',
  githubUrl: 'https://github.com/harshpatil-ai',
  repositories: [
    {
      name: 'Plant_Care_AI',
      stack: 'Python · React · TypeScript · FastAPI',
      summary:
        'Leaf condition diagnostics and plant health care guidance with GitHub Pages live deployment.',
      url: 'https://github.com/harshpatil-ai/Plant_Care_AI',
      demoUrl: 'https://harshpatil-ai.github.io/Plant_Care_AI/',
    },
    {
      name: 'personal-finance-advisor-bot',
      stack: 'Python · Flask · SQLite · JavaScript',
      summary:
        'Full-stack personal finance ledger with category analytics, budget limits, and savings rules.',
      url: 'https://github.com/harshpatil-ai/personal-finance-advisor-bot',
    },
  ],
  timeline: [
    {
      phase: 'Nov 2025 – Jan 2026',
      title: 'Generative AI & Business Communication Foundations',
      detail:
        'Completed Adobe Generative AI Content Creation on Coursera and achieved Grade A+ in Business Communication at Imarticus Learning.',
    },
    {
      phase: 'May 2026',
      title: 'C/C++ Systems & IIoT Hands-On Robotics',
      detail:
        'Earned Grade A in C & C++ Programming (Imarticus & MyCaptain) and completed hands-on Industrial Automation & Robotics with IIoT training at PMS Robotics Research Center, Pune.',
    },
    {
      phase: 'Jun – Oct 2026',
      title: 'Internships in C++, Full Stack & BFSI AI',
      detail:
        'Completed Thiranex C++ Programming Internship, SmartBridge + NASSCOM BFSI AI Specialist Internship, Cisco Modern AI, and EdVyro 5-task Full Stack Virtual Internship.',
    },
    {
      phase: '2026 Onward',
      title: 'Live Full-Stack & Applied AI Engineering',
      detail:
        'Building and publishing production web applications on GitHub using React, TypeScript, Python, Flask, FastAPI, and SQLite alongside B.Tech Computer Engineering coursework.',
    },
  ],
};
