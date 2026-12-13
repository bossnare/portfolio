import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'fr'],
  defaultLocale: 'en',
  // English keeps its current URLs (/about, /works...), French lives under /fr.
  // This preserves existing SEO and makes the change non-breaking for EN.
  localePrefix: 'as-needed',
});

export type Locale = (typeof routing.locales)[number];
