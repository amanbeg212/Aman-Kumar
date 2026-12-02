export interface ExperienceEntry {
  id: string;
  indexLabel: string;
  company: string;
  position: string;
  duration: string;
  year: string;
  yearEditable?: boolean;
  mode: string;
  responsibilities: string[];
}

export const INITIAL_EXPERIENCE: ExperienceEntry[] = [
  {
    id: 'codec-technologies',
    indexLabel: '01',
    company: 'Codec Technologies Pvt. Ltd.',
    position: 'Frontend Developer Intern',
    duration: 'March 2025 – April 2025',
    year: '2025',
    mode: 'Remote',
    responsibilities: [
      'Developed responsive interfaces using React.js, JavaScript, and Tailwind CSS.',
      'Built reusable React components.',
      'Managed state using Redux Toolkit and Context API.',
      'Integrated REST APIs.',
      'Used Vite and Chrome DevTools.',
      'Followed clean coding practices.',
    ],
  },
  {
    id: 'uptoskill',
    indexLabel: '02',
    company: 'UpToSkill',
    position: 'Full Stack Developer Intern',
    duration: 'September – December',
    // Left editable instead of inventing an unverified internship year
    year: 'Year Editable',
    yearEditable: true,
    mode: 'Internship',
    responsibilities: [
      'Full Stack Development.',
      'Frontend Development.',
      'Backend Development.',
      'API Integration.',
      'Database Management.',
      'Responsive Web Application Development.',
    ],
  },
];
