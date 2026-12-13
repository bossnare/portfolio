import { routing, type Locale } from '@/src/i18n/routing';

const BASE_URL = 'https://christorazafimanga.is-a.dev';

/** Path of a page for a given locale (default locale has no prefix). */
export function localizedPath(locale: Locale, path: string) {
  const clean = path === '/' ? '' : path;
  if (locale === routing.defaultLocale) return clean || '/';
  return `/${locale}${clean}`;
}

/** canonical + hreflang alternates, to use in generateMetadata. */
export function localizedAlternates(locale: Locale, path: string) {
  return {
    canonical: localizedPath(locale, path),
    languages: {
      ...Object.fromEntries(
        routing.locales.map((l) => [l, localizedPath(l, path)])
      ),
      'x-default': localizedPath(routing.defaultLocale, path),
    },
  };
}

export const OG_LOCALE: Record<Locale, string> = {
  en: 'en_US',
  fr: 'fr_FR',
};

export { BASE_URL };
