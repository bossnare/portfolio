'use client';

import { motion } from 'motion/react';

type PageHeaderProps = {
  startTitle?: string;
  title?: string;
  endTitle?: string;
  description?: string;
};

/** Page <h1> (split in three parts for styling) + optional lead paragraph. */
export function PageHeader({
  startTitle = '',
  title = '',
  endTitle = '',
  description = '',
}: PageHeaderProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      className="pb-4 space-y-6"
    >
      <h1 className="text-4xl w-fit text-muted-foreground mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <span className="text-foreground">{startTitle} </span>
        <span>{title} </span>
        <span className="text-foreground">{endTitle}</span>
      </h1>
      {description && (
        <p className="max-w-2xl text-3xl leading-10 font-display">
          {description}
        </p>
      )}
    </motion.header>
  );
}
