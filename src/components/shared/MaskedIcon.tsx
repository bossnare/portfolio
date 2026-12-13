import { cn } from '@/src/lib/utils';

type MaskedIconProps = Omit<React.ComponentProps<'span'>, 'children'> & {
  /** File name inside /public/icon (e.g. "github.svg"). */
  icon: string;
};

/**
 * Decorative icon drawn with a CSS mask, so it takes the current color.
 * Hidden from assistive tech by default: give the parent an accessible name.
 */
export function MaskedIcon({
  icon,
  className,
  style,
  ...props
}: MaskedIconProps) {
  const mask = `url(/icon/${icon})`;

  return (
    <span
      aria-hidden="true"
      className={cn('bg-foreground flex', className)}
      style={
        {
          maskImage: mask,
          maskRepeat: 'no-repeat',
          maskPosition: 'center',
          maskSize: 'contain',
          WebkitMaskImage: mask,
          WebkitMaskRepeat: 'no-repeat',
          WebkitMaskPosition: 'center',
          WebkitMaskSize: 'contain',
          ...style,
        } as React.CSSProperties
      }
      {...props}
    />
  );
}
