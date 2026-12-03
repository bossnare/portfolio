'use client';

import { MoveRight } from 'lucide-react';
import Image from 'next/image';
import type { KeyboardEvent } from 'react';
import type { Work } from '@/src/data/works';
import { OpenExternalLink, OpenLink } from '../link';
import { useNavigation } from '@/src/hooks/use-navigation';
import { MaskedIcon } from '@/src/components/MaskedIcon';
import { cn } from '@/src/lib/utils';

type WorkCardProps = {
  work: Work;
  className?: string;
};

// Round arrow button: fills with the accent on card hover / press.
const arrowCn =
  'grid size-11 shrink-0 place-items-center rounded-full border border-border ' +
  'transition-all duration-300 motion-reduce:transition-none ' +
  'group-hover:border-secondary group-hover:bg-secondary group-hover:text-secondary-foreground ' +
  'group-focus-visible:border-secondary group-focus-visible:bg-secondary group-focus-visible:text-secondary-foreground ' +
  'hover:scale-105 active:scale-95 active:bg-secondary';

const arrowIconCn =
  'size-[18px] transition-transform duration-300 motion-reduce:transition-none group-hover:-rotate-45 active:-rotate-45';

export function ProjectCard({ work, className }: WorkCardProps) {
  const { goTo } = useNavigation();
  const href = `/works/${work.id}`;

  const open = () => goTo({ href });
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return; // ignore keys from inner links
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      open();
    }
  };

  return (
    <div
      role="link"
      tabIndex={0}
      title={work.brandName}
      aria-label={`${work.brandName}, ${work.personal ? 'view work' : 'view details'}`}
      onClick={open}
      onKeyDown={onKeyDown}
      className={cn(
        'group relative flex cursor-pointer flex-col overflow-hidden rounded-xl border border-border bg-card',
        'transition-[border-color,transform] duration-300 motion-reduce:transition-none',
        'hover:border-secondary/40 active:scale-[0.985]',
        'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary',
        'before:absolute before:inset-0 active:before:opacity-100 before:opacity-0 before:bg-muted/50 before:z-12 before:pointer-events-none',
        className
      )}
    >
      {/* Cover: clean, no blur overlay */}
      <div className="relative m-2 aspect-16/10 overflow-hidden rounded-[9px] bg-muted">
        <span className="absolute bg-black/55 top-3 left-3 border border-white/20 backdrop-blur-md rounded-full py-1 text-[13px] z-10 px-3">
          {work.category}
        </span>
        <Image
          src={`/images/${work.coverImage}`}
          alt={`${work.brandName} preview`}
          fill
          sizes="(min-width: 1000px) 33vw, (min-width: 760px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out motion-reduce:transition-none group-hover:scale-105"
        />
        <div className="absolute inset-0 pointer-events-none bg-linear-to-t from-black/40 to-transparent" />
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
            {work.brandName}
          </h3>
        </div>

        <p className="line-clamp-2 text-[15px] leading-6 text-muted-foreground">
          {work.description}
        </p>
        <ul className="flex flex-wrap gap-2">
          {work.technologies.map((tech) => (
            <li
              key={tech}
              className="px-3 py-1 text-xs border rounded-md border-border backdrop-blur-md"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>

      {/* Footer / CTA */}
      <div className="flex items-center justify-between py-4 mx-5 mt-4 border-t border-border">
        <span className="font-semibold transition-colors duration-300 group-hover:text-secondary">
          {work.personal ? 'View work' : 'View details'}
        </span>

        {work.personal ? (
          <OpenExternalLink
            href={work.link}
            aria-label={`Open ${work.brandName}`}
            onClick={(e) => e.stopPropagation()}
            className={arrowCn}
          >
            <MoveRight className={arrowIconCn} />
          </OpenExternalLink>
        ) : (
          <OpenLink
            href={href}
            aria-label={`Open ${work.brandName} details`}
            onClick={(e) => e.stopPropagation()}
            className={arrowCn}
          >
            <MoveRight className={arrowIconCn} />
          </OpenLink>
        )}
      </div>
    </div>
  );
}
