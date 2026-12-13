import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Pill } from '@/src/components/ui/pill';
import { sectionTitleCn } from '@/src/components/works/detail/WorkOverview';

type WorkGalleryProps = {
  brandName: string;
  /** File names inside /public/images. */
  images: string[];
};

export function WorkGallery({ brandName, images }: WorkGalleryProps) {
  const t = useTranslations('WorkDetail');

  if (images.length === 0) return null;

  return (
    <section className="flex flex-col gap-5">
      <Pill>{t('screens')}</Pill>
      <h2 className={sectionTitleCn}>{t('closerLook')}</h2>
      <ul className="flex gap-4 px-4 pb-2 -mx-4 overflow-x-auto snap-x snap-mandatory md:mx-0 md:px-0">
        {images.map((file, i) => (
          <li
            key={file}
            className="relative w-64 overflow-hidden border aspect-3/2 shrink-0 snap-start rounded-2xl border-border bg-card w-88 md:w-120"
          >
            <Image
              src={`/images/gallery/${file}`}
              alt={t('screenAlt', { name: brandName, n: i + 1 })}
              fill
              quality={90}
              sizes="(min-width: 768px) 480px, 350px"
              className="object-cover"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
