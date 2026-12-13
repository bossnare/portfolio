import { Award } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { Education } from '@/src/data/education';

type EducationCardProps = {
  education: Education;
};

/** Content of one education entry (the parent provides the <li> and the grid). */
export function EducationCard({ education }: EducationCardProps) {
  const t = useTranslations(`About.education.items.${education.key}`);

  return (
    <>
      <p className="text-sm font-medium text-muted-foreground">
        {education.period}
      </p>

      <div className="space-y-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <h3 className="font-medium text-foreground">{t('title')}</h3>
            <p className="text-primary font-medium">{t('school')}</p>
            <p className="text-sm text-muted-foreground">{t('description')}</p>
          </div>

          <p className="inline-flex space-x-1 w-fit items-center rounded border border-border px-1 py-0.5 text-xs tracking-[0.08em] text-muted-foreground">
            <Award aria-hidden="true" className="size-4 text-primary" />{' '}
            <span>{t('degree')}</span>
          </p>
        </div>
      </div>
    </>
  );
}
