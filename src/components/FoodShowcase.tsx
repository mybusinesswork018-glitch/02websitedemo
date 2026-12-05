import { memo, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { RESTAURANT_IMAGES, RESTAURANT_INFO } from '../data/restaurant';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';
import { useInView } from '../hooks/useInView';
import { useLanguage } from '../i18n/LanguageContext';

interface ShowcaseCardProps {
  image: string;
  alt: string;
  kicker: string;
  title: string;
  description: string;
  floatDuration: string;
  floatDelay: string;
  revealDelayMs: number;
  isPaused: boolean;
}

const ShowcasePortraitCard = memo(function ShowcasePortraitCard({
  image,
  alt,
  kicker,
  title,
  description,
  floatDuration,
  floatDelay,
  revealDelayMs,
  isPaused,
}: ShowcaseCardProps) {
  const articleRef = useRef<HTMLElement>(null);
  const rafRef = useRef<number>(0);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !articleRef.current) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rx = (-y * 5).toFixed(2);
    const ry = (x * 5).toFixed(2);

    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    rafRef.current = window.requestAnimationFrame(() => {
      if (articleRef.current) {
        articleRef.current.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      }
    });
  };

  const onLeave = () => {
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    if (articleRef.current) {
      articleRef.current.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
    }
  };

  return (
    <Reveal delayMs={revealDelayMs} durationMs={780} className="h-full">
      <div
        style={
          {
            '--float-duration': floatDuration,
            '--float-delay': floatDelay,
          } as React.CSSProperties
        }
        className={`h-full perspective-1200 animate-float-image ${isPaused ? 'is-paused' : ''}`}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        <div className="luxury-card-dark h-full bg-[#153328] border border-[#D4B47B]/25 rounded-sm overflow-hidden">
          <article
            ref={articleRef}
            className="preserve-3d group flex flex-col h-full transition-transform duration-200 ease-out"
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-[#081712]">
              <ResilientImage
                src={image}
                alt={alt}
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 24vw"
                className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                fallbackTitle={title}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#081712]/85 via-transparent to-transparent pointer-events-none"
              />
              <span className="absolute bottom-3 left-4 text-[11px] tracking-[0.15em] uppercase text-[#E5CFA2]">
                {kicker}
              </span>
            </div>

            <div className="p-5 sm:p-6 space-y-2 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <h3 className="font-display text-2xl font-medium text-[#FAF8F3] leading-snug">
                  {title}
                </h3>
                <p className="text-xs sm:text-sm text-[#ECE4D6]/85 leading-relaxed">
                  {description}
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </Reveal>
  );
});

const SHOWCASE_MEDIA = [
  {
    image: RESTAURANT_IMAGES.feastSpread,
    alt: 'Grand table spread of curries, rice, flatbreads, raita, and buttermilk at The Grand Murlidhar',
    floatDuration: '3.8s',
    floatDelay: '0s',
  },
  {
    image: RESTAURANT_IMAGES.traditionalThaliSpread,
    alt: 'Traditional flatbreads, rotla, papad baskets, sabzi, and spiced buttermilk on marble',
    floatDuration: '4.3s',
    floatDelay: '-1.1s',
  },
  {
    image: RESTAURANT_IMAGES.tandooriKebabDual,
    alt: 'Dual platters of roasted paneer tikka and green kebabs served with mint chutney',
    floatDuration: '4.6s',
    floatDelay: '-2.2s',
  },
  {
    image: RESTAURANT_IMAGES.indoChineseSpread,
    alt: 'Wok-tossed noodles, crispy starters with grated cheese, and savory soup',
    floatDuration: '4.9s',
    floatDelay: '-3.1s',
  },
];

export const FoodShowcase = memo(function FoodShowcase() {
  const { t } = useLanguage();
  const { ref: headerRef, isInView: headerVisible } = useInView<HTMLDivElement>();
  const { ref: sectionRef, isInView: sectionActive } = useInView<HTMLElement>({
    rootMargin: '120px 0px 120px 0px',
    threshold: 0,
    once: false,
  });

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className="perf-section py-16 sm:py-24 lg:py-28 bg-[#0E241C] text-[#FAF8F3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        <div
          ref={headerRef}
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#D4B47B]/20 pb-8 reveal-up ${
            headerVisible ? 'is-visible' : ''
          }`}
        >
          <div className="space-y-3 max-w-2xl min-w-0">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D4B47B]">
              {t.showcase.eyebrow}
            </p>
            <h2
              className="font-display font-semibold text-[#FAF8F3] leading-[1.12]"
              style={{
                fontSize: 'clamp(1.9rem, 3.6vw, 3rem)',
                textWrap: 'balance',
              }}
            >
              {t.showcase.headline}
            </h2>
          </div>

          <div className="space-y-2 lg:text-right max-w-md min-w-0">
            <p className="text-xs text-[#DFD5C5]/80 leading-relaxed">{t.showcase.note}</p>
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E5CFA2] hover:text-[#FAF8F3] transition-colors tabular-nums"
            >
              <span>
                {t.showcase.inquireAt} {RESTAURANT_INFO.phoneDisplay}
              </span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* 4-Column Portrait Showcase */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {SHOWCASE_MEDIA.map((media, idx) => {
            const copy = t.showcase.cards[idx];
            return (
              <ShowcasePortraitCard
                key={media.image}
                {...media}
                kicker={copy.kicker}
                title={copy.title}
                description={copy.description}
                revealDelayMs={(idx % 4) * 90}
                isPaused={!sectionActive}
              />
            );
          })}
        </div>

        {/* Wide Overhead Panorama Feature Strip */}
        <Reveal durationMs={820}>
          <div className="luxury-card-dark grid lg:grid-cols-12 gap-0 lg:gap-6 items-center bg-[#153328] border border-[#D4B47B]/25 rounded-sm overflow-hidden">
            <div className="lg:col-span-7 min-w-0 relative aspect-[16/9] sm:aspect-[16/7] overflow-hidden bg-[#081712]">
              <ResilientImage
                src={RESTAURANT_IMAGES.overheadCurrySpread}
                alt="Overhead spread of spiced Indian curries, rice bowls, and stuffed wraps"
                sizes="(max-width: 1024px) 95vw, 55vw"
                className="w-full h-full object-cover object-left scale-[1.08]"
                fallbackTitle={t.showcase.bannerTitle}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#153328]/70 pointer-events-none"
              />
            </div>

            <div className="lg:col-span-5 min-w-0 p-5 sm:p-8 space-y-3">
              <span className="text-xs uppercase tracking-[0.18em] text-[#D4B47B] block tabular-nums">
                {t.showcase.bannerHours}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#FAF8F3]">
                {t.showcase.bannerTitle}
              </h3>
              <p className="text-sm text-[#ECE4D6]/85 leading-relaxed">
                {t.showcase.bannerDescription}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
});
