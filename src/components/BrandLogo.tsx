import { memo } from 'react';
import { RESTAURANT_IMAGES, RESTAURANT_INFO } from '../data/restaurant';

interface BrandLogoProps {
  sizeClass?: string;
  ringClass?: string;
}

export const BrandLogo = memo(function BrandLogo({
  sizeClass = 'w-11 h-11 sm:w-12 sm:h-12',
  ringClass = 'border border-[#D4B47B]/80 ring-2 ring-[#D4B47B]/25 shadow-sm',
}: BrandLogoProps) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full overflow-hidden bg-[#FEFCFD] shrink-0 ${sizeClass} ${ringClass}`}
    >
      <img
        src={RESTAURANT_IMAGES.brandLogo}
        alt={`${RESTAURANT_INFO.name} — ${RESTAURANT_INFO.brandIdentity} logo`}
        width={438}
        height={438}
        loading="eager"
        decoding="async"
        className="w-[78%] h-[78%] object-contain select-none pointer-events-none"
      />
    </span>
  );
});
