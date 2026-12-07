'use client';

import { cn } from '../lib/utils';
import { handleWait } from '../utils/handle-wait';
import { useNavigation } from '@/src/hooks/use-navigation';
import { getPathname } from '@/src/i18n/navigation';
import { useLocale } from 'next-intl';

type Props = React.ComponentProps<'a'>;

function OpenLink({
  children,
  onClick,
  className,
  href = '#',
  ...props
}: Props) {
  const { goTo } = useNavigation();
  const locale = useLocale();
  // Crawlable, locale-aware href (the click itself is handled by the router).
  const localizedHref = href.startsWith('/')
    ? getPathname({ href, locale })
    : href;

  return (
    <a
      href={localizedHref}
      onClick={(e) => {
        e.preventDefault();
        onClick?.(e);
        handleWait(() => goTo({ href: href }), 200);
      }}
      className={cn('flex items-center justify-center gap-3', className)}
      {...props}
    >
      {children}
    </a>
  );
}

function OpenExternalLink({
  children,
  className,
  onClick,
  href = '#',
  ...props
}: Props) {
  const { goTo } = useNavigation();

  return (
    <a
      href={href}
      onClick={(e) => {
        e.preventDefault();
        onClick?.(e);
        handleWait(() => goTo({ href: href, openExternal: true }), 200);
      }}
      className={cn('flex items-center justify-center gap-3', className)}
      {...props}
    >
      {children}
    </a>
  );
}

export { OpenLink, OpenExternalLink };
