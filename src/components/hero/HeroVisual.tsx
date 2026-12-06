'use client';

import { Plus } from 'lucide-react';
import { motion } from 'motion/react';
import Image from 'next/image';
import { stats } from '@/src/data/stats';
import { useReveal } from '@/src/hooks/use-reveal';

export function HeroVisual() {
  const { ref, isInView } = useReveal<HTMLDivElement>({
    once: true,
    amount: 0.5,
  });

  // Small floating chip (only shown if a "projects" stat exists).
  const projectsStat = stats.find((s) => /project/i.test(s.label));

  return (
    // Wrapper: relative only, NO overflow, so the chip can stick out.
    <div className="relative">
      {/* Clipped frame: every decoration lives in here */}
      <div className="relative pt-10 overflow-hidden border rounded-3xl border-border bg-card md:pt-14">
        {/* Soft glow, primary only */}
        <div
          aria-hidden="true"
          className="absolute z-0 rounded-full pointer-events-none -right-24 -top-24 size-80 bg-primary/20 blur-3xl"
        />

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 40 }}
          transition={{ duration: 0.6 }}
        >
          <Image
            className="relative block object-contain h-auto mx-auto z-12 w-90 sm:w-95 lg:w-120 xl:w-125"
            src="/images/profile.png"
            alt="Christo Razafimanga"
            width={800}
            height={900}
            priority
          />
        </motion.div>

        <div className="absolute inset-0 z-10 bg-[radial-gradient(circle,rgba(115,115,115)_1px,transparent_1px)] dark:bg-[radial-gradient(circle,rgba(148,163,184,0.6)_1px,transparent_1px)] bg-size-[24px_24px] opacity-50 mask-[radial-gradient(circle_at_center,black_35%,transparent_100%)] [-webkit-mask-image:radial-gradient(circle_at_center,black_35%,transparent_100%)]"></div>

        <div className="absolute z-10 flex bottom-15 sm:bottom-6 lg:bottom-40">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              style={{ marginTop: i % 2 ? '-28px' : '0px' }}
              className="size-7 bg-foreground"
            />
          ))}
        </div>

        {/* <div className="absolute z-20 rounded-full left-8 top-10 size-3 border-3 border-foreground md:left-30 md:top-20 md:size-4"></div>
      <div className="absolute z-20 bottom-50 right-14 md:bottom-80 md:right-38">
        <Plus className="size-5" />
      </div> */}
      </div>

      {projectsStat && (
        <div className="absolute bottom-15  lg:bottom-40 -left-4 z-20 rounded-2xl border border-border bg-background/70 px-4 py-2.5 backdrop-blur-md lg:-left-16">
          <span className="block text-base font-bold leading-tight font-display">
            {projectsStat.value}
            {projectsStat.suffix} projects
          </span>
          <span className="text-xs text-muted-foreground">Shipped</span>
        </div>
      )}
    </div>
  );
}
