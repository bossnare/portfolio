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
  return (
    <section aria-labelledby="how-i-work" className="flex flex-col gap-5">
      <span className={pillCn}>Method</span>

      <h2
        id="how-i-work"
        className="text-2xl font-semibold leading-tight tracking-tight font-display"
      >
        How I work.
      </h2>

      <p className="max-w-md text-base text-muted-foreground md:text-lg">
        A simple process, from the first idea to a launch I can stand behind.
      </p>

      <ol className="flex flex-col mt-6 md:grid md:grid-cols-4 md:gap-8">
        {steps.map(({ title, description, icon: Icon, tags }, i) => {
          const isLast = i === steps.length - 1;

          return (
            <li key={title} className="flex gap-5 md:flex-col md:gap-6">
              {/* Rail: vertical on mobile, horizontal on desktop */}
              <div className="flex flex-col items-center md:w-full md:flex-row">
                <div
                  className={`relative z-10 grid size-12 shrink-0 place-items-center rounded-full border bg-background text-primary ${
                    isLast ? 'border-primary' : 'border-border'
                  }`}
                >
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                {!isLast && (
                  <div
                    aria-hidden="true"
                    className="my-1.5 w-px flex-1 bg-border md:mx-3 md:my-0 md:h-px md:w-auto"
                  />
                )}
              </div>

              <div className="flex flex-col pt-1 pb-10 md:pb-0 md:pt-0">
                <span className="font-display text-[13px] font-medium tracking-wide text-muted-foreground">
                  Step {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-1 text-xl font-semibold leading-tight tracking-tight font-display">
                  {title}
                </h3>
                <p className="mt-2 text-muted-foreground">{description}</p>

                <ul className="flex flex-wrap gap-2 mt-4">
                  {tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md border border-border px-2.5 py-0.5 text-[13px] text-muted-foreground"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
