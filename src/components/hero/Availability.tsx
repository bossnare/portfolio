import { cn } from '@/src/lib/utils';
import { useTranslations } from 'next-intl';
// import { Terminal } from 'lucide-react';
const availabilities = ['CDI', 'CDD', 'Collaboration']

export function Availability({ className }: { className?: string }) {
  const t = useTranslations('Hero');

  return (
    <div
      className={cn(
        'flex items-center mask-[linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]',
        className
      )}
    >
      <span className="size-2 bg-success rounded-full ml-1 "></span>
      <span className="ml-2 text-sm text-muted-foreground">
        {t('availableFor')} <span>{availabilities.join(', ')}. </span>
      </span>
      {/* <span className="p-1 border rounded-md border-border">
        <Terminal className="text-muted-foreground size-5" />
      </span> */}
    </div>
  );
}
