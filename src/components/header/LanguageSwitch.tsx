'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname } from '@/src/i18n/navigation';
import { routing } from '@/src/i18n/routing';
import { cn } from '@/src/lib/utils';

const labels: Record<(typeof routing.locales)[number], string> = {
  en: 'EN',
  fr: 'FR',
};

const names: Record<(typeof routing.locales)[number], string> = {
  en: 'English',
  fr: 'Français',
};

/**
 * Simple pill switch. Each option is a real link (/about <-> /fr/about),
 * so both languages are crawlable and the switch works without JavaScript.
 */
export function LanguageSwitch() {
  const t = useTranslations('Header');
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <div
      role="group"
      aria-label={t('language')}
      className="flex items-center rounded-full border border-border p-0.5"
    >
      {routing.locales.map((lng) => {
        const isActive = lng === locale;
        return (
          <Link
            key={lng}
            href={pathname}
            locale={lng}
            hrefLang={lng}
            lang={lng}
            title={names[lng]}
            aria-current={isActive ? 'true' : undefined}
            className={cn(
              'flex h-9 min-w-10 items-center justify-center rounded-full px-2.5 text-sm font-medium transition-colors md:h-8 md:min-w-9',
              isActive
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground active:opacity-60'
            )}
          >
            {labels[lng]}
          </Link>
        );
      })}
    </div>
  );
}
