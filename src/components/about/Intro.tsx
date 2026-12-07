import { intro } from '@/src/data/abouts';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

export const Intro = () => {
  const t = useTranslations('About.intro');

  return (
    <section className="flex w-full flex-col pb-10 md:pb-0 items-start justify-center gap-8">
      <h2 className="max-w-md text-3xl">{t('title')}</h2>

      <div className="grid w-full gap-8 md:grid-cols-[1.1fr_0.9fr] md:gap-12">
        <div className="flex flex-col justify-center gap-5 md:py-5">
          <p className="max-w-2xl font-display font-medium text-2xl leading-snug">
            {t('p1')}
          </p>
          <p className="max-w-xl leading-7 text-muted-foreground">
            {t('p2')}
          </p>
        </div>

        <div className="flex flex-col gap-5 border-t-2 border-foreground bg-card p-5 md:border-l-2 md:border-t-0 md:p-7">
          <div className="flex items-center gap-4">
            <Image
              src={`/icon/${intro.letsgochris.image}`}
              alt={`${intro.letsgochris.name} ${t('markAlt')}`}
              width={60}
              height={60}
              className="size-12 shrink-0 dark:"
            />
            <div>
              <p className="text-xs font-medium uppercase text-muted-foreground">
                {t('studio')}
              </p>
              <p className="mt-1 font-display font-medium text-lg">
                {intro.letsgochris.name}
              </p>
            </div>
          </div>

          <p className="leading-7 text-muted-foreground">
            {t('studioText')}
          </p>

          <div className="grid grid-cols-2 gap-4 border-t border-border pt-4">
            {[
              {
                label: t('infoStudioLabel'),
                value: intro.letsgochris.name,
                font: 'semibold' as string | undefined,
              },
              {
                label: t('infoFoundedLabel'),
                value: t('infoFoundedValue'),
                font: undefined as string | undefined,
              },
            ].map((info) => (
              <div key={info.label} className="flex flex-col gap-1.5">
                <span className="text-xs uppercase text-muted-foreground">
                  {info.label}
                </span>
                <span className={info.font ? `font-${info.font}` : undefined}>
                  {info.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
