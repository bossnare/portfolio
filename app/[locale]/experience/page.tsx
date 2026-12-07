import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/src/i18n/routing';
import { localizedAlternates } from '@/src/i18n/seo';
import { LetsWork } from '@/src/components/LetsWork';
import { Page, PageHeader } from '@/src/components/Page';
import { Tag } from '@/src/components/ui/tag';
import { BriefcaseBusiness, PanelsTopLeft, Sparkles } from 'lucide-react';

type ExpertiseItem = { title: string; description: string };
type ExperienceItem = {
  period: string;
  type: string;
  role: string;
  company: string;
  summary: string;
  highlights: string[];
};

// Icons by order. Texts live in messages/*.json under `Experience`.
const expertiseIcons = [PanelsTopLeft, Sparkles, BriefcaseBusiness];

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: 'Experience.meta' });

  return {
    title: t('title'),
    description: t('description'),
    alternates: localizedAlternates(locale, '/experience'),
  };
}

export default async function ExperiencesPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'Experience' });
  const expertise = t.raw('expertise') as ExpertiseItem[];
  const experiences = t.raw('items') as ExperienceItem[];

  return (
    <Page id="experiences-page" className="pb-12 space-y-8">
      <PageHeader
        startTitle={t('header.start')}
        title={t('header.title')}
        endTitle={t('header.end')}
        description={t('meta.description')}
      />

      <section className="grid gap-4 md:grid-cols-3">
        {expertise.map(({ title, description }, i) => {
          const Icon = expertiseIcons[i];
          return (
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
          );
        })}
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
