import { useTranslations } from 'next-intl';
import { softSkills } from '@/src/data/soft-skills';

export function SoftSkills() {
  const t = useTranslations('About.softSkills');

  return (
    <section
      id="soft-skills"
      className="flex flex-col items-start justify-center w-full gap-8 pb-16 md:gap-10 md:items-center"
    >
      <div className="space-y-4 md:text-center">
        <h2 className="max-w-md text-3xl">{t('title')}</h2>
        <p className="max-w-md text-sm text-muted-foreground">
          {t('description')}
        </p>
      </div>

      <ul className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {softSkills.map((softSkill) => (
          <li key={softSkill.key} className="flex flex-col items-center gap-2">
            <div className="p-4 size-full flex flex-col gap-3 shadow-sm bg-muted dark:bg-muted/80 dark:text-neutral-300 rounded-lg">
              <softSkill.icon aria-hidden="true" className="size-6" />
              <div className="flex flex-col gap-2">
                <span className="font-medium">
                  {t(`items.${softSkill.key}.title`)}
                </span>
                <span className="text-muted-foreground text-sm max-w-xs">
                  {t(`items.${softSkill.key}.hintProof`)}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
