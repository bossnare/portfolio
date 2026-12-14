'use client';

import { useEffect } from 'react';

export function SmoothAnchor() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      const link = (event.target as HTMLElement).closest('a[href^="#"]');

      if (!link) return;

      const target = document.querySelector(link.getAttribute('href')!);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'instant' : 'smooth',
        block: 'start',
      });

      history.pushState(null, '', link.getAttribute('href'));
    };

    document.addEventListener('click', handleClick);

    return () => document.removeEventListener('click', handleClick);
  }, []);

  return null;
}
