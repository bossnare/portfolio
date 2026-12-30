'use client';

import { MoveRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { Counter } from '@/src/components/about/Counter';
import { Availability } from '@/src/components/hero/Availability';
import { stats } from '@/src/data/stats';
import { useNavigation } from '@/src/hooks/use-navigation';
import { useReveal } from '@/src/hooks/use-reveal';
import { Link } from '@/src/i18n/navigation';
import { handleWait } from '@/src/utils/handle-wait';
import { ButtonLink } from '../ui/button-link';

export function StatsImpacts() {
  const t = useTranslations('About');
  const tStats = useTranslations('Stats');
  const { ref, isInView } = useReveal<HTMLDivElement>({
    once: true,
    amount: 0.8,
  });
  const { goTo } = useNavigation();

  return (
    <section className="flex flex-col items-start justify-center w-full min-h-screen gap-10 md:gap-10 md:items-center">
      <h2 className="max-w-md text-3xl">{t('statsTitle')}</h2>

      <ul className="grid justify-between grid-cols-2 gap-12 md:grid-cols-4">
        {stats.map((stat) => (
          <li
            key={stat.key}
            className="flex flex-col gap-2 min-w-40 md:min-w-50"
          >
            <span className="text-6xl font-medium font-display">
              <Counter value={stat.value} suffix={stat.suffix} />
            </span>
            <span className="text-sm font-medium md:max-w-55 text-foreground/90">
              {tStats(`${stat.key}.description`)}
            </span>
          </li>
        ))}
      </ul>

      <Availability className="mt-10" />

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
      >
        <ButtonLink
          variant="ghost"
          className="relative flex items-center justify-center w-auto h-12 gap-2 px-6 mt-10 overflow-hidden font-medium transition-colors duration-300 ease-in-out rounded-full hover:text-background hover:shadow-lg hover:outline-transparent active:text-background sm:duration-1200 group font-display outline outline-foreground dark:outline-foreground/70 active:opacity-70"
          href="/works"
          onClick={(e) => {
            e.preventDefault();
            handleWait(() => goTo({ href: '/works' }), 500);
          }}
        >
          <span className="relative z-5">{t('goProjects')}</span>
          <MoveRight aria-hidden="true" className="relative z-5" />
          <span
            aria-hidden="true"
            className="absolute rounded-full transition-all z-2 size-8 left-[-30%] ease-in-out duration-300 sm:duration-1200 group-active:size-[100rem] group-hover:size-[100rem] bg-foreground"
          />
        </ButtonLink>
      </motion.div>
    </section>
  );
}
