import { Link } from '@/src/i18n/navigation';
import type { ComponentProps } from 'react';
import type { VariantProps } from 'class-variance-authority';
import { cn } from '@/src/lib/utils';
import { buttonVariants } from '@/src/components/ui/button';

type ButtonLinkProps = ComponentProps<typeof Link> &
  VariantProps<typeof buttonVariants>;

/** A next/link that looks like a Button. */
export function ButtonLink({
  className,
  variant,
  size,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      data-ripple=""
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
