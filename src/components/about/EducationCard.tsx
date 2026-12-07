import type { Education } from '@/src/data/education';
import { Award } from 'lucide-react';
import { useTranslations } from 'next-intl';

type EducationProps = {
  education: Education;
};

export function EducationCard({ education }: EducationProps) {
  const t = useTranslations(`About.education.items.${education.key}`);

  return (
    <>
      <div className="text-sm font-medium text-muted-foreground">
        {education.period}
      </div>

      <div className="space-y-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <p className="text- font-medium text-foreground">
              {t('title')}
            </p>
            <p className="text-primary font-medium">{t('school')}</p>
            <p className="text-sm text-muted-foreground">
              {t('description')}
            </p>
          </div>

          <span className="inline-flex space-x-1 w-fit items-center rounded border border-border px-1 py-0.5 text-xs tracking-[0.08em] text-muted-foreground">
            <Award className="size-4 text-primary" />{' '}
            <span>{t('degree')}</span>
          </span>
        </div>
      </div>
    </>
  );
}
