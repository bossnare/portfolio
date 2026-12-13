'use client';

import Image from 'next/image';
import { useSyncExternalStore } from 'react';
import { cn } from '@/src/lib/utils';

type LogoProps = {
  className?: string;
  iconClassName?: string;
};

const subscribe = () => () => {};

/** false on the server and during hydration, true afterwards (avoids a theme flash). */
function useMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
}

export function WordMark({ className, iconClassName }: LogoProps) {
  const mounted = useMounted();

  return (
    <div
      className={cn(
        !mounted && 'bg-muted w-30 h-5 animate-pulse',
        'flex items-center gap-2',
        className
      )}
    >
      {mounted && (
        <Image
          data-logo="wordmark"
          src="/icon/lgc.svg"
          width={400}
          height={200}
          className={cn('w-30 invert dark:invert-0', iconClassName)}
          alt="LET'S GO CHRIS"
        />
      )}
    </div>
  );
}

/** Decorative: it always sits next to the wordmark, so it has an empty alt. */
export function LogoIcon({ className, iconClassName }: LogoProps) {
  const mounted = useMounted();

  return (
    <div
      className={cn(
        !mounted && 'animate-pulse bg-muted',
        'size-5 rounded',
        className
      )}
    >
      {mounted && (
        <Image
          data-logo="icon"
          width={800}
          height={850}
          alt=""
          className={cn('size-full dark:invert', iconClassName)}
          src="/icon/letsgochris.svg"
        />
      )}
    </div>
  );
}

export function LogoMark({ className }: LogoProps) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <LogoIcon />
      <WordMark />
    </div>
  );
}
