import { cn } from '@/src/lib/utils';

/** Small outlined label used as a section marker (e.g. "Overview", "Method"). */
export function Pill({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      className={cn(
        'w-fit rounded-lg border border-border px-3.5 py-1.5 text-sm text-muted-foreground',
        className
      )}
      {...props}
    />
  );
}
