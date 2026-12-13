'use client';

import { useLocale } from 'next-intl';
import { useNavigation } from '@/src/hooks/use-navigation';
import { getPathname } from '@/src/i18n/navigation';
import { cn } from '@/src/lib/utils';
import { handleWait } from '@/src/utils/handle-wait';

type Props = React.ComponentProps<'a'>;

const baseCn = 'flex items-center justify-center gap-3';

/** Internal link: crawlable, locale-aware href; the click goes through the router. */
export function OpenLink({
  children,
  onClick,
  className,
  href = '#',
  ...props
}: Props) {
  const { goTo } = useNavigation();
  const locale = useLocale();
  const localizedHref = href.startsWith('/')
    ? getPathname({ href, locale })
    : href;

  return (
    <a
      href={localizedHref}
      onClick={(e) => {
        e.preventDefault();
        onClick?.(e);
        handleWait(() => goTo({ href }), 200);
      }}
      className={cn(baseCn, className)}
      {...props}
    >
      {children}
    </a>
  );
}

/** External link: opens in a new tab (the click handler uses window.open with noopener). */
export function OpenExternalLink({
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
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => {
        e.preventDefault();
        onClick?.(e);
        handleWait(() => goTo({ href, openExternal: true }), 200);
      }}
      className={cn(baseCn, className)}
      {...props}
    >
      {children}
    </a>
  );
}
