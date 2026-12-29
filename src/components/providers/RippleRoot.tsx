'use client';

import { useEffect } from 'react';
import './ripple.css';

const TARGET = '[data-ripple]';

export function RippleRoot() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;

      const target = (event.target as Element | null)?.closest<HTMLElement>(
        TARGET
      );
      if (
        !target ||
        target.closest('[data-no-ripple]') ||
        target.matches(':disabled, [aria-disabled="true"]')
      ) {
        return;
      }

      const rect = target.getBoundingClientRect();
      const size = Math.hypot(rect.width, rect.height) * 2;

      if (getComputedStyle(target).position === 'static') {
        target.style.position = 'relative';
      }

      let layer = target.querySelector<HTMLElement>(':scope > .ripple-layer');
      if (!layer) {
        layer = document.createElement('span');
        layer.className = 'ripple-layer';
        layer.setAttribute('aria-hidden', 'true');
        target.appendChild(layer);
      }

      for (const kind of ['ripple-fill', 'ripple-ring']) {
        const ripple = document.createElement('span');
        ripple.className = `ripple ${kind}`;
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
        ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
        ripple.addEventListener('animationend', () => ripple.remove(), {
          once: true,
        });
        layer.appendChild(ripple);
      }
    };

    document.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, []);

  return null;
}
