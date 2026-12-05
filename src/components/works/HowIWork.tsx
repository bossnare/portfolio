'use client';

import { useState } from 'react';
import { FolderKanban, Layers3, Rocket, Sparkles } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type Step = {
  title: string;
  description: string;
  icon: LucideIcon;
  tags: string[];
};

// Renamed from `process` to avoid shadowing Node's global `process`.
const steps: Step[] = [
  {
    title: 'Discover',
    description:
      'I start with the problem, the audience and the goal, so every decision that follows has a clear reason.',
    icon: Sparkles,
    tags: ['Brief', 'Research'],
  },
  {
    title: 'Design',
    description:
      'I shape a clear structure, modern visuals and a cohesive journey, then test it early on real screens.',
    icon: Layers3,
    tags: ['Layout', 'Prototype'],
  },
  {
    title: 'Build',
    description:
      'I turn the design into a fast, maintainable product, with typed code and accessibility built in.',
    icon: FolderKanban,
    tags: ['Code', 'Test'],
  },
  {
    title: 'Launch',
    description:
      'I ship with care, then measure and keep improving, because a launch is a beginning, not the end.',
    icon: Rocket,
    tags: ['Deploy', 'Iterate'],
  },
];

const pillCn =
  'w-fit rounded-lg border border-border px-3.5 py-1.5 text-sm text-muted-foreground';

export function HowIWork() {
  const [active, setActive] = useState(0);
  const progress = ((active + 1) / steps.length) * 100;

  return (
    <section aria-labelledby="how-i-work" className="flex flex-col gap-5">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-5">
          <span className={pillCn}>Method</span>
          <h2
            id="how-i-work"
            className="font-display text-3xl font-extrabold leading-none tracking-tight md:text-6xl"
          >
            How I work.
          </h2>
        </div>
        <p className="max-w-sm text-base text-muted-foreground md:text-lg">
          A simple process, from the first idea to a launch I can stand behind.
        </p>
      </div>

      {/* One seamless strip: no gaps, only thin dividers */}
      <ol className="mt-6 flex flex-col overflow-hidden rounded-3xl border border-border bg-card md:h-104 md:flex-row">
        {steps.map(({ title, description, icon: Icon, tags }, i) => {
          const isActive = i === active;

          return (
            <li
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
                    {isActive ? 'Step ' : ''}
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
                      aria-controls={`step-${i}`}
                      onClick={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      className="text-left after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-primary"
                    >
                      {title}
                    </button>
                  </h3>

                  <div
                    id={`step-${i}`}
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