export type SocialLink = {
  label: string;
  href: string;
};

export const profile = {
  name: 'Meriem Jlassi',
  monogram: 'MJ',
  role: 'Business Computing student',
  track: 'E-Business track · ESSECT, Tunis',
  tagline: 'Where business thinking meets digital possibility.',
  intro:
    'Second-year Licence student in Business Computing, E-Business track, at ESSECT in Tunis. I am building a solid foundation across software development, web development, databases and data analysis.',
  location: 'Tunis, Tunisia',
  email: 'meriemduzyatan10@gmail.com',
  
photo: `${import.meta.env.BASE_URL}Portrait_professionnel_en_hijab_rose.png`,
cvUrl: `${import.meta.env.BASE_URL}Meriem-Jlassi-CV_(1).pdf`,

  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/meriemjlassi' },
    { label: 'GitHub', href: 'https://github.com/meriemduzyatan10-star' },
  ] satisfies SocialLink[],
};

export const about = {
  eyebrow: 'Profile signal',
  heading: 'A curious builder at the intersection of business and technology.',
  paragraphs: [
    'I am currently in my second year of a Licence in Business Computing, specializing in E-Business at ESSECT in Tunis. My studies connect the technical foundations of software and information systems with the practical questions of digital business.',
    'I am especially interested in data analysis, information systems, artificial intelligence and digital innovation. I am looking for an internship in web development, data or E-Business where I can contribute to concrete digital projects and keep learning through real work.',
  ],
  signals: [
    { value: '02', label: 'Current year', detail: 'Licence in Business Computing' },
    { value: 'E-Business', label: 'Specialization', detail: 'ESSECT · Tunis' },
    { value: 'Tunis', label: 'Based in', detail: 'Tunisia' },
  ],
};

export type SkillGroup = {
  number: string;
  title: string;
  description: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    number: '01',
    title: 'Programming & development',
    description: 'Languages used across academic software and web work.',
    skills: ['Python', 'Java', 'C', 'SQL', 'JavaScript', 'PHP'],
  },
  {
    number: '02',
    title: 'Web & integration',
    description: 'The building blocks behind connected web experiences.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'PHP', 'API integration'],
  },
  {
    number: '03',
    title: 'Data & information systems',
    description: 'Organizing, modelling and understanding digital information.',
    skills: ['Oracle', 'SQL', 'XAMPP', 'UML', 'Object-oriented programming'],
  },
  {
    number: '04',
    title: 'Business & ways of working',
    description: 'The habits and subjects shaping my professional approach.',
    skills: [
      'Data analysis',
      'AI fundamentals',
      'Teamwork',
      'Analytical thinking',
      'Problem solving',
      'Rigour',
      'Communication',
    ],
  },
];

export const tools = ['IntelliJ IDEA', 'Code::Blocks', 'Miro', 'Canva', 'Microsoft Office'];

export const languages = [
  { name: 'Arabic', level: 'Native' },
  { name: 'French', level: 'Fluent' },
  { name: 'English', level: 'Intermediate' },
];

export const education = [
  {
    title: 'Licence in Business Computing, E-Business',
    institution: 'ESSECT · Tunis',
    period: '2025 — 2027',
    detail: 'Currently in second year.',
  },
  {
    title: 'Baccalauréat in Computer Science',
    institution: 'Lycée Ali El Adjadi · Tunis',
    period: '2025',
    detail: '',
  },
];

export const academicFocus = [
  'Web development',
  'Data analysis & Data Mining',
  'Artificial intelligence',
  'Information systems',
  'Digital business',
  'Database design',
];

export const experience = [
  {
    role: 'Observation internship',
    company: 'Banque Zitouna',
    period: 'July 2025',
    points: [
      'Observed how a bank agency works and how everyday financial operations are processed.',
      'Processed and structured administrative data with Microsoft Office to support operational follow-up.',
      'Discovered client relations and the rigour and confidentiality the banking sector demands.',
    ],
  },
];

export type Project = {
  title: string;
  category: string;
  status: string;
  description: string;
  tags: string[];
  image?: string;
  visual: 'library' | 'tasks' | 'garden';
};

export const projects: Project[] = [
  {
    title: 'BiblioNova',
    category: 'Academic project · Web',
    status: 'Academic project',
    description:
      'An online library website with BiblioBot, an intelligent chatbot built on the Gemini API.',
    tags: ['Node.js', 'Express', 'JavaScript', 'Gemini API'],
    visual: 'library',
  },
  {
    title: 'Workshop task manager',
    category: 'Academic project · Software',
    status: 'Academic project',
    description:
      'A task-management application for a workshop, written in C and built on linked lists.',
    tags: ['C', 'Linked lists'],
    visual: 'tasks',
  },
  {
    title: 'KHODHRA BY ESSECT',
    category: 'Project · In progress',
    status: 'In progress',
    description:
      'A project currently in progress at ESSECT. The concept, contribution and technical details will be added as the work takes shape.',
    tags: ['Details coming soon'],
  image: `${import.meta.env.BASE_URL}WhatsApp_Image_2026-12-10_at_17.41.24.jpeg`,
    visual: 'garden',
  },
];
