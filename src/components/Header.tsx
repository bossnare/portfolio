'use client';

import { Download, Menu, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useState, useEffect, useRef } from 'react';
import { handleWait } from '../utils/handle-wait';
import { Tab, tabs } from './header/Tab';
import { LanguageSwitch } from './header/LanguageSwitch';
import { Link, usePathname } from '@/src/i18n/navigation';
import { useTranslations } from 'next-intl';
import { WordMark } from './header/logo';
import { ThemeToggle } from './header/theme-toggle';
import { buttonVariants } from '@/src/components/ui/button';
import { cn } from '../lib/utils';

export function Header() {
  const t = useTranslations('Header');
  const tNav = useTranslations('Nav');
  const [isOpenMenu, setIsOpenMenu] = useState(false);

  const handleTogleOpenMenu = () => setIsOpenMenu((prev) => !prev);

  const pathname = usePathname();

  const currentIndex = tabs.findIndex((tab) => tab.href === pathname);

  const previousIndexRef = useRef(currentIndex);

  const direction = currentIndex >= previousIndexRef.current ? 1 : -1;

  useEffect(() => {
    if (currentIndex !== -1) {
      previousIndexRef.current = currentIndex;
    }
  }, [currentIndex]);

  return (
    <header className="sticky w-full top-0 z-1000 bg-background dark:bg-black [#131313]">
      <nav className="flex items-center mx-auto max-w-[1200px] justify-between px-5 py-2.5 md:py-5 xl:px-0">
        <Link href="/">
          <WordMark />
        </Link>

        <ul className="items-center hidden sm:gap-8 xl:gap-10 tracking-tight lg:flex">
          {tabs.map((tab) => (
            <li key={tab.key}>
              <Tab label={tNav(tab.key)} href={tab.href} dir={direction} />
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4 md:gap-3">
          <ThemeToggle />
          {/* Plain anchor: the PDF is a static file, it must not get a locale prefix. */}
          <a
            className={cn(
              buttonVariants({ variant: 'outline', size: 'xs' }),
              'hidden lg:inline-flex'
            )}
            href="/christo_razafimanga_cv.pdf"
            download
          >
            {t('downloadCv')}
            <Download className="size-4" />
          </a>
          <LanguageSwitch />
          <button
            aria-label={isOpenMenu ? t('closeMenu') : t('menu')}
            aria-expanded={isOpenMenu}
            onClick={handleTogleOpenMenu}
            className="flex items-center justify-center lg:hidden active:bg-muted/80 active:opacity-70"
          >
            {isOpenMenu ? (
              <X className="text-zinc-800 dark:text-zinc-100 size-8" />
            ) : (
              <Menu className="size-8 text-zinc-800 dark:text-zinc-100" />
            )}
          </button>
        </div>
      </nav>
      {/* mobile navigation */}
      {isOpenMenu && (
        <motion.nav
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
                onClick={() => handleWait(handleTogleOpenMenu, 150)}
                key={tab.key}
              >
                <Tab label={tNav(tab.key)} href={tab.href} />
              </motion.li>
            ))}
          </ul>
          <a
            className="flex h-11 mt-5 items-center justify-center font-medium gap-2 rounded-sm px-3 bg-foreground text-background transition-colors hover:bg-[#383838] dark:hover:text-background dark:hover:bg-[#ccc] active:bg-[#383838] dark:active:bg-[#ccc]"
            href="/christo_razafimanga_cv.pdf"
            download
          >
            {t('downloadCv')}
            <Download className="size-5" />
          </a>
        </motion.nav>
      )}
    </header>
  );
}
