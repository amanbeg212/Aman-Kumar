export type SkillCategory =
  | 'All'
  | 'Frontend'
  | 'Backend'
  | 'Database'
  | 'CS & Languages'
  | 'Tools';

export interface TechNode {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  summary: string;
  orbitRing: 1 | 2 | 3;
  accent: 'lime' | 'violet' | 'slate';
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  'All',
  'Frontend',
  'Backend',
  'Database',
  'CS & Languages',
  'Tools',
];

export const TECH_STACK: TechNode[] = [
  // Frontend
  {
    id: 'html5',
    name: 'HTML5',
    category: 'Frontend',
    summary: 'Semantic document architecture and accessible web foundations.',
    orbitRing: 2,
    accent: 'slate',
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'Frontend',
    summary: 'Modern layout systems, 3D transforms, and responsive visual styling.',
    orbitRing: 2,
    accent: 'slate',
  },
  {
    id: 'js-es6',
    name: 'JavaScript ES6+',
    category: 'Frontend',
    summary: 'Asynchronous workflows, modular architecture, and interactive DOM engineering.',
    orbitRing: 1,
    accent: 'lime',
  },
  {
    id: 'react',
    name: 'React.js',
    category: 'Frontend',
    summary: 'Component-driven UI engineering, hooks architecture, and SPA state flow.',
    orbitRing: 1,
    accent: 'lime',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'Frontend',
    summary: 'Utility-first design systems and rapid dark-mode interface precision.',
    orbitRing: 1,
    accent: 'lime',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Frontend',
    summary: 'Type-safe contracts across application state, APIs, and UI components.',
    orbitRing: 1,
    accent: 'violet',
  },
  {
    id: 'redux-toolkit',
    name: 'Redux Toolkit',
    category: 'Frontend',
    summary: 'Predictable global state orchestration and slice-based data management.',
    orbitRing: 2,
    accent: 'violet',
  },
  {
    id: 'context-api',
    name: 'Context API',
    category: 'Frontend',
    summary: 'Lightweight scoped state sharing across React component trees.',
    orbitRing: 3,
    accent: 'slate',
  },
  {
    id: 'gsap',
    name: 'GSAP',
    category: 'Frontend',
    summary: 'Timeline choreography, ScrollTrigger storytelling, and magnetic physics.',
    orbitRing: 1,
    accent: 'lime',
  },
  {
    id: 'threejs',
    name: 'Three.js',
    category: 'Frontend',
    summary: 'Real-time WebGL 3D scenes, PBR materials, shaders, and spatial depth.',
    orbitRing: 1,
    accent: 'violet',
  },

  // Backend
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Backend',
    summary: 'Event-driven server runtimes and scalable backend execution.',
    orbitRing: 1,
    accent: 'lime',
  },
  {
    id: 'expressjs',
    name: 'Express.js',
    category: 'Backend',
    summary: 'Structured middleware pipelines and modular REST server routing.',
    orbitRing: 2,
    accent: 'lime',
  },
  {
    id: 'rest-apis',
    name: 'REST APIs',
    category: 'Backend',
    summary: 'Clean resource contracts, validation, and predictable HTTP endpoints.',
    orbitRing: 2,
    accent: 'slate',
  },
  {
    id: 'api-integration',
    name: 'API Integration',
    category: 'Backend',
    summary: 'Connecting external live data feeds, mapping providers, and backend services.',
    orbitRing: 3,
    accent: 'violet',
  },

  // Database
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Database',
    summary: 'Flexible document schemas for full-stack MERN applications.',
    orbitRing: 1,
    accent: 'lime',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Database',
    summary: 'Relational schema design, indexing, and structured transactional queries.',
    orbitRing: 2,
    accent: 'slate',
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'Database',
    summary: 'Relational querying, joins, normalization, and data integrity.',
    orbitRing: 3,
    accent: 'violet',
  },

  // Programming and Computer Science
  {
    id: 'js-core',
    name: 'JavaScript',
    category: 'CS & Languages',
    summary: 'Core language mechanics, closures, prototypes, and runtime execution.',
    orbitRing: 2,
    accent: 'lime',
  },
  {
    id: 'java',
    name: 'Java',
    category: 'CS & Languages',
    summary: 'Object-oriented engineering and algorithmic problem solving.',
    orbitRing: 2,
    accent: 'violet',
  },
  {
    id: 'dsa',
    name: 'Data Structures & Algorithms',
    category: 'CS & Languages',
    summary: 'Trees, graphs, dynamic programming, and complexity optimization.',
    orbitRing: 1,
    accent: 'lime',
  },
  {
    id: 'dbms',
    name: 'DBMS',
    category: 'CS & Languages',
    summary: 'ACID properties, relational algebra, concurrency, and indexing models.',
    orbitRing: 3,
    accent: 'slate',
  },
  {
    id: 'os',
    name: 'Operating Systems',
    category: 'CS & Languages',
    summary: 'Process scheduling, memory management, threads, and synchronization.',
    orbitRing: 3,
    accent: 'slate',
  },
  {
    id: 'system-design',
    name: 'System Design',
    category: 'CS & Languages',
    summary: 'Scalable service decomposition, caching layers, and API resilience.',
    orbitRing: 2,
    accent: 'violet',
  },

  // Tools
  {
    id: 'git',
    name: 'Git',
    category: 'Tools',
    summary: 'Branching workflows, history hygiene, and collaborative version control.',
    orbitRing: 2,
    accent: 'slate',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Tools',
    summary: 'Repository management, pull requests, and CI-ready workflows.',
    orbitRing: 2,
    accent: 'slate',
  },
  {
    id: 'vite',
    name: 'Vite',
    category: 'Tools',
    summary: 'Ultra-fast module bundling and modern frontend build tooling.',
    orbitRing: 1,
    accent: 'lime',
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'Tools',
    summary: 'Consistent containerized environments for full-stack deployment.',
    orbitRing: 2,
    accent: 'violet',
  },
  {
    id: 'npm',
    name: 'NPM',
    category: 'Tools',
    summary: 'Package ecosystem management and workspace script orchestration.',
    orbitRing: 3,
    accent: 'slate',
  },
  {
    id: 'chrome-devtools',
    name: 'Chrome DevTools',
    category: 'Tools',
    summary: 'Performance profiling, network inspection, and layout debugging.',
    orbitRing: 3,
    accent: 'slate',
  },
];
