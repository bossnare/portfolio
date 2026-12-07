import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/src/i18n/routing';
import { localizedAlternates } from '@/src/i18n/seo';
import { Page, PageHeader } from '@/src/components/Page';
import { HowIWork } from '@/src/components/works/HowIWork';
import { ProjectCard } from '@/src/components/works/ProjectCard';
import { works } from '@/src/data/works';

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

  const summaryStats = [
    { value: '04', label: t('summary.selected') },
    { value: '08+', label: t('summary.iterations') },
    { value: '100%', label: t('summary.care') },
  ];

  return (
    <Page id="works-page" className="pb-12 space-y-8">
      <PageHeader
        startTitle={t('header.start')}
        title={t('header.title')}
        endTitle={t('header.end')}
        description={t('meta.description')}
      />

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

      <section className="space-y-5 mt-18">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold text-foreground">
            {t('selectedWorks')}
          </h2>
          <span className="text-sm text-muted-foreground">
            {t('featuredBuilds', { count: works.length })}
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
