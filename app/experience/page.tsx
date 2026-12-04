import { LetsWork } from '@/src/components/LetsWork';
import { Page, PageHeader } from '@/src/components/Page';
import { Tag } from '@/src/components/ui/tag';
import { BriefcaseBusiness, PanelsTopLeft, Sparkles } from 'lucide-react';
import type { Metadata } from 'next';

const description =
  'I design and build digital experiences at the intersection of strategy, interface design, and modern web development.';

export const metadata: Metadata = {
  title: 'Experiences',
  description,
  alternates: {
    canonical: '/experience',
  },
};

const expertise = [
  {
    title: 'Frontend dev',
    description:
      'Modern web experiences with TypeScript, Next.js, everything around them and responsive UI patterns.',
    icon: PanelsTopLeft,
  },
  {
    title: 'Product design',
    description:
      'User-focused interfaces built around clarity, rhythm, and conversion.',
    icon: Sparkles,
  },
  {
    title: 'Backend development',
    description:
      'Scalable APIs and backend systems with a focus on security, performance, and maintainability.',
    icon: BriefcaseBusiness,
  },
];

const experiences = [
  {
    period: '2026 — Present',
    type: 'Freelance',
    role: 'Full-stack Web Developer & Product Designer',
    company: 'Independent projects',
    summary:
      'I help startups and personal brands turn ideas into clean, high-impact web experiences with strong storytelling and modern interfaces.',
    highlights: [
      'UX writing',
      'UI systems',
      'React',
      'Next.js builds',
      'NestJS/Express',
      'REST API',
      'TypeScript',
    ],
  },
  {
    period: 'June — October 2026',
    type: 'Stage Web dev',
    role: 'Web integrator',
    company: 'Société Créative',
    summary:
      'Worked on product pages, landing experiences, dashboards, and marketing websites, improving visual coherence and front-end performance. Work in HTML, CSS and JavaScript',
    highlights: [
      'Responsive layouts',
      'Component architecture',
      'CMS integrations',
      'HTML',
      'CSS',
      'JavaScript',
    ],
  },
  {
    period: '2023 — 2025',
    type: 'Learning path',
    role: 'Self-taught builder',
    company: 'Personal projects',
    summary:
      'Developed a portfolio of experiments and client-ready prototypes focused on clean code, design quality, and practical business value.',
    highlights: [
      'Design sprints',
      'Prototyping',
      'Iterative improvement',
      'HTML',
      'Tailwind CSS',
      'JavaScript/TypeScript',
      'Linux',
      'WSL',
    ],
  },
];

export default function ExperiencesPage() {
  return (
    <Page id="experiences-page" className="pb-12 space-y-8">
      <PageHeader
        startTitle="my"
        title="experience"
        description={description}
      />

      <section className="grid gap-4 md:grid-cols-3">
        {expertise.map(({ title, description, icon: Icon }) => (
          <article
            key={title}
            className="p-5 border rounded-lg shadow-md border-border bg-background/80"
          >
            <div className="mb-4 inline-flex rounded-md border border-border bg-muted/80 p-2.5">
              <Icon className="size-5 text-foreground" />
            </div>
            <h2 className="mb-2 text-lg font-semibold text-foreground">
              {title}
            </h2>
            <p className="text-sm leading-6 text-muted-foreground">
              {description}
            </p>
          </article>
        ))}
      </section>

      <section className="space-y-5">
        {experiences.map((item) => (
          <article
            key={item.role}
            className="grid gap-5 rounded-lg border border-border bg-card/80 p-5 md:grid-cols-[160px_1fr] md:p-6"
          >
            <div className="text-sm font-medium text-muted-foreground">
              {item.period}
            </div>

            <div className="space-y-4">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-xl font-semibold text-foreground font-display">
                    {item.role}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {item.company}
                  </p>
                </div>

                <Tag className="inline-flex w-fit text-xs px-2.5 items-center rounded-full uppercase tracking-[0.08em] text-muted-foreground">
                  {item.type}
                </Tag>
              </div>

              <p className="max-w-2xl text-sm leading-7 text-muted-foreground">
                {item.summary}
              </p>

              <ul className="flex flex-wrap gap-2">
                {item.highlights.map((highlight) => (
                  <li key={highlight}>
                    <Tag className="text-xs rounded-full bg-muted/80 text-foreground">
                      {highlight}
                    </Tag>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>

      <LetsWork />
    </Page>
  );
}
