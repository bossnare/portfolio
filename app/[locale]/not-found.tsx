import { useTranslations } from 'next-intl';
import { Link } from '@/src/i18n/navigation';

export default function NotFound() {
  const t = useTranslations('NotFound');

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-4 px-4 py-24 md:px-0">
      <h1 className="font-display text-4xl font-extrabold tracking-tight">
        {t('title')}
      </h1>
      <p className="text-muted-foreground">{t('text')}</p>
      <Link href="/" className="text-primary hover:underline">
        {t('back')}
      </Link>
    </div>
  );
}
