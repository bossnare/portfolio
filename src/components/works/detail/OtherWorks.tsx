import { MoveRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Pill } from '@/src/components/ui/pill';
import { sectionTitleCn } from '@/src/components/works/detail/WorkOverview';
import { WorkLogo } from '@/src/components/works/WorkLogo';
import type { Work } from '@/src/data/works';
import { Link } from '@/src/i18n/navigation';

export function OtherWorks({ works }: { works: Work[] }) {
  const t = useTranslations('WorkDetail');
  const tTerms = useTranslations('WorkTerms');

  if (works.length === 0) return null;

  return (
    <section className="flex flex-col gap-5">
      <Pill>{t('more')}</Pill>
      <h2 className={sectionTitleCn}>{t('otherWorks')}</h2>
      <ul className="flex flex-col border-t border-border">
        {works.map((other) => (
          <li key={other.id} className="border-b border-border">
            <Link
              data-ripple
              href={`/works/${other.id}`}
              className="flex items-center gap-4 py-4 transition-colors group active:opacity-70"
            >
              <WorkLogo work={other} />
              <div className="flex flex-col min-w-0 grow">
                <span className="text-lg font-bold truncate transition-colors font-display group-hover:text-primary">
                  {other.brandName}
                </span>
                <span className="text-sm text-muted-foreground">
                  {tTerms(`type.${other.type}`)}
                </span>
              </div>
              <span
                aria-hidden="true"
                className="grid transition-colors border rounded-full size-11 shrink-0 place-items-center border-border group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
              >
                <MoveRight className="size-4.5" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
