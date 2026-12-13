import Image from 'next/image';
import { useTranslations } from 'next-intl';
import type { Work } from '@/src/data/works';

export function WorkCover({ work }: { work: Work }) {
  const t = useTranslations('WorkDetail');

  return (
    <figure className="relative overflow-hidden border aspect-16/10 rounded-3xl border-border bg-card">
      <Image
        priority
        src={`/images/${work.coverImage}`}
        alt={t('previewAlt', { name: work.brandName })}
        fill
        // Real rendered width: 1152px (max-w-6xl) on desktop, full width below.
        sizes="(min-width: 1152px) 1152px, (min-width: 768px) 100vw, calc(100vw - 2rem)"
        quality={90}
        className="object-cover"
      />
    </figure>
  );
}
