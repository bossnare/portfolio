import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/src/i18n/routing';
import { localizedAlternates } from '@/src/i18n/seo';
import { CvCard } from '@/src/components/cv/CvCard';
import { Page } from '@/src/components/shared/Page';
import { PageHeader } from '@/src/components/shared/PageHeader';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: 'CV.meta' });

  return {
    title: t('title'),
    description: t('description'),
    alternates: localizedAlternates(locale, '/cv'),
  };
}

const pdfs = [{ name: 'Dev_CV', pdfUrl: '/christo_razafimanga_cv.pdf' }];

export default async function CVPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'CV' });

  return (
    <Page>
      <PageHeader
        startTitle={t('header.start')}
        title={t('header.title')}
        endTitle={t('header.end')}
      />
      <section className="space-y-6">
        <div>
          <h2 className="text-xl font-medium font-sans!">Christo Razafimanga</h2>
          <p className="text-muted-foreground text-sm">{t('role')}</p>
        </div>
        <ul className="flex gap-4 flex-wrap">
          {pdfs.map((pdf) => (
            <li key={pdf.name} className="w-full sm:w-auto">
              <CvCard name={pdf.name} pdfUrl={pdf.pdfUrl} />
            </li>
          ))}
        </ul>
      </section>
    </Page>
  );
}
