import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/src/i18n/routing';
import { localizedAlternates } from '@/src/i18n/seo';
import { Page } from '@/src/components/shared/Page';
import { PageHeader } from '@/src/components/shared/PageHeader';
import { Intro } from '@/src/components/about/Intro';
import { PersonalInformation } from '@/src/components/about/PersonalInformation';
import { StatsImpacts } from '@/src/components/about/StatsImpacts';
import { LetsWork } from '@/src/components/shared/LetsWork';
import { SkillsExpertise } from '@/src/components/about/SkillsExpertise';
import { Education } from '@/src/components/about/Education';
import { BeyondCode } from '@/src/components/about/BeyondCode';
import { SoftSkills } from '@/src/components/about/SoftSkills';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: 'About.meta' });

  return {
    title: t('title'),
    description: t('description'),
    alternates: localizedAlternates(locale, '/about'),
  };
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'About' });

  return (
    <Page id="about-page">
      <PageHeader
        startTitle={t('header.start')}
        title={t('header.title')}
        endTitle={t('header.end')}
        description={t('meta.description')}
      />
      <Intro />
      <PersonalInformation />
      <StatsImpacts />
      <SkillsExpertise />
      <Education />
      <SoftSkills />
      <BeyondCode />
      <LetsWork />
    </Page>
  );
}
