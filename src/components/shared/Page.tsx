import { cn } from '@/src/lib/utils';

type PageProps = React.ComponentProps<'div'>;

/** Width/spacing wrapper for a page. The <main> landmark lives in the layout. */
export function Page({ className, children, ...props }: PageProps) {
  return (
    <div
      className={cn(
        'w-full max-w-6xl px-4 mx-auto space-y-6 md:pt-14 md:px-0',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
