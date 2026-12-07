import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/src/i18n/routing';
import { localizedAlternates } from '@/src/i18n/seo';
import { Page, PageHeader } from '@/src/components/Page';
import { FileText, Eye, ArrowDownToLine } from 'lucide-react';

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

export default async function CVPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'CV' });

  const pdfs = [
    {
      name: 'Dev_CV',
      pdfUrl: '/christo_razafimanga_cv.pdf',
    },
  ];

  return (
    <Page>
      <PageHeader
        startTitle={t('header.start')}
        title={t('header.title')}
        endTitle={t('header.end')}
      />
      <main className="space-y-6">
        <div className="">
          <h2 className="text-xl font-medium font-sans!">Christo Razafimanga</h2>
          <p className="text-muted-foreground text-sm">{t('role')}</p>
        </div>
        <div className="flex gap-4 flex-wrap">
          {pdfs.map((pdf) => (
            <div
              key={pdf.name}
              className="bg-card w-full sm:w-auto dark:bg-transparent border border-border dark:border-background flex flex-col gap-3 shadow-sm pb-2"
            >
              <div className="flex justify-between items-center font-medium py-4 bg-background border-b border-muted p-4">
                <span>{pdf.name}</span>
                <FileText className="size-4" />
              </div>
              <div className="flex gap-3 p-4 *:hover:bg-muted/80 *:active:bg-muted *:active:opacity-90">
                <a
                  href={pdf.pdfUrl}
                  className="px-2 py-0.5 flex gap-2 items-center"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Eye className="size-4" /> {t('view')}
                </a>
                <a
                  href={pdf.pdfUrl}
                  download
                  className="px-2 py-0.5 flex gap-2 items-center"
                >
                  <ArrowDownToLine className="size-4" /> {t('download')}
                </a>
              </div>
            </div>
          ))}
        </div>
      </main>
    </Page>
  );
}
