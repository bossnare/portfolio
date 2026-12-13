import type { LucideIcon } from 'lucide-react';

type ExpertiseCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export function ExpertiseCard({
  title,
  description,
  icon: Icon,
}: ExpertiseCardProps) {
  return (
    <article className="p-5 border rounded-lg shadow-md border-border bg-background/80">
      <div className="mb-4 inline-flex rounded-md border border-border bg-muted/80 p-2.5">
        <Icon aria-hidden="true" className="size-5 text-foreground" />
      </div>
      <h2 className="mb-2 text-lg font-semibold text-foreground">{title}</h2>
      <p className="text-sm leading-6 text-muted-foreground">{description}</p>
    </article>
  );
}
