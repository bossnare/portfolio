'use client';

import { LanguageSwitch } from '@/src/components/layout/header/LanguageSwitch';
import { WordMark } from '@/src/components/layout/header/Logo';
import { NavTab, tabs } from '@/src/components/layout/header/NavTab';
import { ThemeToggle } from '@/src/components/layout/header/ThemeToggle';
import { buttonVariants } from '@/src/components/ui/button';
import { Link, usePathname } from '@/src/i18n/navigation';
import { cn } from '@/src/lib/utils';
import { handleWait } from '@/src/utils/handle-wait';
import { Download, Menu, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { useId, useState } from 'react';

const CV_URL = '/christo_razafimanga_cv.pdf';

export function Header() {
  const t = useTranslations('Header');
  const tNav = useTranslations('Nav');
  const mobileNavId = useId();
  const [isOpenMenu, setIsOpenMenu] = useState(false);
  const toggleMenu = () => setIsOpenMenu((prev) => !prev);

  const pathname = usePathname();
  const currentIndex = tabs.findIndex((tab) => tab.href === pathname);

  // Direction of the active-tab indicator animation (1 = moving right, -1 = left).
  // Derived while rendering (no ref read during render, no effect).
  const [nav, setNav] = useState({ index: currentIndex, direction: 1 });
  if (currentIndex !== -1 && currentIndex !== nav.index) {
    setNav({
      index: currentIndex,
      direction: currentIndex > nav.index ? 1 : -1,
    });
  }
  const direction = nav.direction;

  return (
    <header className="sticky w-full top-0 z-50 bg-background dark:bg-black [#131313]">
      <div className="flex items-center mx-auto max-w-[1200px] justify-between px-5 py-2.5 md:py-5 xl:px-0">
        <Link data-ripple href="/" aria-label={t('homeLabel')}>
          <WordMark />
        </Link>

        <nav aria-label={t('mainNav')} className="hidden lg:block">
          <ul className="flex items-center sm:gap-8 xl:gap-10 tracking-tight">
            {tabs.map((tab) => (
              <li key={tab.key}>
                <NavTab label={tNav(tab.key)} href={tab.href} dir={direction} />
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4 md:gap-3">
          <ThemeToggle />
          {/* Plain anchor: the PDF is a static file, it must not get a locale prefix. */}
          <a
            data-ripple
            className={cn(
              buttonVariants({ variant: 'outline', size: 'xs' }),
              'group hidden overflow-hidden lg:inline-flex'
            )}
            href={CV_URL}
            download
            aria-label={t('downloadCv')}
          >
            <span className="flex items-center" aria-hidden="true">
              {/* Short label: collapses on hover */}
              <span className="grid grid-cols-[1fr] opacity-100 transition-[grid-template-columns,opacity,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:grid-cols-[0fr] group-hover:-translate-y-2 group-hover:opacity-0 group-focus-visible:grid-cols-[0fr] group-focus-visible:-translate-y-2 group-focus-visible:opacity-0 motion-reduce:transition-none">
                <span className="min-w-0 overflow-hidden whitespace-nowrap">
                  CV
                </span>
              </span>

              {/* Full label: expands on hover */}
              <span className="grid translate-y-2 grid-cols-[0fr] opacity-0 transition-[grid-template-columns,opacity,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:grid-cols-[1fr] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:grid-cols-[1fr] group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:transition-none">
                <span className="min-w-0 overflow-hidden whitespace-nowrap">
                  {t('downloadCv')}
                </span>
              </span>
            </span>

            <Download
              className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-y-0.5 group-focus-visible:translate-y-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </a>
          <LanguageSwitch />
          <button
            data-ripple
            type="button"
            aria-label={isOpenMenu ? t('closeMenu') : t('menu')}
            aria-expanded={isOpenMenu}
            aria-controls={mobileNavId}
            onClick={toggleMenu}
            className="flex items-center justify-center lg:hidden active:bg-muted/80 active:opacity-70"
          >
            {isOpenMenu ? (
              <X
                aria-hidden="true"
                className="text-zinc-800 dark:text-zinc-100 size-8"
              />
            ) : (
              <Menu
                aria-hidden="true"
                className="size-8 text-zinc-800 dark:text-zinc-100"
              />
            )}
          </button>
        </div>
      </div>

      {/* mobile navigation */}
      {isOpenMenu && (
        <motion.nav
          id={mobileNavId}
          aria-label={t('mobileNav')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-3 px-5 py-8 border-t border-b bg-background dark:bg-muted/40 border-border lg:hidden"
        >
          <ul className="flex flex-col items-start gap-5">
            {tabs.map((tab, i) => (
              <motion.li
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: (i + 1) * 0.09 }}
                onClick={() => handleWait(toggleMenu, 150)}
                key={tab.key}
              >
                <NavTab label={tNav(tab.key)} href={tab.href} />
              </motion.li>
            ))}
          </ul>
          <a
            className="flex h-11 mt-5 items-center justify-center font-medium gap-2 rounded-sm px-3 bg-foreground text-background transition-colors hover:bg-[#383838] dark:hover:text-background dark:hover:bg-[#ccc] active:bg-[#383838] dark:active:bg-[#ccc]"
            href={CV_URL}
            download
          >
            {t('downloadCv')}
            <Download className="size-5" aria-hidden="true" />
          </a>
        </motion.nav>
      )}
    </header>
  );
}
