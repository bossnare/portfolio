import { cn } from '@/src/lib/utils';
import Image, { type ImageProps } from 'next/image';

export function ImagePreview({ className, src, alt, ...props }: ImageProps) {
  return (
    <Image
      className={cn('object-contain', className)}
      src={src}
      alt={alt || 'Image preview'}
      {...props}
    />
  );
}
