export const works = [
  {
    id: 'trimly',
    category: 'Web app',
    type: 'Image-processing',
    name: 'Trimly',
    brandName: 'Trimly',
    description:
      'Resize, convert, compress and removebackground an image in one tab.',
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
    technologies: [
      'Tailwind CSS',
      'TypeScript',
      'Express',
      'React',
      'Vite',
      'MySQL',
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
        label: 'Year',
        value: ['2026'],
      },
      {
        label: 'Framework',
        value: ['React/Vite', 'Express'],
      },
      {
        label: 'Category',
        value: ['UI/UX Design'],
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
      'A modern music streaming platform built with Next.js and Tailwind CSS. Features seamless audio playback, personalized playlist creation, and a responsive user interface.',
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
    id: 'talor',
    category: 'Web app',
    type: 'Task management app',
    name: 'Talor',
    brandName: 'Talor',
    description:
      'A collaborative task management application featuring intercative Kanban boards, drag-and-drop functionality, and real-time updates powered by React/Vite and NestJS.',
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
      'Vite',
      'NestJS',
      'PostgreSQL',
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
    id: 'portfolio',
    category: 'Portfolio',
    type: 'Portfolio website',
    name: 'Christo Razafimanga',
    brandName: "LET'S GO CHRIS",
    description:
      'My personal portfolio website designed to showcase my skills, projects, and professional journey. Focused on high performance, clean UI/UX, and accessibility.',
    icon: 'globe-check',
    logoIcon: 'letsgochris.svg',
    color: '#191414',
    coverImage: 'portfolio-homepage-screenshot.png',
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
