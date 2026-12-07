'use client';

import { stacks } from '@/src/data/stacks';
import { stats } from '@/src/data/stats';
import { useNavigation } from '@/src/hooks/use-navigation';
import { handleWait } from '@/src/utils/handle-wait';
import { ChevronRight, Send } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { MaskedIcon } from '../MaskedIcon';
import { Availability } from './Availability';
import { ButtonLink } from '@/src/components/ui/button-link';

function HeroIntroduction() {
  const t = useTranslations('Hero');

  return (
    <div className="flex flex-col items-center gap-5 text-center md:items-start md:text-left">
      {/* <p className="uppercase text-muted-foreground">Hi, I&apos;m...</p> */}
      <div className="flex items-center rounded-lg border border-border px-3.5 py-1.5 text-sm">
        <span className="border-r animate-typewriter text-foreground/90">
          Christo Razafimanga
        </span>
      </div>

      {/* Short, big headline. The rest moves to the lead below. */}
      <h1 className="max-w-3xl w-full font-display text-5xl font-extrabold leading-[0.98] tracking-tight md:text-6xl lg:text-7xl">
        {t('titleLead')}{' '}
        <span className="block sm:inline-block md:block lg:inline-block">
          {t('titleWord')}
        </span>{' '}
        <span className="text-primary lg:mx-2">&</span> {t('titleAfter')}
      </h1>

      <p className="max-w-md text-base text-muted-foreground md:text-lg">
        {t('lead')}
      </p>
    </div>
  );
}

function HeroActions() {
  const t = useTranslations('Hero');
  const { goTo } = useNavigation();

  return (
    <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
      <ButtonLink
        className=""
        href="/works"
        onClick={(e) => {
          e.preventDefault();
          handleWait(() => goTo({ href: '/works' }), 300);
        }}
      >
        {t('viewWorks')}
        <ChevronRight />
      </ButtonLink>
      <ButtonLink
        className=""
        variant="outline"
        href="/contact"
        onClick={(e) => {
          e.preventDefault();
          handleWait(() => goTo({ href: '/contact' }), 300);
        }}
      >
        {t('getInTouch')}
        <Send className="size-5" />
      </ButtonLink>
    </div>
  );
}

function Technologies() {
  const t = useTranslations('Hero');

  return (
    <div className="flex flex-col items-center md:items-start w-full">
      <span className="text-sm text-muted-foreground">
        {t('technologies')}
      </span>
      <div className="w-[90%] md:w-[70%] mask-[linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] overflow-hidden">
        <ul className="mt-4 w-max inline-flex animate-marquee items-center gap-3">
          {[...stacks, ...stacks].map((stack, index) => (
            <li
              title={stack.name}
              key={`${stack}-${index}`}
              className="rounded-xl border border-border p-2.5"
            >
              <MaskedIcon
                icon={stack.icon}
                className="size-6 bg-muted-foreground"
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function HeroStats() {
  return null;
  // <div>
  //   <ul className="flex justify-between gap-4 md:gap-10">
  //     {stats.map((stat) => (
  //       <li
  //         key={stat.label}
  //         className="flex flex-col items-center flex-1 gap-1.5 md:items-start"
  //       >
  //         <span className="text-2xl font-bold font-display text-primary">
  //           {stat.value}
  //           {stat.suffix}
  //         </span>
  //         <span className="text-sm leading-4 text-center md:text-nowrap md:text-start text-muted-foreground">
  //           {stat.label}
  //         </span>
  //       </li>
  //     ))}
  //   </ul>
  // </div>
}

export function HeroContent() {
  return (
    <div className="flex flex-col max-w-3xl flex-1 w-full md:min-w-0 items-center justify-between gap-8 md:items-start dark:bg-black">
      <HeroIntroduction />
      <HeroActions />
      <Availability />
      <Technologies />
      <HeroStats />
    </div>
  );
}