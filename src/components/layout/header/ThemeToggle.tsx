'use client';

import { Moon, Sun } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import { useSyncExternalStore } from 'react';
import { Button } from '../../ui/button';

const subscribe = () => () => {};

export function ThemeToggle() {
  const t = useTranslations('Theme');
  const { resolvedTheme, setTheme } = useTheme();
  // false on the server and during hydration, true afterwards: avoids a theme mismatch flash.
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
  const isDark = resolvedTheme === 'dark';

  return (
    <Button
      size="icon"
      variant="outline"
      className="md:size-10"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={mounted ? (isDark ? t('toLight') : t('toDark')) : t('toggle')}
    >
      {mounted &&
        (isDark ? (
          <Sun aria-hidden="true" className="size-4.5" />
        ) : (
          <Moon aria-hidden="true" className="size-4.5" />
        ))}
    </Button>
  );
}
