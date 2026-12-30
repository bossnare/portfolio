'use client';

import { useId, useState } from 'react';
import { useTranslations } from 'next-intl';
import { FolderKanban, Layers3, Rocket, Sparkles } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Pill } from '@/src/components/ui/pill';

type Step = {
  title: string;
  description: string;
  tags: string[];
};

// Icons by step order. Texts live in messages/*.json under `Works.method`.
const stepIcons: LucideIcon[] = [Sparkles, Layers3, FolderKanban, Rocket];

export function HowIWork() {
  const t = useTranslations('Works.method');
  const baseId = useId();
  const steps = t.raw('steps') as Step[];
  const [active, setActive] = useState(0);
  const progress = ((active + 1) / steps.length) * 100;

  return (
    <section
      aria-labelledby={`${baseId}-title`}
      className="flex flex-col gap-5"
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-5">
          <Pill>{t('pill')}</Pill>
          <h2
            id={`${baseId}-title`}
            className="font-display text-3xl font-extrabold leading-none tracking-tight md:text-6xl"
          >
            {t('title')}
          </h2>
        </div>
        <p className="max-w-sm text-base text-muted-foreground md:text-lg">
          {t('lead')}
        </p>
      </div>

      {/* One seamless strip: no gaps, only thin dividers */}
      <ol className="mt-6 flex flex-col overflow-hidden rounded-3xl border border-border bg-card md:h-104 md:flex-row">
        {steps.map(({ title, description, tags }, i) => {
          const Icon = stepIcons[i];
          const isActive = i === active;

          return (
            <li
              data-ripple
              key={title}
              onMouseEnter={() => setActive(i)}
              className={`relative overflow-hidden border-t border-border first:border-t-0 md:basis-0 md:border-t-0 md:border-l md:first:border-l-0 md:transition-[flex-grow] md:duration-500 md:ease-out motion-reduce:transition-none ${
                isActive ? 'md:grow-[3.2]' : 'md:grow'
              }`}
            >
              {/* Soft glow, primary only */}
              {isActive && (
                <>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-primary/20 blur-3xl"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-6 top-2 hidden select-none font-display text-[10rem] font-extrabold leading-none text-primary/10 md:block"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </>
              )}

              <div className="relative flex gap-4 p-5 md:h-full md:flex-col md:justify-between md:p-6">
                <div
                  className={`grid size-12 shrink-0 place-items-center rounded-full border bg-background text-primary transition-colors ${
                    isActive ? 'border-primary' : 'border-border'
                  }`}
                >
                  <Icon className="size-5" aria-hidden="true" />
                </div>

                <div className="flex flex-col">
                  <span className="font-display text-[13px] font-medium tracking-wide text-primary">
                    {isActive ? `${t('step')} ` : ''}
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <h3
                    className={`mt-1 font-display font-bold leading-tight tracking-tight ${
                      isActive
                        ? 'text-2xl md:text-4xl'
                        : 'text-xl text-foreground/80'
                    }`}
                  >
                    {/* Whole panel is the hit area */}
                    <button
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={`${baseId}-step-${i}`}
                      onClick={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      className="text-left after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-primary"
                    >
                      {title}
                    </button>
                  </h3>

                  <div
                    id={`${baseId}-step-${i}`}
                    className={isActive ? 'block' : 'hidden'}
                  >
                    <p className="mt-3 max-w-sm text-muted-foreground">
                      {description}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-lg border border-border px-3 py-0.5 text-sm text-muted-foreground"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {/* Progress line (desktop) */}
      <div aria-hidden="true" className="mt-4 hidden flex-col gap-3 md:flex">
        <div className="relative h-px bg-border">
          <span
            style={{ width: `${progress}%` }}
            className="absolute -top-px left-0 h-0.75 rounded-full bg-primary transition-[width] duration-500 ease-out motion-reduce:transition-none"
          />
        </div>
        <div className="flex justify-between text-sm text-muted-foreground">
          {steps.map((s, i) => (
            <span key={s.title} className={i === active ? 'text-primary' : ''}>
              {s.title}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
