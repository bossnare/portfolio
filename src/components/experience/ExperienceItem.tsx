import { Tag } from '@/src/components/ui/tag';

export type Experience = {
  period: string;
  type: string;
  role: string;
  company: string;
  summary: string;
  highlights: string[];
};

export function ExperienceItem({ item }: { item: Experience }) {
  return (
    <article className="grid gap-5 rounded-lg border border-border bg-card/80 p-5 md:grid-cols-[160px_1fr] md:p-6">
      <p className="text-sm font-medium text-muted-foreground">{item.period}</p>

      <div className="space-y-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-foreground font-display">
              {item.role}
            </h2>
            <p className="text-sm text-muted-foreground">{item.company}</p>
          </div>

          <Tag className="inline-flex w-fit text-xs px-2.5 items-center rounded-full uppercase tracking-[0.08em] text-muted-foreground">
            {item.type}
          </Tag>
        </div>

        <p className="max-w-2xl text-sm leading-7 text-muted-foreground">
          {item.summary}
        </p>

        <ul className="flex flex-wrap gap-2">
          {item.highlights.map((highlight) => (
            <li key={highlight}>
              <Tag className="text-xs rounded-full bg-muted/80 text-foreground">
                {highlight}
              </Tag>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
