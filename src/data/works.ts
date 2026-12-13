// Language-neutral data only. Every visible text lives in messages/*.json:
//   - WorkItems.<id>  → description, overview, features
//   - WorkTerms       → labels for the codes below (type, category, subcategory, ...)

/** What kind of product it is. */
export type WorkType = 'web-app' | 'saas' | 'cli' | 'website';
/** Domain of the product. */
export type WorkCategory =
  | 'productivity'
  | 'creative-tools'
  | 'entertainment'
  | 'personal-branding';
/** Precise niche inside the category. */
export type WorkSubcategory =
  | 'image-processing'
  | 'time-management'
  | 'writing-and-notes'
  | 'music-streaming'
  | 'portfolio';
export type WorkStatus = 'in-progress' | 'completed' | 'mvp';
/** What was built: only the interface, or the whole product. */
export type WorkScope = 'frontend' | 'fullstack';
export type WorkRole = 'fullstack-developer' | 'developer' | 'designer';
/** `personal`: own project (live site + source shown). `client`: work for someone else. */
export type WorkOrigin = 'personal' | 'client';

export type Technology = {
  name: string;
  /** Main framework of the project: shown in the "Framework" fact of the page. */
  framework?: boolean;
};

export type Work = {
  id: string;
  /** Name shown to visitors. */
  brandName: string;
  type: WorkType;
  category: WorkCategory;
  subcategory: WorkSubcategory;
  scope: WorkScope;
  status: WorkStatus;
  year: number;
  roles: WorkRole[];
  origin: WorkOrigin;
  /** Single source of truth for the stack (chips + "Framework" fact). */
  technologies: Technology[];
  /** Live site (omit when there is none). */
  link?: string;
  /** Source code (omit when private). */
  github?: string;
  /** Card and page cover, file name in /public/images. */
  coverImage: string;
  /** Extra screenshots, file names in /public/images (the section is hidden when empty). */
  gallery: string[];
  /** Logo file name in /public/icon, drawn with the brand colors below. */
  logoIcon?: string;
  /** Brand background color. */
  color: string;
  /** Brand foreground color (logo and text on top of `color`). */
  textColor: string;
};

const tech = (name: string, framework = false): Technology => ({
  name,
  ...(framework && { framework }),
});

export const works: Work[] = [
  {
    id: 'trimly',
    brandName: 'Trimly',
    type: 'web-app',
    category: 'creative-tools',
    subcategory: 'image-processing',
    scope: 'fullstack',
    status: 'in-progress',
    year: 2026,
    roles: ['fullstack-developer'],
    origin: 'personal',
    technologies: [
      tech('Tailwind CSS'),
      tech('TypeScript'),
      tech('Next.js', true),
      tech('React'),
      tech('Fastify', true),
      tech('Node.js'),
      tech('Sharp'),
    ],
    link: 'https://trimly-web-alpha.vercel.app',
    github: 'https://github.com/bossnare/trimly',
    coverImage: 'trimly-landing-hero-dark.png',
    gallery: [
      'trimly-macbook-landing-hero.png',
      'trimly-macbook-editor-empty.png',
      'trimly-macbook-editor-convert.png',
    ],
    logoIcon: 'trimly.svg',
    color: '#0c8477',
    textColor: '#fafafa',
  },
  {
    id: 'oneway',
    brandName: 'Oneway',
    type: 'web-app',
    category: 'productivity',
    subcategory: 'time-management',
    scope: 'frontend',
    status: 'mvp',
    year: 2026,
    roles: ['designer', 'developer'],
    origin: 'personal',
    technologies: [tech('CSS'), tech('TypeScript'), tech('Bun')],
    link: 'https://oneway-time.vercel.app',
    github: 'https://github.com/bossnare/oneway',
    coverImage: 'oneway-hero-dark.png',
    gallery: ['oneway-mockup-hero-light.png', 'oneway-mockup-planner.png'],
    logoIcon: 'oneway.svg',
    color: '#e980fc',
    textColor: '#020402',
  },
  {
    id: 'talor',
    brandName: 'Talor',
    type: 'saas',
    category: 'productivity',
    subcategory: 'writing-and-notes',
    scope: 'fullstack',
    status: 'in-progress',
    year: 2026,
    roles: ['fullstack-developer'],
    origin: 'personal',
    technologies: [
      tech('Tailwind CSS'),
      tech('TypeScript'),
      tech('Next.js', true),
      tech('React'),
      tech('NestJS', true),
      tech('Express'),
      tech('Prisma'),
      tech('PostgreSQL'),
    ],
    link: 'https://talor.vercel.app',
    github: 'https://github.com/bossnare/talor',
    coverImage: 'talor-homepage-screenshot.png',
    gallery: [],
    logoIcon: 'talor.svg',
    color: '#A9DCBD',
    textColor: '#162B22',
  },
  {
    id: 'melodayz-music',
    brandName: 'MelodayzMusic',
    type: 'web-app',
    category: 'entertainment',
    subcategory: 'music-streaming',
    scope: 'fullstack',
    status: 'in-progress',
    year: 2025,
    roles: ['fullstack-developer'],
    origin: 'personal',
    technologies: [
      tech('Tailwind CSS'),
      tech('TypeScript'),
      tech('Next.js', true),
      tech('NestJS', true),
      tech('PostgreSQL'),
      tech('Prisma'),
    ],
    link: 'https://melodayzmusic.vercel.app',
    github: 'https://github.com/bossnare/melodayzmusic',
    coverImage: 'melodayzmusic-dashboard-screenshot.png',
    gallery: [],
    logoIcon: 'melodayzmusic.svg',
    color: '#296EC9',
    textColor: '#f5f5f5',
  },
  {
    id: 'portfolio',
    brandName: "LET'S GO CHRIS",
    type: 'website',
    category: 'personal-branding',
    subcategory: 'portfolio',
    scope: 'fullstack',
    status: 'completed',
    year: 2026,
    roles: ['designer', 'developer'],
    origin: 'personal',
    technologies: [
      tech('Tailwind CSS'),
      tech('TypeScript'),
      tech('Next.js', true),
      tech('i18n'),
    ],
    link: 'https://christorazafimanga.is-a.dev',
    github: 'https://github.com/bossnare/portfolio',
    coverImage: 'portfolio-hero.png',
    gallery: [
      'portfolio-mockup-about.png',
      'portfolio-mockup-works.png',
      'portfolio-mockup-work-detail.png',
      'portfolio-mockup-oneway-detail.png'
    ],
    logoIcon: 'letsgochris.svg',
    color: '#191414',
    textColor: '#F1f1f1',
  },
];

/** Newest first; works of the same year keep the order above. */
export const sortedWorks: Work[] = [...works].sort((a, b) => b.year - a.year);

export const getFrameworks = (work: Work) =>
  work.technologies.filter((t) => t.framework).map((t) => t.name);

export const isPersonal = (work: Work) => work.origin === 'personal';
