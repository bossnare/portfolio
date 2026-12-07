import { ChevronRight } from 'lucide-react';
import {
  Section,
  SectionContent,
  SectionHeader,
  SectionLinkButton,
  SectionParagraphe,
  SectionTitle,
} from '../Section';
import { works } from '@/src/data/works';
import { ProjectCard } from './ProjectCard';
import { useTranslations } from 'next-intl';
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
          <ChevronRight className="size-5" />
          </Link>
        </div>
        <SectionParagraphe>
            {t('featuredText')}
        </SectionParagraphe>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {works.slice(0, 3).map((work) => (
          <ProjectCard key={work.id} work={work} />
        ))}
      </div>
    </Section>
  );
}
