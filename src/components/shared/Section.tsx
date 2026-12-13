import { Link } from '@/src/i18n/navigation';
import { cn } from '@/src/lib/utils';

type SectionProps = React.ComponentProps<'section'>;

export function Section({ className, children, ...props }: SectionProps) {
  return (
    <section
      className={cn(
        'mx-auto w-full max-w-[1170px] px-5 lg:px-0 dark:bg-black pt-12 pb-8',
        className
      )}
      {...props}
    >
      {children}
    </section>
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-2xl md:text-3xl font-medium">{children}</h2>;
}

export function SectionParagraphe({ children }: { children: React.ReactNode }) {
  return <p className="text-sm text-muted-foreground">{children}</p>;
}

export function SectionLinkButton({
  href = '#',
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1 text-sm rounded md:px-1 text-muted-foreground hover:text-foreground hover:bg-muted active:bg-muted active:opacity-80"
    >
      {children}
    </Link>
  );
}
