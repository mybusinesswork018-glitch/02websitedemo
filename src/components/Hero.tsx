import { memo, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ExternalLink, Star } from 'lucide-react';
import { RESTAURANT_IMAGES, RESTAURANT_INFO } from '../data/restaurant';
import { BrandLogo } from './BrandLogo';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';
import { useInView } from '../hooks/useInView';
import { useLanguage } from '../i18n/LanguageContext';

const HERO_SLIDES = [
  {
    src: RESTAURANT_IMAGES.heroReception,
    alt: 'The Grand Murlidhar Gandhinagar reception lounge featuring the TGM Taste of Gir wall emblem and warm brass lighting',
  },
  {
    src: RESTAURANT_IMAGES.heroDiningHall,
    alt: 'Main dining hall of The Grand Murlidhar Gandhinagar with tiered rattan chandelier and arched architectural details',
  },
];

export const Hero = memo(function Hero() {
  const { t } = useLanguage();
  const [slideIndex, setSlideIndex] = useState(0);
  const [secondSlideMounted, setSecondSlideMounted] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);

  const { ref: sectionRef, isInView } = useInView<HTMLElement>({
    threshold: 0.05,
    once: false,
  });

  const cardRef = useRef<HTMLDivElement>(null);
  const tiltRafRef = useRef<number>(0);

  useEffect(() => {
    const onVisibilityChange = () => setIsTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  useEffect(() => {
    const tmr = window.setTimeout(() => setSecondSlideMounted(true), 2600);
    return () => window.clearTimeout(tmr);
  }, []);

  useEffect(() => {
    if (!isInView || isTabHidden) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isInView, isTabHidden]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !cardRef.current) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rx = (-y * 4).toFixed(2);
    const ry = (x * 5).toFixed(2);

    if (tiltRafRef.current) window.cancelAnimationFrame(tiltRafRef.current);
    tiltRafRef.current = window.requestAnimationFrame(() => {
      if (cardRef.current) {
        cardRef.current.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      }
    });
  };

  const resetTilt = () => {
    if (tiltRafRef.current) window.cancelAnimationFrame(tiltRafRef.current);
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
    }
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      className="relative bg-[#081712] text-[#FAF8F3] overflow-hidden"
    >
      {/* Full-viewport cinematic hero frame */}
      <div className="relative min-h-[86svh] sm:min-h-[90svh] lg:min-h-[94svh] flex items-center pt-24 sm:pt-28 pb-20 sm:pb-16">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div
            style={
              {
                '--float-duration': '4.8s',
                '--float-delay': '0s',
              } as React.CSSProperties
            }
            className={`absolute -inset-4 animate-float-image ${
              !isInView || isTabHidden ? 'is-paused' : ''
            }`}
          >
            <div
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                slideIndex === 0 ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <ResilientImage
                src={HERO_SLIDES[0].src}
                alt={HERO_SLIDES[0].alt}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                sizes="100vw"
                className="w-full h-full object-cover object-center"
                fallbackTitle={RESTAURANT_INFO.name}
              />
            </div>

            {secondSlideMounted && (
              <div
                className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                  slideIndex === 1 ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <ResilientImage
                  src={HERO_SLIDES[1].src}
                  alt={HERO_SLIDES[1].alt}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  sizes="100vw"
                  className="w-full h-full object-cover object-center"
                  fallbackTitle={RESTAURANT_INFO.name}
                />
              </div>
            )}
          </div>

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#081712]/90 via-[#0E241C]/68 to-[#081712]/38 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#081712]/90 via-transparent to-[#081712]/55 pointer-events-none"
          />
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          <div className="lg:col-span-8 min-w-0 space-y-5 sm:space-y-6">
            <div
              style={{ '--reveal-delay': '0ms', '--reveal-duration': '720ms' } as React.CSSProperties}
              className="flex flex-wrap items-center gap-x-2.5 sm:gap-x-3 gap-y-1 text-[11px] sm:text-sm tracking-[0.14em] sm:tracking-[0.18em] uppercase text-[#E5CFA2] animate-hero-reveal"
            >
              <span>{RESTAURANT_INFO.brandIdentity}</span>
              <span aria-hidden="true">·</span>
              <span>{RESTAURANT_INFO.name}</span>
            </div>

            <h1
              className="font-display font-semibold tracking-tight text-[#FAF8F3] leading-[1.08] max-w-3xl break-words animate-hero-reveal"
              style={
                {
                  fontSize: 'clamp(2.05rem, 5.2vw, 4.6rem)',
                  textWrap: 'balance',
                  '--reveal-delay': '90ms',
                  '--reveal-duration': '780ms',
                } as React.CSSProperties
              }
            >
              {t.hero.headline}
            </h1>

            <p
              style={
                {
                  '--reveal-delay': '170ms',
                  '--reveal-duration': '780ms',
                } as React.CSSProperties
              }
              className="text-sm sm:text-lg text-[#ECE4D6]/90 max-w-xl leading-relaxed animate-hero-reveal"
            >
              {t.hero.subheading}
            </p>

            <div
              style={
                {
                  '--reveal-delay': '250ms',
                  '--reveal-duration': '780ms',
                } as React.CSSProperties
              }
              className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4 animate-hero-reveal"
            >
              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-2.5 px-5 sm:px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-wider uppercase bg-[#D4B47B] text-[#0E241C] hover:bg-[#E5CFA2] transition-colors duration-200 rounded-sm whitespace-normal sm:whitespace-nowrap text-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF8F3]"
              >
                <span>{t.hero.exploreMenu}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#reserve"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-wider uppercase border border-[#D4B47B]/65 text-[#FAF8F3] hover:bg-[#FAF8F3]/10 hover:border-[#E5CFA2] transition-colors duration-200 rounded-sm whitespace-normal sm:whitespace-nowrap text-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B47B]"
              >
                <span>{t.hero.reserveTable}</span>
              </a>
            </div>
          </div>

          {/* Direct DOM rAF-throttled 3D Perspective Floating Card (Desktop) */}
          <div
            style={
              {
                '--reveal-delay': '180ms',
                '--reveal-duration': '840ms',
              } as React.CSSProperties
            }
            className="hidden lg:flex lg:col-span-4 justify-end perspective-1200 animate-hero-reveal"
          >
            <div
              style={
                {
                  '--float-duration': '4.2s',
                  '--float-delay': '-1.6s',
                } as React.CSSProperties
              }
              className={`w-full max-w-xs animate-float-image ${
                !isInView || isTabHidden ? 'is-paused' : ''
              }`}
            >
              <div
                ref={cardRef}
                className="preserve-3d w-full bg-[#0E241C]/92 border border-[#D4B47B]/35 p-6 rounded-sm shadow-2xl transition-transform duration-200 ease-out"
              >
                <div className="flex items-center justify-between gap-3 border-b border-[#D4B47B]/20 pb-4 mb-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <BrandLogo sizeClass="w-12 h-12" />
                    <span className="font-display text-xl text-[#E5CFA2] tracking-wide truncate">
                      {RESTAURANT_INFO.brandIdentity}
                    </span>
                  </div>
                  <span className="text-xs text-[#DFD5C5]/85 tabular-nums text-right shrink-0">
                    {t.hero.priceRangeValue}
                  </span>
                </div>

                <div className="space-y-3 text-sm text-[#ECE4D6]/90">
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#D4B47B]/85">
                      {t.hero.locationLabel}
                    </p>
                    <p className="mt-0.5 leading-snug">{RESTAURANT_INFO.shortAddress}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#D4B47B]/85">
                      {t.hero.hoursLabel}
                    </p>
                    <p className="mt-0.5 tabular-nums">{t.hero.hoursValue}</p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#D4B47B]/20 flex items-center justify-between gap-2 text-xs text-[#E5CFA2]">
                  <a
                    href={RESTAURANT_INFO.googleBusinessProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 tabular-nums font-medium hover:text-[#FAF8F3] underline underline-offset-4 decoration-[#D4B47B]/45 transition-colors"
                  >
                    <Star className="w-3.5 h-3.5 fill-[#D4B47B] text-[#D4B47B] shrink-0" aria-hidden="true" />
                    <span>
                      {RESTAURANT_INFO.rating} / 5 ({RESTAURANT_INFO.reviewCount} {t.hero.reviewsWord})
                    </span>
                  </a>
                  <a
                    href="#contact"
                    className="underline underline-offset-4 hover:text-[#FAF8F3] transition-colors whitespace-nowrap"
                  >
                    {t.hero.directions}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Slide Indicator & Pausable Scroll Prompt */}
        <div className="absolute bottom-5 sm:bottom-6 inset-x-0 z-10 max-w-7xl mx-auto pl-20 pr-4 sm:pl-24 sm:pr-6 lg:pr-8 2xl:pl-8 flex items-center justify-between gap-4">
          <a
            href="#about"
            className="inline-flex items-center gap-2.5 text-xs tracking-[0.14em] sm:tracking-[0.16em] uppercase text-[#ECE4D6]/80 hover:text-[#E5CFA2] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B47B] rounded-sm py-1"
          >
            <span className={`animate-float-down ${!isInView || isTabHidden ? 'is-paused' : ''}`}>
              <ArrowDown className="w-3.5 h-3.5 text-[#D4B47B]" aria-hidden="true" />
            </span>
            <span>{t.hero.scrollPrompt}</span>
          </a>

          <div className="flex items-center gap-2 shrink-0" role="group" aria-label="Hero photography slides">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => {
                  setSecondSlideMounted(true);
                  setSlideIndex(idx);
                }}
                aria-label={`${t.hero.slideAriaPrefix} ${idx + 1}`}
                aria-pressed={slideIndex === idx}
                className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B47B] ${
                  slideIndex === idx
                    ? 'w-8 bg-[#D4B47B]'
                    : 'w-2.5 bg-[#FAF8F3]/35 hover:bg-[#FAF8F3]/60'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Full-width Verified Facts Strip Below Hero Split */}
      <div className="border-t border-[#D4B47B]/20 bg-[#0E241C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8 text-sm">
          <Reveal delayMs={0} durationMs={700} className="flex flex-col">
            <span className="text-xs uppercase tracking-[0.14em] text-[#D4B47B]">
              {t.hero.googleRatingLabel}
            </span>
            <a
              href={RESTAURANT_INFO.googleBusinessProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 font-medium text-[#FAF8F3] hover:text-[#E5CFA2] transition-colors tabular-nums w-fit group"
            >
              <span>
                {RESTAURANT_INFO.rating} {t.hero.starsText} · {RESTAURANT_INFO.reviewCount}{' '}
                {t.hero.googleReviewsText}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-[#E5CFA2] underline underline-offset-4 decoration-[#D4B47B]/60 group-hover:text-[#FAF8F3]">
                <span>{t.hero.googleProfileBtn}</span>
                <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
              </span>
            </a>
          </Reveal>
          <Reveal delayMs={80} durationMs={700} className="flex flex-col">
            <span className="text-xs uppercase tracking-[0.14em] text-[#D4B47B]">
              {t.hero.diningRangeLabel}
            </span>
            <span className="mt-1 font-medium text-[#FAF8F3] tabular-nums">
              {t.hero.priceRangeValue}
            </span>
          </Reveal>
          <Reveal delayMs={160} durationMs={700} className="flex flex-col">
            <span className="text-xs uppercase tracking-[0.14em] text-[#D4B47B]">
              {t.hero.openingHoursLabel}
            </span>
            <span className="mt-1 font-medium text-[#FAF8F3] tabular-nums">
              {t.hero.hoursValue}
            </span>
          </Reveal>
          <Reveal delayMs={240} durationMs={700} className="flex flex-col">
            <span className="text-xs uppercase tracking-[0.14em] text-[#D4B47B]">
              {t.hero.reservationsDeskLabel}
            </span>
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="mt-1 font-medium text-[#FAF8F3] hover:text-[#E5CFA2] transition-colors tabular-nums w-fit"
            >
              {RESTAURANT_INFO.phoneDisplay}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
});
