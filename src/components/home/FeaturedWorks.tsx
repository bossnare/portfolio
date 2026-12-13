import { ChevronRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import {
  Section,
  SectionParagraphe,
  SectionTitle,
} from '@/src/components/shared/Section';
import { ProjectCard } from '@/src/components/works/ProjectCard';
import { sortedWorks } from '@/src/data/works';
import { Link } from '@/src/i18n/navigation';

export function FeaturedWorks() {
  const t = useTranslations('Home');

  return (
    <Section id="featured-projects" className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <SectionTitle>{t('featuredTitle')}</SectionTitle>
          <Link
            href="/works"
            className="inline-flex items-center gap-1 text-sm rounded md:px-1 text-muted-foreground hover:text-foreground hover:bg-muted active:bg-muted active:opacity-80"
          >
            {t('viewAll')}
            <ChevronRight aria-hidden="true" className="size-5" />
          </Link>
        </div>
        <SectionParagraphe>{t('featuredText')}</SectionParagraphe>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sortedWorks.slice(0, 3).map((work) => (
          <li key={work.id}>
            <ProjectCard work={work} className="h-full" />
          </li>
        ))}
      </ul>
    </Section>
  );
}
