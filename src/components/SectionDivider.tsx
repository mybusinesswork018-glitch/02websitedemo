import { memo, useId } from 'react';
import { useInView } from '../hooks/useInView';

export type DividerVariant =
  | 'hero-to-about'
  | 'about-to-showcase'
  | 'showcase-to-menu'
  | 'menu-to-gallery'
  | 'gallery-to-reviews'
  | 'reviews-to-reserve'
  | 'reserve-to-contact'
  | 'contact-to-footer';

interface SectionDividerProps {
  variant: DividerVariant;
}

export const SectionDivider = memo(function SectionDivider({ variant }: SectionDividerProps) {
  const uid = useId().replace(/:/g, '');
  const { ref, isInView } = useInView<HTMLDivElement>({
    rootMargin: '0px 0px -20px 0px',
    threshold: 0.05,
    once: true,
  });

  const gradId = `gold-grad-${variant}-${uid}`;
  const shadeId = `shade-grad-${variant}-${uid}`;

  if (variant === 'hero-to-about') {
    // Deep Forest (#0E241C) -> Warm Ivory (#F6F2EA): Grand Architectural Arch Threshold
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className="relative w-full overflow-hidden bg-[#0E241C] select-none pointer-events-none -my-px"
      >
        <div className="relative h-12 sm:h-16 lg:h-20 w-full">
          <svg
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
            className="block w-full h-full"
          >
            <defs>
              <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#977234" stopOpacity="0.15" />
                <stop offset="28%" stopColor="#D4B47B" stopOpacity="0.65" />
                <stop offset="50%" stopColor="#E5CFA2" stopOpacity="0.95" />
                <stop offset="72%" stopColor="#D4B47B" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#977234" stopOpacity="0.15" />
              </linearGradient>
              <linearGradient id={shadeId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#081712" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#081712" stopOpacity="0" />
              </linearGradient>
            </defs>

            <path
              d="M0,18 Q720,76 1440,18 L1440,80 L0,80 Z"
              fill="#F6F2EA"
            />
            <path
              d="M0,18 Q720,76 1440,18"
              fill="none"
              stroke={`url(#${gradId})`}
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M140,8 Q720,62 1300,8"
              fill="none"
              stroke={`url(#${gradId})`}
              strokeWidth="0.6"
              strokeOpacity="0.45"
              vectorEffect="non-scaling-stroke"
            />
            <rect width="1440" height="14" fill={`url(#${shadeId})`} />
          </svg>

          {/* True-ratio central architectural diamond crest */}
          <div
            className={`absolute left-1/2 bottom-2.5 sm:bottom-3.5 -translate-x-1/2 transition-all duration-700 ease-out motion-reduce:transition-none ${
              isInView ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
            }`}
          >
            <svg width="88" height="22" viewBox="0 0 88 22" className="block">
              <line x1="0" y1="11" x2="31" y2="11" stroke="#B8914D" strokeWidth="0.75" strokeOpacity="0.6" />
              <line x1="57" y1="11" x2="88" y2="11" stroke="#B8914D" strokeWidth="0.75" strokeOpacity="0.6" />
              <polygon
                points="44,3 52,11 44,19 36,11"
                fill="#F6F2EA"
                stroke="#B8914D"
                strokeWidth="1"
              />
              <polygon points="44,7 48,11 44,15 40,11" fill="#D4B47B" />
            </svg>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'about-to-showcase') {
    // Warm Ivory (#F6F2EA) -> Deep Forest (#0E241C): Asymmetric Editorial Horizon Curve
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className="relative w-full overflow-hidden bg-[#F6F2EA] select-none pointer-events-none -my-px"
      >
        <div className="relative h-12 sm:h-16 lg:h-20 w-full">
          <svg
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
            className="block w-full h-full"
          >
            <defs>
              <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#977234" stopOpacity="0.2" />
                <stop offset="38%" stopColor="#D4B47B" stopOpacity="0.9" />
                <stop offset="75%" stopColor="#B8914D" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#977234" stopOpacity="0.15" />
              </linearGradient>
            </defs>

            <path
              d="M0,56 C380,10 920,76 1440,22 L1440,80 L0,80 Z"
              fill="#0E241C"
            />
            <path
              d="M0,56 C380,10 920,76 1440,22"
              fill="none"
              stroke={`url(#${gradId})`}
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M0,64 C380,20 920,84 1440,32"
              fill="none"
              stroke={`url(#${gradId})`}
              strokeWidth="0.65"
              strokeOpacity="0.38"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* Subtle asymmetric metallic triad */}
          <div
            className={`absolute left-[22%] sm:left-[28%] top-4 sm:top-5 -translate-x-1/2 transition-all duration-700 ease-out motion-reduce:transition-none ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'
            }`}
          >
            <svg width="64" height="16" viewBox="0 0 64 16" className="block">
              <circle cx="14" cy="8" r="1.5" fill="#B8914D" fillOpacity="0.65" />
              <polygon points="32,2 38,8 32,14 26,8" fill="none" stroke="#D4B47B" strokeWidth="1" />
              <circle cx="32" cy="8" r="1.5" fill="#E5CFA2" />
              <circle cx="50" cy="8" r="1.5" fill="#B8914D" fillOpacity="0.65" />
            </svg>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'showcase-to-menu') {
    // Deep Forest (#0E241C) -> Light Ivory (#FAF8F3): Stepped Architectural Molding
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className="relative w-full overflow-hidden bg-[#0E241C] select-none pointer-events-none -my-px"
      >
        <div className="relative h-11 sm:h-14 lg:h-16 w-full">
          <svg
            viewBox="0 0 1440 64"
            preserveAspectRatio="none"
            className="block w-full h-full"
          >
            <defs>
              <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#977234" stopOpacity="0.1" />
                <stop offset="50%" stopColor="#E5CFA2" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#977234" stopOpacity="0.1" />
              </linearGradient>
            </defs>

            <path
              d="M0,26 L440,26 L488,46 L952,46 L1000,26 L1440,26 L1440,64 L0,64 Z"
              fill="#FAF8F3"
            />
            <path
              d="M0,26 L440,26 L488,46 L952,46 L1000,26 L1440,26"
              fill="none"
              stroke={`url(#${gradId})`}
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M220,16 L455,16 L496,36 L944,36 L985,16 L1220,16"
              fill="none"
              stroke={`url(#${gradId})`}
              strokeWidth="0.65"
              strokeOpacity="0.4"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <div
            className={`absolute left-1/2 top-3 sm:top-4 -translate-x-1/2 transition-opacity duration-700 motion-reduce:transition-none ${
              isInView ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <svg width="76" height="18" viewBox="0 0 76 18" className="block">
              <line x1="0" y1="9" x2="26" y2="9" stroke="#D4B47B" strokeWidth="0.75" strokeOpacity="0.65" />
              <polygon
                points="34,2 42,2 47,9 42,16 34,16 29,9"
                fill="#0E241C"
                stroke="#D4B47B"
                strokeWidth="1"
              />
              <circle cx="38" cy="9" r="1.8" fill="#E5CFA2" />
              <line x1="50" y1="9" x2="76" y2="9" stroke="#D4B47B" strokeWidth="0.75" strokeOpacity="0.65" />
            </svg>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'menu-to-gallery') {
    // Light Ivory (#FAF8F3) -> Warm Ivory (#F6F2EA): Atelier Twin Hairline Cadence
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className="relative w-full overflow-hidden bg-gradient-to-b from-[#FAF8F3] to-[#F6F2EA] select-none pointer-events-none"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex items-center justify-center gap-3 sm:gap-5">
          <div
            className={`h-px flex-1 bg-gradient-to-r from-transparent via-[#C8B89E]/75 to-[#B8914D]/80 origin-right transition-transform duration-700 ease-out motion-reduce:transition-none ${
              isInView ? 'scale-x-100' : 'scale-x-50'
            }`}
          />
          <svg width="108" height="18" viewBox="0 0 108 18" className="block shrink-0">
            <line x1="6" y1="9" x2="36" y2="9" stroke="#B8914D" strokeWidth="0.75" strokeOpacity="0.65" />
            <polygon points="44,9 54,2 64,9 54,16" fill="none" stroke="#977234" strokeWidth="1" />
            <polygon points="50,9 54,5.5 58,9 54,12.5" fill="#B8914D" />
            <line x1="72" y1="9" x2="102" y2="9" stroke="#B8914D" strokeWidth="0.75" strokeOpacity="0.65" />
            <circle cx="39" cy="9" r="1.2" fill="#977234" />
            <circle cx="69" cy="9" r="1.2" fill="#977234" />
          </svg>
          <div
            className={`h-px flex-1 bg-gradient-to-l from-transparent via-[#C8B89E]/75 to-[#B8914D]/80 origin-left transition-transform duration-700 ease-out motion-reduce:transition-none ${
              isInView ? 'scale-x-100' : 'scale-x-50'
            }`}
          />
        </div>
      </div>
    );
  }

  if (variant === 'gallery-to-reviews') {
    // Warm Ivory (#F6F2EA) -> Deep Forest (#0E241C): Concave Sanctuary Crest
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className="relative w-full overflow-hidden bg-[#F6F2EA] select-none pointer-events-none -my-px"
      >
        <div className="relative h-12 sm:h-16 lg:h-20 w-full">
          <svg
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
            className="block w-full h-full"
          >
            <defs>
              <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#977234" stopOpacity="0.15" />
                <stop offset="50%" stopColor="#D4B47B" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#977234" stopOpacity="0.15" />
              </linearGradient>
            </defs>

            <path
              d="M0,60 Q720,4 1440,60 L1440,80 L0,80 Z"
              fill="#0E241C"
            />
            <path
              d="M0,60 Q720,4 1440,60"
              fill="none"
              stroke={`url(#${gradId})`}
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M180,54 Q720,14 1260,54"
              fill="none"
              stroke={`url(#${gradId})`}
              strokeWidth="0.6"
              strokeOpacity="0.4"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <div
            className={`absolute left-1/2 top-2.5 sm:top-3.5 -translate-x-1/2 transition-all duration-700 ease-out motion-reduce:transition-none ${
              isInView ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
            }`}
          >
            <svg width="96" height="20" viewBox="0 0 96 20" className="block">
              <path d="M12,10 H36 M60,10 H84" stroke="#B8914D" strokeWidth="0.75" strokeOpacity="0.65" />
              <path d="M40,10 A8,8 0 0,1 56,10" fill="none" stroke="#B8914D" strokeWidth="1" />
              <polygon points="48,4 53,10 48,16 43,10" fill="#0E241C" stroke="#D4B47B" strokeWidth="1" />
              <circle cx="48" cy="10" r="1.4" fill="#E5CFA2" />
            </svg>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'reviews-to-reserve') {
    // Deep Forest (#0E241C) -> Light Ivory (#FAF8F3): Concierge Medallion Bridge
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className="relative w-full overflow-hidden bg-[#0E241C] select-none pointer-events-none -my-px"
      >
        <div className="relative h-11 sm:h-14 lg:h-16 w-full">
          <svg
            viewBox="0 0 1440 64"
            preserveAspectRatio="none"
            className="block w-full h-full"
          >
            <defs>
              <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#977234" stopOpacity="0.1" />
                <stop offset="50%" stopColor="#E5CFA2" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#977234" stopOpacity="0.1" />
              </linearGradient>
            </defs>

            <path
              d="M0,44 C480,44 560,14 720,14 C880,14 960,44 1440,44 L1440,64 L0,64 Z"
              fill="#FAF8F3"
            />
            <path
              d="M0,44 C480,44 560,14 720,14 C880,14 960,44 1440,44"
              fill="none"
              stroke={`url(#${gradId})`}
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <div
            className={`absolute left-1/2 bottom-2 sm:bottom-3 -translate-x-1/2 transition-all duration-700 motion-reduce:transition-none ${
              isInView ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
            }`}
          >
            <svg width="84" height="22" viewBox="0 0 84 22" className="block">
              <line x1="0" y1="11" x2="29" y2="11" stroke="#B8914D" strokeWidth="0.75" strokeOpacity="0.55" />
              <line x1="55" y1="11" x2="84" y2="11" stroke="#B8914D" strokeWidth="0.75" strokeOpacity="0.55" />
              <circle cx="42" cy="11" r="8" fill="#FAF8F3" stroke="#B8914D" strokeWidth="1" />
              <polygon points="42,6 47,11 42,16 37,11" fill="#0E241C" />
              <circle cx="42" cy="11" r="1.4" fill="#D4B47B" />
            </svg>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'reserve-to-contact') {
    // Light Ivory (#FAF8F3) -> Warm Ivory (#F6F2EA): Asymmetric Cartographic Fillet
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className="relative w-full overflow-hidden bg-gradient-to-b from-[#FAF8F3] to-[#F6F2EA] select-none pointer-events-none"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex items-center gap-3 sm:gap-5">
          <div
            className={`h-px flex-[2] bg-gradient-to-r from-transparent via-[#C8B89E]/80 to-[#977234]/80 origin-right transition-transform duration-700 ease-out motion-reduce:transition-none ${
              isInView ? 'scale-x-100' : 'scale-x-50'
            }`}
          />
          <svg width="74" height="18" viewBox="0 0 74 18" className="block shrink-0">
            <rect x="30" y="4" width="10" height="10" transform="rotate(45 35 9)" fill="none" stroke="#977234" strokeWidth="1" />
            <circle cx="35" cy="9" r="1.5" fill="#0E241C" />
            <line x1="2" y1="9" x2="23" y2="9" stroke="#B8914D" strokeWidth="0.75" strokeOpacity="0.7" />
            <line x1="47" y1="9" x2="72" y2="9" stroke="#B8914D" strokeWidth="0.75" strokeOpacity="0.7" />
          </svg>
          <div
            className={`h-px flex-1 bg-gradient-to-l from-transparent via-[#C8B89E]/80 to-[#977234]/80 origin-left transition-transform duration-700 ease-out motion-reduce:transition-none ${
              isInView ? 'scale-x-100' : 'scale-x-50'
            }`}
          />
        </div>
      </div>
    );
  }

  // contact-to-footer: Warm Ivory (#F6F2EA) -> Deep Obsidian Forest (#081712)
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative w-full overflow-hidden bg-[#F6F2EA] select-none pointer-events-none -my-px"
    >
      <div className="relative h-12 sm:h-16 lg:h-20 w-full">
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="block w-full h-full"
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#977234" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#E5CFA2" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#977234" stopOpacity="0.2" />
            </linearGradient>
          </defs>

          <path
            d="M0,48 L320,48 L360,26 L1080,26 L1120,48 L1440,48 L1440,80 L0,80 Z"
            fill="#081712"
          />
          <path
            d="M0,48 L320,48 L360,26 L1080,26 L1120,48 L1440,48"
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M160,38 L314,38 L354,16 L1086,16 L1126,38 L1280,38"
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="0.6"
            strokeOpacity="0.4"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <div
          className={`absolute left-1/2 bottom-2 sm:bottom-3.5 -translate-x-1/2 transition-all duration-700 motion-reduce:transition-none ${
            isInView ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
          }`}
        >
          <svg width="104" height="18" viewBox="0 0 104 18" className="block">
            <line x1="0" y1="9" x2="36" y2="9" stroke="#D4B47B" strokeWidth="0.75" strokeOpacity="0.6" />
            <polygon points="52,2 60,9 52,16 44,9" fill="#081712" stroke="#D4B47B" strokeWidth="1" />
            <polygon points="52,5.5 55.5,9 52,12.5 48.5,9" fill="#E5CFA2" />
            <line x1="68" y1="9" x2="104" y2="9" stroke="#D4B47B" strokeWidth="0.75" strokeOpacity="0.6" />
          </svg>
        </div>
      </div>
    </div>
  );
});
