import { cn } from '@/src/lib/utils';

type TagProps = {
  className?: string;
  children?: React.ReactNode;
};

export function Tag({ className, children }: TagProps) {
  return (
    <span
      className={cn(
        'px-3 py-1 text-sm border rounded-md border-border',
        className
      )}
    >
      {children}
    </span>
  );
}
