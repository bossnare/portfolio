import { useTranslations } from 'next-intl';
import { cn } from '@/src/lib/utils';

const availabilities = ['CDI', 'CDD', 'Collaboration'];

export function Availability({ className }: { className?: string }) {
  const t = useTranslations('Hero');

  return (
    <p
      className={cn(
        'flex items-center mask-[linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]',
        className
      )}
    >
      <span aria-hidden="true" className="size-2 bg-success rounded-full ml-1" />
      <span className="ml-2 text-sm text-muted-foreground">
        {t('availableFor')} <span>{availabilities.join(', ')}. </span>
      </span>
    </p>
  );
}
