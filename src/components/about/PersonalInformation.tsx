'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { useReveal } from '@/src/hooks/use-reveal';

const BLOCKS_COUNT = 10;

export const PersonalInformation = () => {
  const t = useTranslations('About.personal');
  const { ref, isInView } = useReveal<HTMLDivElement>({ amount: 0.9 });

  return (
    <section className="flex flex-col items-start justify-center w-full min-h-screen gap-10 md:gap-10 md:items-center">
      <h2 className="max-w-md text-3xl">{t('title')}</h2>
      <div className="flex flex-col md:flex-row gap-10 w-full">
        <div className="overflow-hidden shrink-0 w-full bg-muted dark:bg-muted/40 h-55 md:h-80 md:w-[50%]">
          <Image
            src="/images/profile.png"
            alt={t('photoAlt')}
            width={1200}
            height={1200}
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-8 grow">
          <div className="space-y-2">
            <p>Christo Razafimanga</p>
            <p className="text-muted-foreground text-sm">{t('role')}</p>
          </div>
          <p>{t('text')}</p>

          {/* Decorative blocks: the last one drives the reveal animation. */}
          <div aria-hidden="true" className="flex mt-40 md:mt-auto">
            {Array.from({ length: BLOCKS_COUNT }).map((_, i) => (
              <motion.div
                ref={i === BLOCKS_COUNT - 1 ? ref : undefined}
                initial={{ opacity: 0, x: -40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: (i + 1) * 0.4 }}
                key={i}
                style={{ marginTop: i % 2 ? '-40px' : '0px' }}
                className="bg-foreground size-10"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
