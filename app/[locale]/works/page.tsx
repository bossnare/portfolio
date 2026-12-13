import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/src/i18n/routing';
import { localizedAlternates } from '@/src/i18n/seo';
import { Page } from '@/src/components/shared/Page';
import { PageHeader } from '@/src/components/shared/PageHeader';
import { HowIWork } from '@/src/components/works/HowIWork';
import { ProjectCard } from '@/src/components/works/ProjectCard';
import { WorksSummary } from '@/src/components/works/WorksSummary';
import { sortedWorks } from '@/src/data/works';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: 'Works.meta' });

  return {
    title: t('title'),
    description: t('description'),
    alternates: localizedAlternates(locale, '/works'),
  };
}

export default async function WorksPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'Works' });

  return (
    <Page id="works-page" className="pb-12 space-y-8">
      <PageHeader
        startTitle={t('header.start')}
        title={t('header.title')}
        endTitle={t('header.end')}
        description={t('meta.description')}
      />

      <WorksSummary />
      <HowIWork />

      <section aria-labelledby="selected-works" className="space-y-5 mt-18">
        <div className="flex items-center justify-between gap-4">
          <h2
            id="selected-works"
            className="text-2xl font-semibold text-foreground"
          >
            {t('selectedWorks')}
          </h2>
          <p className="text-sm text-muted-foreground">
            {t('featuredBuilds', { count: sortedWorks.length })}
          </p>
        </div>

        <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {sortedWorks.map((work) => (
            <li key={work.id}>
              <ProjectCard className="h-full" work={work} />
            </li>
          ))}
        </ul>
      </section>
    </Page>
  );
}
