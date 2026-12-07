'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useTranslations } from 'next-intl';
import { useSyncExternalStore } from 'react';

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
    <button
      className="flex items-center justify-center border rounded-full size-11 md:size-10 hover:bg-accent border-input active:bg-accent"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={
        mounted
          ? isDark
            ? t('toLight')
            : t('toDark')
          : t('toggle')
      }
    >
      {mounted &&
        (isDark ? (
          <Sun aria-hidden className="size-4.5" />
        ) : (
          <Moon aria-hidden className="size-4.5" />
        ))}
    </button>
  );
}
