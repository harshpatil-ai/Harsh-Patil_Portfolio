export const HARSH_PROFILE = {
  fullName: 'Harsh Pramod Patil',
  initials: 'HP',
  brandName: 'Harsh Pramod Patil',
  headline: 'Aspiring Software Developer',
  role: 'Full Stack Developer',
  profilePhotoUrl:
    '/assets/aistudio/WhatsApp_Image_2026-11-29_at_11.43.10_PM_558e7e18.jpeg',
  resumeUrl: '/Harsh_Patil_Resume.pdf',
  resumeFilename: 'Harsh_Patil_Resume.pdf',
  location: 'Pune, Maharashtra, India',
  email: 'harshpatil5787@gmail.com',
  phone: '+91 81778 37882',
  languages: ['English', 'Hindi', 'Marathi'],
  shortIntro:
    'B.Tech Computer Engineering student at Dr. D. Y. Patil College of Engineering & Innovation, Pune under Savitribai Phule Pune University. Focused on building reliable full-stack applications with React, TypeScript, Python, Flask, and FastAPI alongside structured C++ problem-solving fundamentals.',
  aboutSummary:
    'I am Harsh Pramod Patil, a Second-Year (SY) B.Tech Computer Engineering undergraduate in Pune dedicated to Full Stack Web Development, applied AI workflows, and disciplined software architecture. Backed by a 9.2/10 CGPA and 9.7 SGPA in Second Year under Savitribai Phule Pune University, I combine strong academic foundations with practical engineering builds, verified industry internships, and clear professional communication across English, Hindi, and Marathi.',
  careerInterests: [
    {
      title: 'Full-Stack Web Architecture',
      detail:
        'Designing modular React and TypeScript frontends connected to structured Python Flask and FastAPI REST APIs with SQLite/relational data stores.',
    },
    {
      title: 'Applied AI Engineering',
      detail:
        'Integrating computer vision diagnostics, BFSI AI workflows, and generative tooling into clear user-facing web applications.',
    },
    {
      title: 'Systems & Algorithmic Problem Solving',
      detail:
        'Strengthening C++ Object-Oriented Programming, Standard Template Library mastery, and Data Structures & Algorithms.',
    },
    {
      title: 'Industrial Automation & IIoT Prototypes',
      detail:
        'Exploring smart campus automation and sensor telemetry concepts grounded in hands-on robotics training.',
    },
  ],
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
  cgpa: '9.2/10',
  sgpa: '9.7',
  location: 'Pune, Maharashtra, India',
  milestones: [
    {
      period: '2025 – 2026',
      title: 'First-Year Engineering Foundation',
      detail:
        'Completed First Year under Savitribai Phule Pune University with strong C/C++ programming fundamentals and Grade A+ Business Communication certifications.',
    },
    {
      period: '2026 – 2027 (SY Result)',
      title: 'Second-Year Computer Engineering — 9.2 CGPA · 9.7 SGPA',
      detail:
        'Achieved 9.7 SGPA and 9.2/10 cumulative CGPA in Second Year (SY) B.Tech Computer Engineering alongside full-stack web engineering and applied AI internships.',
    },
  ],
};

export interface SkillCategory {
  id: 'programming' | 'frontend' | 'backend' | 'tools' | 'core';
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
    title: 'Programming Languages',
    subtitle: 'Core languages for systems, scripting & typed applications',
    skills: [
      { name: 'C++', detail: 'OOP, STL containers, memory & algorithmic problem solving' },
      { name: 'Python', detail: 'Backend APIs, scripting & applied AI workflows' },
      { name: 'JavaScript', detail: 'Modern ES2022+ interactive client applications' },
      { name: 'TypeScript', detail: 'Type-safe frontend & full-stack engineering' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Technologies',
    subtitle: 'Responsive corporate interfaces & modern component architecture',
    skills: [
      { name: 'React', detail: 'Modular UI components, hooks & React Router SPAs' },
      { name: 'HTML5', detail: 'Semantic, accessible document & landmark markup' },
      { name: 'CSS3 / Tailwind CSS', detail: 'Responsive grid layouts & design systems' },
      { name: 'Framer Motion', detail: 'Smooth page transitions & scroll-driven motion' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Technologies',
    subtitle: 'RESTful Python web services & structured persistence',
    skills: [
      { name: 'Flask', detail: 'Lightweight Python web applications & REST endpoints' },
      { name: 'FastAPI', detail: 'High-speed typed Python API services' },
      { name: 'SQLite', detail: 'Relational storage for transaction & app records' },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    subtitle: 'Build tooling, repositories & modern engineering workflow',
    skills: [
      { name: 'Vite', detail: 'Fast local development server & optimized builds' },
      { name: 'Git', detail: 'Branching, clean commit history & version control' },
      { name: 'GitHub', detail: 'Public repository management & GitHub Pages hosting' },
      { name: 'VS Code', detail: 'Primary IDE with TypeScript, Python & C++ extensions' },
    ],
  },
  {
    id: 'core',
    title: 'Core Computer Science',
    subtitle: 'Foundational engineering reasoning & team execution',
    skills: [
      {
        name: 'Data Structures & Algorithms',
        detail: 'Arrays, linked lists, trees, graphs, sorting & complexity analysis',
      },
      {
        name: 'Object-Oriented Programming',
        detail: 'Modular class hierarchies, encapsulation & reusable abstractions',
      },
      {
        name: 'Problem Solving',
        detail: 'Structured decomposition of practical engineering constraints',
      },
      {
        name: 'Team Collaboration',
        detail: 'Clear written and spoken communication in English, Hindi & Marathi',
      },
    ],
  },
];

export interface ProjectItem {
  id: string;
  title: string;
  type: string;
  status: 'Live Application' | 'Concept / Planned Prototype';
  featured: boolean;
  description: string;
  architectureSummary: string;
  technologies: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  imageUrl: string;
  imageAlt: string;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'plant-ai',
    title: 'Plant AI — Crop Disease Detection',
    type: 'AI-Powered Plant Health & Care Application',
    status: 'Live Application',
    featured: true,
    description:
      'A Python and web-based plant health and crop disease detection application designed to analyze leaf conditions and provide clear, actionable plant care guidance.',
    architectureSummary:
      'Combines a React + TypeScript interface deployed on GitHub Pages with FastAPI/Python diagnostic logic for leaf condition classification and structured care recommendations.',
    technologies: ['Python', 'React', 'TypeScript', 'FastAPI'],
    githubUrl: 'https://github.com/harshpatil-ai/Plant_Care_AI',
    liveDemoUrl: 'https://harshpatil-ai.github.io/Plant_Care_AI/',
    imageUrl: '/src/assets/images/project_plant_ai_corp_1796390442706.jpg',
    imageAlt: 'Plant AI leaf health diagnostic dashboard mockup on desktop display',
  },
  {
    id: 'personal-finance-advisor-bot',
    title: 'Personal Finance Advisor Bot',
    type: 'Full Stack FinTech Web Application',
    status: 'Live Application',
    featured: true,
    description:
      'Web application built with Python Flask REST API, SQLite, and HTML/CSS/JavaScript featuring income and expense tracking, transaction logging, category-wise analytics, budget tracking, and rule-based savings suggestions.',
    architectureSummary:
      'RESTful Flask backend exposing ledger endpoints backed by SQLite relational tables, paired with an interactive financial analytics interface.',
    technologies: ['Python', 'Flask', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/harshpatil-ai/personal-finance-advisor-bot',
    liveDemoUrl:
      'https://aistudio.google.com/apps/4ae31270-1492-4a37-918e-37fe0b069a32?showAssistant=true&showPreview=true&fullscreenApplet=true',
    imageUrl: '/src/assets/images/project_finance_bot_corp_1796390444280.jpg',
    imageAlt: 'Personal Finance Advisor Bot analytics dashboard showing income and expense breakdown',
  },
  {
    id: 'wastewise-smart-dustbin',
    title: 'WasteWise — Smart Dustbin',
    type: 'Community Engagement / Waste Management',
    status: 'Concept / Planned Prototype',
    featured: true,
    description:
      'A smart waste-management concept focused on bin-fill monitoring, alerts, and encouraging cleaner campus surroundings. Interactive web demo live; physical hardware unit is a planned prototype not built yet.',
    architectureSummary:
      'Interactive web concept interface illustrating bin fill-level telemetry zones and threshold alerts; hardware sensor assembly remains a planned prototype.',
    technologies: ['IIoT Concept', 'Fill-Level Alerts', 'Web Demo'],
    liveDemoUrl: 'https://refuse-optimizer.lovable.app',
    imageUrl: '/src/assets/images/project_wastewise_corp_1796390443281.jpg',
    imageAlt: 'WasteWise Smart Dustbin monitoring UI concept on tablet display',
  },
];

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  credentialDetail: string;
  category: 'AI & GenAI' | 'Engineering & Core' | 'Professional & IP';
  fileUrl: string;
  downloadName: string;
  fileType: 'pdf' | 'image';
  rotateDeg?: number;
}

export const CERTIFICATES_DATA: CertificateItem[] = [
  {
    id: 'edvyro-fullstack',
    title: 'Full Stack Development Virtual Internship',
    issuer: 'EdVyro (MSME Registered)',
    credentialDetail: '25 Aug – 6 Oct 2026 · 5-Task Program (EDV-AUG26TOSEP26-550)',
    category: 'Engineering & Core',
    fileUrl:
      '/assets/aistudio/EdVyro-Certificate-Full-Stack-Development-EDV-AUG26TOSEP26-550__1__f3cf3757.pdf',
    downloadName: 'EdVyro_FullStack_Internship_Harsh_Patil.pdf',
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
    credentialDetail: '21 Jun – 20 Jul 2026 · THX-JUN2126-092',
    category: 'Engineering & Core',
    fileUrl:
      '/assets/aistudio/Thiranex_Certificate_Harsh_Patil_THX-JUN2126-092__1__b6296786.pdf',
    downloadName: 'Thiranex_Cpp_Internship_Harsh_Patil.pdf',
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
    downloadName: 'Cisco_Introduction_to_Modern_AI_Harsh_Patil.pdf',
    fileType: 'pdf',
  },
  {
    id: 'adobe-genai',
    title: 'Generative AI Content Creation',
    issuer: 'Adobe, Coursera',
    credentialDetail: 'Issued 01 Nov 2025 · Verified Course Certificate',
    category: 'AI & GenAI',
    fileUrl: '/certificates/Adobe_Generative_AI_Harsh_Patil.pdf',
    downloadName: 'Adobe_Generative_AI_Harsh_Patil.pdf',
    fileType: 'pdf',
  },
  {
    id: 'nptel-ip',
    title: 'Managing Intellectual Property in Universities',
    issuer: 'NPTEL, IIT Madras',
    credentialDetail: 'Elite · 71% Consolidated Score',
    category: 'Professional & IP',
    fileUrl: '/certificates/NPTEL_Managing_IP_Harsh_Patil.pdf',
    downloadName: 'NPTEL_Managing_IP_Harsh_Patil.pdf',
    fileType: 'pdf',
  },
  {
    id: 'ecell-iitb-illuminate',
    title: 'Illuminate Entrepreneurship Bootcamp',
    issuer: 'E-Cell, IIT Bombay',
    credentialDetail:
      'Certificate of Appreciation · 19 Sep (DYPCOEI) · Participant ID: 38344316',
    category: 'Professional & IP',
    fileUrl: '/assets/aistudio/Harsh_Pramod_Patil_Participant_38344316.pdf',
    downloadName: 'ECell_IIT_Bombay_Illuminate_Bootcamp_Harsh_Patil.pdf',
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
    downloadName: 'MyCaptain_CPP_Achievement_Harsh_Patil.pdf',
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
    fileUrl: '/certificates/PMS_Robotics_IIoT_Harsh_Patil.jpeg',
    downloadName: 'PMS_Robotics_IIoT_Harsh_Patil.jpeg',
    fileType: 'image',
    rotateDeg: -90,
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
    title: 'Second-Year (SY) Academic Distinction',
    metric: '9.2 CGPA · 9.7 SGPA',
    context:
      'Achieved 9.7 SGPA and 9.2/10 cumulative CGPA in Second-Year (SY) B.Tech Computer Engineering under Savitribai Phule Pune University.',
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
    metric: '71% Elite Standing',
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
    metric: 'Plant AI & Finance Bot',
    context:
      'Built and published live full-stack web applications with public GitHub repositories and interactive web demos.',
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
      title: 'Live Full-Stack Engineering & DYPCOEI Mentorship',
      detail:
        'Building production-grade React, TypeScript, Flask, and FastAPI web applications alongside B.Tech Computer Engineering coursework in Pune.',
    },
  ],
};

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  mode: string;
  highlights: string[];
  certificateId: string;
}

export const INTERNSHIPS_EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'exp-edvyro',
    role: 'Full Stack Development Virtual Intern',
    organization: 'EdVyro (MSME Registered)',
    period: '25 Aug – 6 Oct 2026',
    mode: 'Virtual Internship · 5-Task Program',
    highlights: [
      'Completed 5 structured engineering tasks spanning responsive UI, REST API integration, secure data handling, and final capstone delivery.',
      'Evaluated at 85–95/100 scores across program deliverables.',
    ],
    certificateId: 'edvyro-fullstack',
  },
  {
    id: 'exp-smartbridge',
    role: 'AI Specialist — BFSI Virtual Intern',
    organization: 'SmartBridge + NASSCOM FutureSkills Prime',
    period: '24 Aug – 26 Sep 2026',
    mode: 'Virtual Internship',
    highlights: [
      'Completed applied artificial intelligence workflows tailored for Banking, Financial Services, and Insurance (BFSI) domains.',
      'Certified jointly under SmartBridge and NASSCOM FutureSkills Prime.',
    ],
    certificateId: 'smartbridge-bfsi',
  },
  {
    id: 'exp-thiranex',
    role: 'C++ Programming Intern',
    organization: 'Thiranex (MSME Registered)',
    period: '21 Jun – 20 Jul 2026',
    mode: 'Virtual Internship · THX-JUN2126-092',
    highlights: [
      'Applied C++ object-oriented programming, STL containers, and structured problem-solving exercises.',
      'Awarded Internship Achievement recognition upon completion.',
    ],
    certificateId: 'thiranex-cpp',
  },
  {
    id: 'exp-pms',
    role: 'Industrial Automation & Robotics with IIoT Trainee',
    organization: 'PMS Robotics Research Center, Pune',
    period: '11–13 May 2026',
    mode: '3-Day Hands-On Training · UDYAM-MH-26-63666',
    highlights: [
      'Completed intensive hands-on training covering industrial automation fundamentals, robotics workflows, and IIoT integration.',
    ],
    certificateId: 'pms-robotics',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Project Screenshots' | 'Certificates' | 'Portfolio Visuals';
  mediaType: 'image' | 'pdf';
  src: string;
  rotateDeg?: number;
  externalUrl?: string;
  downloadName?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  ...PROJECTS_DATA.map((proj) => ({
    id: `gallery-${proj.id}`,
    title: proj.title,
    subtitle: `${proj.type} · ${proj.status}`,
    category: 'Project Screenshots' as const,
    mediaType: 'image' as const,
    src: proj.imageUrl,
    externalUrl: proj.liveDemoUrl || proj.githubUrl,
  })),
  {
    id: 'gallery-workspace',
    title: 'Software Engineering Workspace',
    subtitle: 'Full-Stack Development & Algorithm Study Setup · Pune',
    category: 'Portfolio Visuals',
    mediaType: 'image',
    src: '/src/assets/images/gallery_engineering_workspace_1796390443737.jpg',
  },
  {
    id: 'gallery-portrait',
    title: 'Corporate Executive Profile Portrait',
    subtitle: 'Harsh Pramod Patil · B.Tech Computer Engineering',
    category: 'Portfolio Visuals',
    mediaType: 'image',
    src: HARSH_PROFILE.profilePhotoUrl,
  },
  ...CERTIFICATES_DATA.map((cert) => ({
    id: `gallery-cert-${cert.id}`,
    title: cert.title,
    subtitle: `${cert.issuer} · ${cert.credentialDetail}`,
    category: 'Certificates' as const,
    mediaType: cert.fileType,
    src: cert.fileUrl,
    rotateDeg: cert.rotateDeg,
    downloadName: cert.downloadName,
  })),
];
