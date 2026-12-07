// Texts (category, type, description, overview, features, status, metadata) live in
// messages/*.json under `WorkItems.<id>`.
export const works = [
  {
    id: 'trimly',
    category: 'Web app',
    type: 'Image-processing',
    name: 'Trimly',
    brandName: 'Trimly',
    description:
      'Resize, convert, compress and removebackground an image in one tab.',
    overview:
      'Image tools are usually scattered across several sites, each with its own limits. Trimly brings resizing, format conversion, compression and background removal into a single tab, so a quick edit takes seconds instead of a handful of tools.',
    features: [
      {
        title: 'Resize and crop',
        description: 'Set exact dimensions for any image.',
      },
      {
        title: 'Convert and compress',
        description: 'Switch formats and shrink file size.',
      },
      {
        title: 'Remove background',
        description: 'Cut out the subject from a photo.',
      },
    ],
    icon: 'person-standing',
    logoIcon: 'trimly.svg',
    color: '#0c8477',
    textColor: '#fafafa',
    link: 'https://trimly-web-alpha.vercel.app',
    github: 'https://github.com/bossnare/trimly',
    personal: true,
    famous: true,
    cover: '',
    coverImage: 'trimly-landing-hero-dark.png',
    status: 'In-progress',
    technologies: ['Tailwind CSS', 'TypeScript', 'React', 'Fastify', 'Sharp'],
    previews: {
      mockups: [],
      screenshots: [
        { title: 'Home page', description: 'Explore more home design.' },
        { title: 'Alignment', description: 'Look like clean space, try it.' },
        { title: 'Design', description: 'What a clean space. Love it.' },
        { title: 'UI/UX', description: 'Smooth and clean for your rythm.' },
      ],
    },
    metadata: [
      {
        label: 'Role',
        value: ['Full-stack developer'],
      },
      {
        label: 'Year',
        value: ['2026'],
      },
      {
        label: 'Framework',
        value: ['Next.js', 'Fastify'],
      },
      {
        label: 'Category',
        value: ['Web app'],
      },
    ],
  },
  {
    id: 'talor',
    category: 'SaaS',
    type: 'Task management app',
    name: 'Talor',
    brandName: 'Talor',
    description:
      'A collaborative note-taking and writing web app built for small teams, students and writers. It turns scattered notes into finished stories, from first draft to publication, all in one workspace.',
    overview:
      'Tasks get lost when they live in chats and scattered lists. Talor gathers them on shared Kanban boards where work can be dragged between stages and followed by the whole team.',
    features: [
      {
        title: 'From notes to stories',
        description:
          'Select several notes and stitch them into a draft, with each passage staying linked to the note it came from.',
      },
      {
        title: 'A kanban for writing',
        description:
          'A board organized by stage (idea, outline, draft, review, published), where each card is a note or a chapter.',
      },
      {
        title: 'Writing together',
        description:
          'Roles, suggested edits and paragraph-level comments, plus a read-only link to share without requiring an account.',
      },
    ],
    icon: 'folder-kanban',
    coverImage: 'talor-homepage-screenshot.png',
    logoIcon: 'talor.svg',
    color: '#A9DCBD',
    textColor: '#162B22',
    link: 'https://talor.vercel.app',
    cover: '',
    personal: true,
    github: 'https://github.com/bossnare/talor',
    status: 'In-progress',
    technologies: [
      'Tailwind CSS',
      'TypeScript',
      'React',
      'NestJS',
      'PostgreSQL',
      'Prisma',
    ],
    previews: {
      mockups: [],
      screenshots: [
        { title: 'Home page', description: 'Explore more home design.' },
        { title: 'Alignment', description: 'Look like clean space, try it.' },
        { title: 'Design', description: 'What a clean space. Love it.' },
        { title: 'UI/UX', description: 'Smooth and clean for your rythm.' },
      ],
    },
    metadata: [
      {
        label: 'Role',
        value: ['Full-stack developer'],
      },
      {
        label: 'Year',
        value: ['2026'],
      },
      {
        label: 'Framework',
        value: ['React/Vite', 'NestJS'],
      },
      {
        label: 'Category',
        value: ['Full-stack'],
      },
    ],
  },
  {
    id: 'melodayz-music',
    category: 'Web app',
    type: 'Music platform',
    name: 'MelodayzMusic',
    brandName: 'MelodayzMusic',
    description:
      'A modern music streaming platform with personalised recommendations and seamless audio playback.',
    overview:
      'Music apps tend to bury what you actually want to hear. MelodayzMusic focuses on discovery by mood and personalised shelves, backed by a full-stack setup built for smooth, uninterrupted playback.',
    features: [
      {
        title: 'Search by vibe',
        description: 'Find music by mood, album or artist.',
      },
      {
        title: 'Made for you',
        description: 'Personalised shelves for each listener.',
      },
      {
        title: 'Seamless playback',
        description: 'Smooth, uninterrupted audio.',
      },
    ],
    icon: 'music',
    coverImage: 'melodayzmusic-dashboard-screenshot.png',
    logoIcon: 'melodayzmusic.svg',
    color: '#296EC9',
    textColor: '#f5f5f5',
    link: 'https://melodayzmusic.vercel.app',
    cover: '',
    personal: true,
    status: 'In-progress',
    github: 'https://github.com/bossnare/melodayzmusic',
    technologies: [
      'Tailwind CSS',
      'TypeScript',
      'Next.js',
      'NestJS',
      'PostgreSQL',
      'Prisma',
    ],
    previews: {
      mockups: [],
      screenshots: [
        { title: 'Home page', description: 'Explore more home design.' },
        { title: 'Alignment', description: 'Look like clean space, try it.' },
        { title: 'Design', description: 'What a clean space. Love it.' },
        { title: 'UI/UX', description: 'Smooth and clean for your rythm.' },
      ],
    },
    metadata: [
      {
        label: 'Role',
        value: ['Full-stack developer'],
      },
      {
        label: 'Year',
        value: ['2025'],
      },
      {
        label: 'Framework',
        value: ['Next.js', 'NestJS'],
      },
      {
        label: 'Category',
        value: ['Full-stack'],
      },
    ],
  },
  {
    id: 'portfolio',
    category: 'Portfolio',
    type: 'Portfolio website',
    name: 'Christo Razafimanga',
    brandName: "LET'S GO CHRIS",
    description:
      'Bilingual personal site with a polished, fast and accessible interface.',
    overview:
      'A portfolio should show the work and the care behind it. This site presents my projects in English and French, with an interface designed to be fast, polished and accessible on any device.',
    features: [
      { title: 'Bilingual', description: 'Available in English and French.' },
      { title: 'Fast', description: 'Light pages that load quickly.' },
      {
        title: 'Accessible',
        description: 'Usable on any device and by everyone.',
      },
    ],
    icon: 'globe-check',
    logoIcon: 'letsgochris.svg',
    color: '#191414',
    coverImage: 'portfolio-homepage-screenshot.webp',
    textColor: '#F1f1f1',
    link: 'https://christorazafimanga.is-a.dev',
    cover: '',
    personal: true,
    github: 'https://github.com/bossnare/portfolio',
    status: 'Completed',
    technologies: ['Tailwind CSS', 'TypeScript', 'Next.js'],
    previews: {
      mockups: [],
      screenshots: [
        { title: 'Home page', description: 'Explore more home design.' },
        { title: 'Alignment', description: 'Look like clean space, try it.' },
        { title: 'Design', description: 'What a clean space. Love it.' },
        { title: 'UI/UX', description: 'Smooth and clean for your rythm.' },
      ],
    },
    metadata: [
      {
        label: 'Role',
        value: ['Designer', 'Developer'],
      },
      {
        label: 'Year',
        value: ['2026'],
      },
      {
        label: 'Framework',
        value: ['Next.js'],
      },
      {
        label: 'Category',
        value: ['Full-stack'],
      },
    ],
  },
];

export type Work = (typeof works)[number];
