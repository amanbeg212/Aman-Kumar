export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  technologies: string[];
  features: string[];
  architectureHighlight: string;
  // Populate verified URLs when available; kept null so no URLs are invented
  githubUrl: string | null;
  liveUrl: string | null;
  accent: 'lime' | 'violet';
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'food-delivery-system',
    index: '01',
    title: 'Food Delivery System',
    subtitle: 'Full-Stack MERN Commerce & Ordering Platform',
    description:
      'A modern food delivery web application focused on convenient food discovery and ordering.',
    image: '/src/assets/images/project_food_delivery_1796212042078.jpg',
    technologies: [
      'React.js',
      'JavaScript',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
    ],
    features: [
      'Intuitive dish discovery and category browsing',
      'Interactive cart workflow and real-time order summary',
      'RESTful backend API powered by Express.js and MongoDB',
      'Responsive dark-mode editorial interface crafted with Tailwind CSS',
    ],
    architectureHighlight:
      'End-to-end MERN data pipeline separating reactive client cart state from structured MongoDB order and catalog persistence.',
    githubUrl: null,
    liveUrl: null,
    accent: 'lime',
  },
  {
    id: 'railgadi-live',
    index: '02',
    title: 'RailGadi Live',
    subtitle: 'Real-Time Railway Telemetry & Map Visualization',
    description:
      'A train tracking web application designed to provide train search, railway journey visualization, running status, station information, and journey progress.',
    image: '/src/assets/images/project_railgadi_live_1796212041996.jpg',
    technologies: ['React.js', 'JavaScript', 'APIs', 'MapTiler', 'OpenStreetMap'],
    features: [
      'Train search',
      'Interactive railway map',
      'Current and next station',
      'Train status',
      'ETA information',
      'Distance and journey progress',
      'Automatic refresh',
    ],
    architectureHighlight:
      'Combines MapTiler vector rendering and OpenStreetMap geospatial layers with automated polling cycles for live locomotive tracking.',
    githubUrl: null,
    liveUrl: null,
    accent: 'lime',
  },
  {
    id: 'team-sangam-ai',
    index: '03',
    title: 'Team Sangam AI',
    subtitle: 'Intelligent Hackathon Squad Formation Concept',
    description:
      'A smart team formation concept connecting students and professionals through skills, interests, and project requirements.',
    image: '/src/assets/images/project_team_sangam_1796212042255.jpg',
    technologies: ['React.js', 'JavaScript', 'Node.js', 'Database Technologies'],
    features: [
      'Skill-based participant profiling and role discovery',
      'Interest and project requirement compatibility matching',
      'Balanced team formation across engineering disciplines',
      'Backed by published research in IJRPA',
    ],
    architectureHighlight:
      'Graph-inspired matching model connecting complementary student skill profiles with multi-role project requirements.',
    githubUrl: null,
    liveUrl: null,
    accent: 'violet',
  },
];
