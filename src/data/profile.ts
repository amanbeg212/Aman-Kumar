export interface SocialPlatform {
  id: string;
  name: string;
  label: string;
  url: string | null;
  note: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  focus: string;
}

export interface HackathonItem {
  id: string;
  title: string;
  year: string;
  category: string;
  summary: string;
}

export const PROFILE = {
  name: 'Aman Kumar',
  rolePrimary: 'Full Stack Developer',
  roleSecondary: 'MERN Stack Developer',
  heroHeadline: 'I build digital experiences beyond the ordinary.',
  heroSubtext:
    'Transforming ideas into interactive digital products through engineering, creativity, and modern web technologies.',
  email: 'amanbeg212@gmail.com',
  portraitImage: '/src/assets/images/aman_portrait_editorial_1796212042396.jpg',
  hackathonBackdrop: '/src/assets/images/achievement_hackathon_arena_1796212044002.jpg',
  aboutHeadline: 'Engineering complete digital products with spatial precision.',
  aboutSummary:
    'Computer Science and Business Systems undergraduate and Full Stack Developer.',
  aboutParagraphs: [
    "I'm passionate about building complete digital products, from beautiful frontend interfaces to powerful backend systems.",
    'I enjoy exploring modern technologies, creating interactive web experiences, solving technical challenges, and turning ideas into working applications.',
    'My goal is to become a strong software engineer by continuously learning, experimenting, and building meaningful products.',
  ],
  contactHeadline: "Let's build something impossible.",
};

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech-csbs',
    degree: 'B.Tech – Computer Science and Business Systems',
    institution: 'Oriental Institute of Science and Technology',
    period: '2023 – 2027',
    focus: 'Software Engineering, Algorithms, Database Management & Systems Design',
  },
  {
    id: 'class-12',
    degree: 'Class 12th',
    institution: "St. Joseph's Academy",
    period: '2022',
    focus: 'Higher Secondary Foundation in Mathematics & Computer Science',
  },
];

export const HACKATHONS: HackathonItem[] = [
  {
    id: 'sih-2025',
    title: 'Smart India Hackathon 2025',
    year: '2025',
    category: 'National Innovation Sprint',
    summary: 'Collaborative rapid prototyping and end-to-end product engineering under national problem statements.',
  },
  {
    id: 'sih-2024',
    title: 'Smart India Hackathon 2024',
    year: '2024',
    category: 'National Innovation Sprint',
    summary: 'Full-stack architecture and interactive systems engineering in team-based solution building.',
  },
  {
    id: 'hack-to-hire',
    title: 'Hack to Hire – Frontend Development',
    year: '2025',
    category: 'Frontend Engineering Challenge',
    summary: 'Focused frontend craftsmanship, component design, state architecture, and responsive UI execution.',
  },
  {
    id: 'gdg-oist-2025',
    title: 'GDG OIST Tech Sprint Hackathon 2025',
    year: '2025',
    category: 'Campus Developer Sprint',
    summary: 'Building functional web prototypes with modern JavaScript frameworks and collaborative team workflows.',
  },
  {
    id: 'ai-impact-summit-2026',
    title: 'AI Impact Summit 2026',
    year: '2026',
    category: 'National AI Summit & Buildathon',
    summary: 'Exploring applied artificial intelligence workflows and building collaborative, real-world software prototypes.',
  },
];

export const RESEARCH_PUBLICATION = {
  title: 'Team Sangam AI: Smart Hackathon Team Formation System',
  publisher: 'IJRPA',
  publisherFull: 'International Journal of Research Publication and Analysis',
  author: 'Aman Kumar',
  overview:
    'An analytical study and system architecture proposing intelligent hackathon team formation by matching participants across complementary technical skills, shared project interests, and domain requirements.',
  highlights: [
    'Skill & interest alignment modeling for balanced multidisciplinary hackathon squads',
    'Structured matching pipeline bridging frontend, backend, and problem-domain needs',
    'Designed to reduce team formation friction in competitive university and national sprints',
  ],
  // Set verified publication URL here when ready; modal preview remains available without inventing links.
  publicationUrl: null as string | null,
};

export const SOCIAL_PLATFORMS: SocialPlatform[] = [
  {
    id: 'linkedin',
    name: 'LinkedIn',
    label: 'Professional Network',
    url: null,
    note: 'Connect with Aman Kumar on LinkedIn',
  },
  {
    id: 'github',
    name: 'GitHub',
    label: 'Source Repositories',
    url: null,
    note: 'Explore repositories and engineering work',
  },
  {
    id: 'leetcode',
    name: 'LeetCode',
    label: 'Problem Solving & DSA',
    url: null,
    note: 'Algorithms and data structures practice',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    label: 'Creative Updates',
    url: null,
    note: 'Behind-the-scenes builds and creative logs',
  },
];
