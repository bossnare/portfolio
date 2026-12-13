import { motion } from 'motion/react';
import { useActivePath } from '@/src/hooks/use-active-path';
import { Link } from '@/src/i18n/navigation';
import { cn } from '@/src/lib/utils';

/** Main navigation entries. Labels live in messages/*.json under `Nav.<key>`. */
export const tabs = [
  { key: 'home', href: '/' },
  { key: 'about', href: '/about' },
  { key: 'works', href: '/works' },
  { key: 'experience', href: '/experience' },
  { key: 'contact', href: '/contact' },
] as const;

type NavTabProps = {
  href?: string;
  label?: string;
  /** 1 = coming from the left, -1 = from the right (direction of the indicator). */
  dir?: number;
};

export function NavTab({ href = '#', label, dir = 1 }: NavTabProps) {
  const isActive = useActivePath(href);

  return (
    <Link
      className="relative flex justify-center"
      href={href}
      aria-current={isActive ? 'page' : undefined}
    >
      <span
        className={cn(
          isActive
            ? 'text-primary'
            : 'text-foreground hover:text-foreground/90 md:transition-colors active:bg-zinc-300 dark:active:bg-white/20 active:opacity-80',
          'px-2 rounded-full font-medium'
        )}
      >
        {label}
      </span>
      {isActive && (
        <motion.span
          aria-hidden="true"
          initial={{ opacity: 0, x: dir > 0 ? -20 : 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="absolute hidden md:block w-1/3 h-0.75 rounded-full -bottom-2 bg-primary"
        />
      )}
    </Link>
  );
}
