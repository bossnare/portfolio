'use client';

import { useLayoutEffect } from 'react';
import { useTheme } from 'next-themes';

/**
 * When the locale changes, the `[locale]` layout remounts and React rewrites
 * <html className>, dropping the `dark` class that next-themes had added.
 * next-themes only puts it back in a useEffect (after paint), hence the
 * one-frame flash of light mode.
 *
 * useLayoutEffect runs before the browser paints, so the class is restored
 * with no visible flash.
 */
export function ThemeClassKeeper() {
  const { resolvedTheme } = useTheme();

  useLayoutEffect(() => {
    if (!resolvedTheme) return;
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(resolvedTheme);
    root.style.colorScheme = resolvedTheme;
  }, [resolvedTheme]);

  return null;
}