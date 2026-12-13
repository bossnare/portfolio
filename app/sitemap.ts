import type { MetadataRoute } from 'next';
import { works } from '@/src/data/works';
import { routing } from '@/src/i18n/routing';
import { BASE_URL, localizedPath } from '@/src/i18n/seo';

type Page = {
  path: string;
  changeFrequency: 'monthly';
  priority: number;
  lastModified?: Date;
};

const pages: Page[] = [
  { path: '/', changeFrequency: 'monthly', priority: 1, lastModified: new Date() },
  { path: '/about', changeFrequency: 'monthly', priority: 0.8, lastModified: new Date() },
  { path: '/works', changeFrequency: 'monthly', priority: 0.9, lastModified: new Date() },
  { path: '/experience', changeFrequency: 'monthly', priority: 0.8, lastModified: new Date() },
  { path: '/contact', changeFrequency: 'monthly', priority: 0.9, lastModified: new Date() },
  ...works.map((work) => ({
    path: `/works/${work.id}`,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  })),
  { path: '/cv', changeFrequency: 'monthly', priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  // One entry per locale, each one pointing to all its language versions (hreflang).
  const localizedEntries: MetadataRoute.Sitemap = pages.flatMap((page) =>
    routing.locales.map((locale) => ({
      url: `${BASE_URL}${localizedPath(locale, page.path) === '/' ? '' : localizedPath(locale, page.path)}`,
      lastModified: page.lastModified,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((l) => [
            l,
            `${BASE_URL}${localizedPath(l, page.path) === '/' ? '' : localizedPath(l, page.path)}`,
          ])
        ),
      },
    }))
  );

  return [
    ...localizedEntries,
    {
      url: `${BASE_URL}/christo_razafimanga_cv.pdf`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ];
}
