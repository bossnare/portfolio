import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/src/i18n/routing';
import { localizedAlternates } from '@/src/i18n/seo';
import { BriefcaseBusiness, PanelsTopLeft, Sparkles } from 'lucide-react';
import {
  ExperienceItem,
  type Experience,
} from '@/src/components/experience/ExperienceItem';
import { ExpertiseCard } from '@/src/components/experience/ExpertiseCard';
import { Page } from '@/src/components/shared/Page';
import { PageHeader } from '@/src/components/shared/PageHeader';
import { LetsWork } from '@/src/components/shared/LetsWork';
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

type Expertise = { title: string; description: string };

// Icons by order. Texts live in messages/*.json under `Experience`.
const expertiseIcons = [PanelsTopLeft, Sparkles, BriefcaseBusiness];

export default async function ExperiencesPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'Experience' });
  const expertise = t.raw('expertise') as Expertise[];
  const experiences = t.raw('items') as Experience[];

  return (
    <Page id="experiences-page" className="pb-12 space-y-8">
      <PageHeader
        startTitle={t('header.start')}
        title={t('header.title')}
        endTitle={t('header.end')}
        description={t('meta.description')}
      />

      <section className="grid gap-4 md:grid-cols-3">
        {expertise.map((item, i) => (
          <ExpertiseCard
            key={item.title}
            title={item.title}
            description={item.description}
            icon={expertiseIcons[i]}
          />
        ))}
      </section>

      <section className="space-y-5">
        {experiences.map((item) => (
          <ExperienceItem key={item.role} item={item} />
        ))}
      </section>

      <LetsWork />
    </Page>
  );
}
