import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Page } from '@/src/components/shared/Page';
import { OtherWorks } from '@/src/components/works/detail/OtherWorks';
import { WorkCover } from '@/src/components/works/detail/WorkCover';
import { WorkGallery } from '@/src/components/works/detail/WorkGallery';
import { WorkHeader } from '@/src/components/works/detail/WorkHeader';
import { WorkMeta } from '@/src/components/works/detail/WorkMeta';
import { WorkOverview } from '@/src/components/works/detail/WorkOverview';
import { sortedWorks, works } from '@/src/data/works';
import { Link } from '@/src/i18n/navigation';
import { routing } from '@/src/i18n/routing';
import { localizedAlternates } from '@/src/i18n/seo';
import { ArrowLeft } from 'lucide-react';

type Props = { params: Promise<{ locale: string; id: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    works.map((work) => ({ locale, id: work.id }))
  );
}

export async function generateMetadata({ params }: Props) {
  const { locale, id } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const work = works.find((w) => w.id === id);
  const t = await getTranslations({ locale, namespace: 'WorkDetail' });

  if (!work)
    return {
      title: t('notFound'),
      robots: { index: false, follow: false }, // stop indexing and follow this not found page work
    };

  const tItem = await getTranslations({
    locale,
    namespace: `WorkItems.${work.id}`,
  });

  return {
    title: work.brandName,
    description: tItem('description'),
    alternates: localizedAlternates(locale, `/works/${id}`),
  };
}

export default async function WorkPage({ params }: Props) {
  const { locale, id } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const work = works.find((w) => w.id === id);
  if (!work) notFound();

  const t = await getTranslations({ locale, namespace: 'WorkDetail' });
  const otherWorks = sortedWorks.filter((w) => w.id !== id);

  return (
    <Page>
      <article className="flex flex-col gap-12 md:gap-16">
        <Link
          href="/works"
          className="flex items-center gap-2 px-2 -ml-2 text-sm transition-colors rounded-full h-11 w-fit text-muted-foreground hover:text-primary active:opacity-70"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          {t('allWorks')}
        </Link>

        <WorkHeader work={work} />
        <WorkCover work={work} />
        <WorkMeta work={work} />
        <WorkOverview work={work} />
        <WorkGallery brandName={work.brandName} images={work.gallery} />
        <OtherWorks works={otherWorks} />
      </article>
    </Page>
  );
}
