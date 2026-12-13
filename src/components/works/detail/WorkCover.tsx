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
        sizes="(min-width: 1024px) 960px, 100vw"
        className="object-cover"
      />
    </figure>
  );
}
