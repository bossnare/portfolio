import { Page, PageHeader } from '@/src/components/Page';
import { HowIWork } from '@/src/components/works/HowIWork';
import { ProjectCard } from '@/src/components/works/ProjectCard';
import { works } from '@/src/data/works';
import { FolderKanban, Layers3, Sparkles } from 'lucide-react';
import type { Metadata } from 'next';

const description =
  'A collection of product ideas, web experiences, and design-driven projects built with clarity and purpose.';

export const metadata: Metadata = {
  title: 'Works',
  description,
  alternates: {
    canonical: '/works',
  },
};

const summaryStats = [
  { value: '04', label: 'Selected projects' },
  { value: '08+', label: 'Design iterations' },
  { value: '100%', label: 'Care and detail' },
];

export default function WorksPage() {
  return (
    <Page id="works-page" className="pb-12 space-y-8">
      <PageHeader startTitle="my" title="works" description={description} />

      <section className="grid gap-4 md:grid-cols-3">
        {summaryStats.map((item) => (
          <div
            key={item.label}
            className="p-5 border rounded-lg shadow-sm border-border bg-background/80"
          >
            <p className="text-3xl font-semibold text-foreground font-display">
              {item.value}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">{item.label}</p>
          </div>
        ))}
      </section>

      <HowIWork />

      <section className="space-y-5 mt-20">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold text-foreground">
            Selected works
          </h2>
          <span className="text-sm text-muted-foreground">
            {works.length} featured builds
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {works.map((work) => {
            return (
              <article key={work.id}>
                <ProjectCard className="h-full" work={work} />
              </article>
            );
          })}
        </div>
      </section>
    </Page>
  );
}
