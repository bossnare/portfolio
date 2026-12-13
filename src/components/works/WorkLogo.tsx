import { MaskedIcon } from '@/src/components/shared/MaskedIcon';
import { isPersonal, type Work } from '@/src/data/works';

/** Square brand tile: the logo icon, or the brand name when there is no logo. */
export function WorkLogo({ work }: { work: Work }) {
  return (
    <div
      style={{ backgroundColor: work.color }}
      className="flex items-center justify-center size-12 shrink-0 rounded-2xl"
    >
      {isPersonal(work) && work.logoIcon ? (
        <MaskedIcon
          style={{ backgroundColor: work.textColor }}
          icon={work.logoIcon}
          className="size-8"
        />
      ) : (
        <span
          style={{ color: work.textColor }}
          className="text-xs font-semibold leading-3 text-center font-display max-w-10"
        >
          {work.brandName}
        </span>
      )}
    </div>
  );
}
