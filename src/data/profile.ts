export interface SocialProfile {
  label: string;
  handle: string;
  url: string;
  note: string;
  needsHandle?: boolean;
}

export const SITE = {
  url: 'https://nithishlabs.github.io',
  name: 'Nithishkumar Thiruselvam',
  shortName: 'nithishlabs',
  role: 'Senior Frontend Engineer · React / TypeScript / WebGL',
  roleShort: 'Senior Frontend Engineer',
  experience: '4.5 yrs',
  experienceSince: 'Mar 2022',
  company: 'FocusR Consultancy And Technologies',
  location: 'Tamil Nadu, India',
  timezone: 'IST (UTC+5:30)',
  email: 'fullstackdevnithish@gmail.com',
  github: 'https://github.com/nithishlabs',
  githubHandle: 'github.com/nithishlabs',
  summary:
    'Senior Frontend Engineer with 4.5 years of experience architecting scalable React and TypeScript applications, leading legacy-to-modern migrations, replacing costly third-party SDKs, and shipping published npm packages adopted across 15+ countries.',
  availabilityNote:
    'Message first to confirm scope, timeline, and availability before scheduling a call.',
} as const;

export const KEY_METRICS = [
  {
    value: '80%',
    label: 'Initial load reduction',
    context: 'Contentverse Lite migration from jQuery/JSP to React SPA',
  },
  {
    value: '$1,199/yr',
    label: 'Licensing cost removed',
    context: 'Custom in-browser React document viewer replacing third-party SDK',
  },
  {
    value: '699+',
    label: 'Forms digitized',
    context: 'Schema-driven industrial compliance engine cutting turnaround by 60%',
  },
  {
    value: '15+',
    label: 'Countries reached',
    context: 'Published npm packages: AtumUI, atum-icons, and atum-localization',
  },
] as const;

export const CORE_SKILLS = [
  {
    group: 'Frontend & Core',
    items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'PWA', 'HTML5', 'CSS3'],
  },
  {
    group: 'State & Data',
    items: ['Redux Toolkit', 'TanStack Query', 'Context API', 'useSyncExternalStore', 'REST APIs', 'SSE Streaming'],
  },
  {
    group: 'UI, Viewers & 3D',
    items: ['Tailwind CSS', 'Ant Design', 'Material UI', 'Syncfusion Viewers', 'LEADTOOLS', 'Three.js / R3F'],
  },
  {
    group: 'Cross-Platform & Backend',
    items: ['React Native', 'Expo', 'Electron', 'Node.js', 'Express.js', 'Oracle DB', 'MySQL', 'MongoDB'],
  },
  {
    group: 'Build, CI & Testing',
    items: ['Vite', 'Webpack', 'Git', 'GitLab CI/CD', 'GitHub Actions', 'AWS', 'Netlify', 'Jest', 'Playwright'],
  },
] as const;

export const FREELANCE_PROFILES: SocialProfile[] = [
  {
    label: 'Upwork',
    handle: 'Nithishkumar Thiruselvam',
    url: 'https://www.upwork.com/freelancers/~01e5cd9cc49ce2e2f0',
    note: 'Longer-term React / TypeScript architecture, migrations, and enterprise UI retainers.',
  },
  {
    label: 'Fiverr',
    handle: 'nickjr175',
    url: 'https://www.fiverr.com/nickjr175',
    note: 'Scoped fixed-price deliverables: UI bug rescues, performance audits, and component builds.',
  },
  {
    label: 'Contra',
    handle: 'nick_jr_67umpyar',
    url: 'https://contra.com/nick_jr_67umpyar',
    note: 'Commission-free project engagements for independent frontend and WebGL builds.',
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Engineering (Civil Engineering)',
  institution: 'Solamalai College of Engineering',
  period: '2017 – 2021',
  certifications: [
    'Advanced JavaScript — HackerRank',
    'Frontend Developer (React) — HackerRank',
    'Complete Node.js Developer — Udemy',
  ],
  languages: ['English (Professional)', 'Tamil (Native)'],
} as const;
