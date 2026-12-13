import { ArrowDownToLine, Eye, FileText } from 'lucide-react';
import { useTranslations } from 'next-intl';

type CvCardProps = {
  name: string;
  pdfUrl: string;
};

/** PDF card with "view" and "download" actions (plain anchors: static file, no locale prefix). */
export function CvCard({ name, pdfUrl }: CvCardProps) {
  const t = useTranslations('CV');

  return (
    <article className="bg-card w-full sm:w-auto dark:bg-transparent border border-border dark:border-background flex flex-col gap-3 shadow-sm pb-2">
      <div className="flex justify-between items-center font-medium py-4 bg-background border-b border-muted p-4">
        <h2 className="text-base font-medium font-sans!">{name}</h2>
        <FileText aria-hidden="true" className="size-4" />
      </div>
      <div className="flex gap-3 p-4 *:hover:bg-muted/80 *:active:bg-muted *:active:opacity-90">
        <a
          href={pdfUrl}
          className="px-2 py-0.5 flex gap-2 items-center"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Eye aria-hidden="true" className="size-4" /> {t('view')}
        </a>
        <a
          href={pdfUrl}
          download
          className="px-2 py-0.5 flex gap-2 items-center"
        >
          <ArrowDownToLine aria-hidden="true" className="size-4" />{' '}
          {t('download')}
        </a>
      </div>
    </article>
  );
}
