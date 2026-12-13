'use client';

import { ChevronRight, Send } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useId } from 'react';
import { Availability } from '@/src/components/hero/Availability';
import { MaskedIcon } from '@/src/components/shared/MaskedIcon';
import { ButtonLink } from '@/src/components/ui/button-link';
import { stacks } from '@/src/data/stacks';
import { useNavigation } from '@/src/hooks/use-navigation';
import { handleWait } from '@/src/utils/handle-wait';

function HeroIntroduction() {
  const t = useTranslations('Hero');

  return (
    <div className="flex flex-col items-center gap-5 text-center md:items-start md:text-left">
      <p className="flex items-center rounded-lg border border-border px-3.5 py-1.5 text-sm">
        <span className="border-r animate-typewriter text-foreground/90">
          Christo Razafimanga
        </span>
      </p>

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

  const goWithDelay = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    handleWait(() => goTo({ href }), 300);
  };

  return (
    <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
      <ButtonLink href="/works" onClick={goWithDelay('/works')}>
        {t('viewWorks')}
        <ChevronRight aria-hidden="true" />
      </ButtonLink>
      <ButtonLink
        variant="outline"
        href="/contact"
        onClick={goWithDelay('/contact')}
      >
        {t('getInTouch')}
        <Send aria-hidden="true" className="size-5" />
      </ButtonLink>
    </div>
  );
}

function Technologies() {
  const t = useTranslations('Hero');
  const labelId = useId();

  return (
    <div className="flex flex-col items-center md:items-start w-full">
      <p id={labelId} className="text-sm text-muted-foreground">
        {t('technologies')}
      </p>
      <div className="w-[90%] md:w-[70%] mask-[linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] overflow-hidden">
        {/* The list is rendered twice for the endless marquee: the copy is hidden from assistive tech. */}
        <ul
          aria-labelledby={labelId}
          className="mt-4 w-max inline-flex animate-marquee items-center gap-3"
        >
          {[...stacks, ...stacks].map((stack, index) => (
            <li
              title={stack.name}
              key={`${stack.name}-${index}`}
              aria-hidden={index >= stacks.length ? true : undefined}
              className="rounded-xl border border-border p-2.5"
            >
              <MaskedIcon
                icon={stack.icon}
                className="size-6 bg-muted-foreground"
              />
              <span className="sr-only">{stack.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function HeroContent() {
  return (
    <div className="flex flex-col max-w-3xl flex-1 w-full md:min-w-0 items-center justify-between gap-8 md:items-start dark:bg-black">
      <HeroIntroduction />
      <HeroActions />
      <Availability />
      <Technologies />
    </div>
  );
}
