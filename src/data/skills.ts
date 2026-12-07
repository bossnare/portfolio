import { Database, PanelsTopLeft, Server, Palette } from 'lucide-react';

// Group names and expertise labels live in messages/*.json under `About.skills`.
export const skills = [
  {
    icon: PanelsTopLeft,

    key: 'frontend',
    skillItems: [
      'HTML5',
      'CSS3',
      'TypeScript',
      'React',
      'Next.js',
      'Tailwind CSS',
      'Shadcn UI',
    ],
  },
  {
    icon: Server,
    key: 'backend',
    skillItems: [
      'NodeJS',
      'NestJS',
      'Express',
      'JWT',
      'TypeScript',
      'RESTful API',
      'Swagger',
      'Security',
      'RBAC'
    ],
  },
  {
    icon: Database,
    key: 'database',
    skillItems: ['PostgreSQL', 'MySQL', 'MongoDB', 'Prisma ORM'],
  },
  {
    icon: Palette,

    key: 'design',
    skillItems: [
      'Git',
      'GitHub',
      'Docker',
      'Postman',
      'VS Code',
      'Linux',
      'Vercel',
      'Render',
      'CI/CD',
      'Photoshop',
      'Illustrator',
      'InDesign',
      'UI/UX Design',
      'Copilot',
      'ChatGPT',
      'Claude'
    ],
  },
];

export const expertiseLevel = [
  {
    key: 'frontend',
    percent: 90,
  },
  {
    key: 'backend',
    percent: 75,
  },
  {
    key: 'database',
    percent: 70,
  },
  {
    key: 'devops',
    percent: 55,
  },
  {
    key: 'ai',
    percent: 35,
  },
];
