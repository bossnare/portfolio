'use client';

import { MoveRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { MaskedIcon } from '@/src/components/shared/MaskedIcon';
import { OpenExternalLink, OpenLink } from '@/src/components/shared/AppLinks';
import { Tag } from '@/src/components/ui/tag';
import { isPersonal, type Work } from '@/src/data/works';
import { Link } from '@/src/i18n/navigation';
import { cn } from '@/src/lib/utils';

type ProjectCardProps = {
  work: Work;
  className?: string;
};

// Round arrow button: fills with the accent on card hover / press.
const arrowCn =
  'relative z-20 grid size-11 shrink-0 place-items-center rounded-full border border-border ' +
  'transition-all duration-300 motion-reduce:transition-none ' +
  'group-hover:border-secondary group-hover:bg-secondary group-hover:text-secondary-foreground ' +
  'group-focus-within:border-secondary group-focus-within:bg-secondary group-focus-within:text-secondary-foreground ' +
  'hover:scale-105 active:scale-95 active:bg-secondary active:text-secondary-foreground';

const arrowIconCn =
  'size-[18px] transition-transform duration-300 motion-reduce:transition-none group-hover:-rotate-45 active:-rotate-45';

/**
 * Project card. The whole card is clickable through a "stretched link" on the
 * title (one real <a>, keyboard and screen-reader friendly); the arrow button
 * sits above it and opens the live site for personal projects.
 */
export function ProjectCard({ work, className }: ProjectCardProps) {
  const t = useTranslations('ProjectCard');
  const tItem = useTranslations(`WorkItems.${work.id}`);
  const tTerms = useTranslations('WorkTerms');
  const href = `/works/${work.id}`;
  const hasLiveSite = Boolean(isPersonal(work) && work.link);

  return (
    <article
      data-ripple
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card',
        'transition-[border-color,transform] duration-300 motion-reduce:transition-none',
        'hover:border-secondary/40 active:border-secondary/40 active:scale-[0.985]',
        'has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-secondary',
        'before:absolute before:inset-0 active:before:opacity-100 before:opacity-0 before:bg-muted/50 before:z-12 before:pointer-events-none',
        className
      )}
    >
      {/* Cover: clean, no blur overlay */}
      <div className="relative m-2 aspect-16/10 overflow-hidden rounded-[9px] bg-muted">
        <Tag className="absolute bg-black/55 top-3 left-3 text-white border-white/20 backdrop-blur-md rounded-full text-[13px] z-10">
          {tTerms(`type.${work.type}`)}
        </Tag>
        <Image
          quality={95}
          src={`/images/${work.coverImage}`}
          alt={t('previewAlt', { name: work.brandName })}
          fill
          sizes="(min-width: 1000px) 33vw, (min-width: 760px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out motion-reduce:transition-none group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-linear-to-t from-black/40 to-transparent"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 gap-3 px-5 pt-3">
        <div className="flex items-center gap-3">
          <div
            style={{ backgroundColor: work.color }}
            className="grid size-10 shrink-0 place-items-center rounded-xl"
          >
            {work.logoIcon && (
              <MaskedIcon
                style={{ backgroundColor: work.textColor }}
                icon={work.logoIcon}
                className="size-5"
              />
            )}
          </div>
          <h3 className="text-xl font-semibold leading-tight tracking-tight">
            <Link
              href={href}
              aria-label={t('ariaDetails', { name: work.brandName })}
              className="focus-visible:outline-none after:absolute after:inset-0 after:z-10"
            >
              {work.brandName}
            </Link>
          </h3>
        </div>

        <p className="line-clamp-2 text-[15px] leading-6 text-muted-foreground">
          {tItem('description')}
        </p>
        <ul className="flex flex-wrap gap-2">
          {work.technologies.map((tech) => (
            <li key={tech.name}>
              <Tag className="text-xs">{tech.name}</Tag>
            </li>
          ))}
        </ul>
      </div>

      {/* Footer / CTA */}
      <div className="flex items-center justify-between py-4 mx-5 mt-4 border-t border-border">
        <span className="font-semibold transition-colors duration-300 group-hover:text-secondary">
          {hasLiveSite ? t('viewWork') : t('viewDetails')}
        </span>

        {hasLiveSite ? (
          <OpenExternalLink
            href={work.link}
            aria-label={t('open', { name: work.brandName })}
            className={arrowCn}
          >
            <MoveRight aria-hidden="true" className={arrowIconCn} />
          </OpenExternalLink>
        ) : (
          <OpenLink
            href={href}
            aria-label={t('openDetails', { name: work.brandName })}
            className={arrowCn}
          >
            <MoveRight aria-hidden="true" className={arrowIconCn} />
          </OpenLink>
        )}
      </div>
    </article>
  );
}
