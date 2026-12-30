import { useTranslations } from 'next-intl';
import { interests } from '@/src/data/interests';

export function BeyondCode() {
  const t = useTranslations('About.beyond');

  return (
    <section className="flex flex-col items-start justify-center w-full gap-8 pb-16 md:gap-10 md:items-center">
      <div className="space-y-4 md:text-center">
        <h2 className="max-w-md text-3xl">{t('title')}</h2>
        <p className="max-w-md text-sm text-muted-foreground">
          {t('description')}
        </p>
      </div>

      <ul className="flex flex-wrap gap-5">
        {interests.map((interest) => (
          <li key={interest.key} className="flex flex-col items-center gap-2">
            <div data-ripple className="size-24 sm:size-32 flex items-center justify-center shadow-lg bg-secondary text-secondary-foreground dark:bg-muted/80 dark:text-neutral-300 rounded-full">
              <interest.icon
                aria-hidden="true"
                className="size-9 sm:size-12 stroke-[1.8]"
              />
            </div>
            <span className="font-medium">{t(`items.${interest.key}`)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
