import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { AboutMe } from '@/src/components/home/AboutMe';
import { Hero } from '@/src/components/hero/Hero';
import { FeaturedWorks } from '@/src/components/home/FeaturedWorks';
import { routing } from '@/src/i18n/routing';

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <AboutMe />
      <FeaturedWorks />
    </>
  );
}
