import { ArrowUpRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { OpenExternalLink } from '@/src/components/shared/AppLinks';
import { MaskedIcon } from '@/src/components/shared/MaskedIcon';
import { Pill } from '@/src/components/ui/pill';
import { WorkLogo } from '@/src/components/works/WorkLogo';
import { isPersonal, type Work } from '@/src/data/works';

/** Title block of a work page: logo, category, <h1>, lead and the call-to-action links. */
export function WorkHeader({ work }: { work: Work }) {
  const t = useTranslations('WorkDetail');
  const tItem = useTranslations(`WorkItems.${work.id}`);
  const tTerms = useTranslations('WorkTerms');

  return (
    <header className="flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <WorkLogo work={work} />
        <Pill>{tTerms(`type.${work.type}`)}</Pill>
      </div>

      <h1 className="font-display text-4xl md:text-6xl font-extrabold leading-[1.02] tracking-tight">
        {work.brandName}
      </h1>

      <p className="max-w-xl text-base md:text-lg text-muted-foreground">
        {tItem('description')}
      </p>

      {isPersonal(work) && (
        <div className="flex flex-wrap items-center gap-3 mt-2">
          {work.link && (
            <OpenExternalLink
              data-ripple
              href={work.link}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 font-display font-semibold text-primary-foreground transition hover:brightness-110 active:scale-[0.98] active:opacity-80"
            >
              {t('visitLive')}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </OpenExternalLink>
          )}
          {work.github && (
            <OpenExternalLink
              data-ripple
              href={work.github}
              aria-label={t('sourceAria', { name: work.brandName })}
              className="inline-flex items-center justify-center h-12 gap-2 px-5 font-medium transition-colors border rounded-full border-border hover:border-primary/50 hover:text-primary active:opacity-70"
            >
              <MaskedIcon className="size-4 bg-current!" icon="github.svg" />
              {t('sourceCode')}
            </OpenExternalLink>
          )}
        </div>
      )}
    </header>
  );
}
