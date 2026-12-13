import { useTranslations } from 'next-intl';
import { Pill } from '@/src/components/ui/pill';
import { Tag } from '@/src/components/ui/tag';
import type { Work } from '@/src/data/works';

type Feature = { title: string; description: string };

export const sectionTitleCn =
  'font-display text-2xl md:text-3xl font-bold leading-tight tracking-tight max-w-2xl';

export function WorkOverview({ work }: { work: Work }) {
  const t = useTranslations('WorkDetail');
  const tItem = useTranslations(`WorkItems.${work.id}`);
  const features = tItem.raw('features') as Feature[];

  return (
    <section className="flex flex-col gap-5">
      <Pill>{t('overviewPill')}</Pill>
      <h2 className={sectionTitleCn}>{t('overviewTitle')}</h2>
      <p className="max-w-xl text-base md:text-lg text-muted-foreground">
        {tItem('overview')}
      </p>

      <ol className="flex flex-col max-w-2xl mt-4 border-t border-border">
        {features.map((feature, i) => (
          <li
            key={feature.title}
            className="flex gap-4 py-5 border-b border-border md:gap-6"
          >
            <span
              aria-hidden="true"
              className="min-w-7 pt-0.5 font-display text-sm font-medium text-primary"
            >
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="flex flex-col gap-1">
              <h3 className="text-lg font-semibold font-display md:text-xl">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="flex flex-col gap-3 mt-6">
        <h3 className="text-sm font-normal text-muted-foreground font-sans!">
          {t('technologies')}
        </h3>
        <ul className="flex flex-wrap gap-2">
          {work.technologies.map((tech) => (
            <li key={tech.name}>
              <Tag>{tech.name}</Tag>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
