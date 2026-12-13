'use client';

import { animate } from 'motion/react';
import { useEffect, useState } from 'react';
import { useReveal } from '@/src/hooks/use-reveal';

type CounterProps = { value: number; suffix?: string };

/** Counts up to `value` when scrolled into view. Screen readers get the final value only. */
export function Counter({ value, suffix = '' }: CounterProps) {
  const [display, setDisplay] = useState(0);
  const { isInView, ref } = useReveal<HTMLSpanElement>({
    once: true,
    amount: 0.5,
  });

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(0, value, {
      duration: 1.5,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });

    return () => controls.stop();
  }, [value, isInView]);

  return (
    <>
      <span ref={ref} aria-hidden="true">
        {display}
        {suffix}
      </span>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
    </>
  );
}
