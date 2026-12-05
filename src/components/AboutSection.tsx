import { memo, useEffect, useRef } from 'react';
import { RESTAURANT_IMAGES, RESTAURANT_INFO } from '../data/restaurant';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';
import { useInView } from '../hooks/useInView';
import { useLanguage } from '../i18n/LanguageContext';

export const AboutSection = memo(function AboutSection() {
  const { t } = useLanguage();
  const { ref: copyRef, isInView: copyVisible } = useInView<HTMLDivElement>();
  const { ref: parallaxWatchRef, isInView: sectionActive } = useInView<HTMLElement>({
    rootMargin: '150px 0px 150px 0px',
    threshold: 0,
    once: false,
  });

  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionActive) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    const updateParallax = () => {
      rafId = 0;
      const el = parallaxWatchRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
      const offset = (progress - 0.5) * 28;
      if (leftCardRef.current) {
        leftCardRef.current.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      }
      if (rightCardRef.current) {
        rightCardRef.current.style.transform = `translate3d(0, ${(-offset).toFixed(1)}px, 0)`;
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [sectionActive, parallaxWatchRef]);

  return (
    <section
      id="about"
      ref={parallaxWatchRef}
      className="perf-section py-16 sm:py-24 lg:py-28 bg-[#F6F2EA] text-[#181A18] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 min-w-0 flex flex-col justify-between space-y-8 sm:space-y-10">
            <div
              ref={copyRef}
              className={`space-y-5 sm:space-y-6 reveal-up ${copyVisible ? 'is-visible' : ''}`}
            >
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#977234]">
                {t.about.eyebrow}
              </p>

              <h2
                className="font-display font-semibold text-[#0E241C] leading-[1.12]"
                style={{
                  fontSize: 'clamp(1.9rem, 3.6vw, 3.2rem)',
                  textWrap: 'balance',
                }}
              >
                {t.about.headline}
              </h2>

              <div className="h-px w-24 bg-[#B8914D]/60" aria-hidden="true" />

              <p className="text-base sm:text-lg text-[#323632] leading-relaxed max-w-xl">
                {t.about.paragraph1Before}
                <strong className="font-semibold text-[#0E241C]">{RESTAURANT_INFO.name}</strong>
                {t.about.paragraph1Middle}
                <strong className="font-semibold text-[#0E241C]">
                  {RESTAURANT_INFO.brandIdentity}
                </strong>
                {t.about.paragraph1After}
              </p>

              <p className="text-base text-[#595E59] leading-relaxed max-w-xl">
                {t.about.paragraph2Before}
                <span className="font-medium text-[#0E241C] tabular-nums">
                  {t.hero.priceRangeValue}
                </span>
                {t.about.paragraph2After}
              </p>
            </div>

            {/* Clean Unboxed Editorial Pillars */}
            <div className="grid sm:grid-cols-3 gap-6 pt-8 border-t border-[#DFD5C5]">
              {t.about.pillars.map((pillar, idx) => (
                <Reveal
                  key={pillar.index}
                  delayMs={idx * 90}
                  durationMs={740}
                  className="space-y-2 min-w-0"
                >
                  <span className="font-display text-2xl font-semibold text-[#B8914D] tabular-nums block">
                    {pillar.index}
                  </span>
                  <h3 className="text-sm font-semibold text-[#0E241C] tracking-wide">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#595E59] leading-relaxed">
                    {pillar.text}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Dual Portrait Architectural Composition */}
          <div className="lg:col-span-6 min-w-0 grid grid-cols-2 gap-3 sm:gap-6 items-center">
            <div ref={leftCardRef} className="min-w-0">
              <Reveal durationMs={820}>
                <div
                  style={
                    {
                      '--float-duration': '4.0s',
                      '--float-delay': '0s',
                    } as React.CSSProperties
                  }
                  className={`relative aspect-[3/4] overflow-hidden rounded-sm border border-[#C8B89E]/80 bg-[#ECE4D6] shadow-lg animate-float-image ${
                    !sectionActive ? 'is-paused' : ''
                  }`}
                >
                  <ResilientImage
                    src={RESTAURANT_IMAGES.brandWallReception}
                    alt="The Grand Murlidhar The Taste of Gir metallic crest on the reception wall"
                    sizes="(max-width: 1024px) 46vw, 24vw"
                    className="w-full h-full object-cover object-center"
                    fallbackTitle={RESTAURANT_INFO.brandIdentity}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#081712]/70 via-transparent to-transparent pointer-events-none"
                  />
                  <div className="absolute bottom-2.5 sm:bottom-3.5 left-2.5 sm:left-3.5 right-2.5 sm:right-3.5 text-[#FAF8F3]">
                    <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#E5CFA2] block truncate">
                      {t.about.leftCaptionKicker}
                    </span>
                    <p className="font-display text-base sm:text-lg leading-tight">
                      {t.about.leftCaptionTitle}
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            <div ref={rightCardRef} className="min-w-0">
              <Reveal delayMs={140} durationMs={820}>
                <div
                  style={
                    {
                      '--float-duration': '4.6s',
                      '--float-delay': '-1.9s',
                    } as React.CSSProperties
                  }
                  className={`relative aspect-[3/4] mt-6 sm:mt-12 overflow-hidden rounded-sm border border-[#C8B89E]/80 bg-[#ECE4D6] shadow-lg animate-float-image ${
                    !sectionActive ? 'is-paused' : ''
                  }`}
                >
                  <ResilientImage
                    src={RESTAURANT_IMAGES.brickArchBooth}
                    alt="Curved banquette seating under warm backlit brick arch inside The Grand Murlidhar"
                    sizes="(max-width: 1024px) 46vw, 24vw"
                    className="w-full h-full object-cover object-center"
                    fallbackTitle={RESTAURANT_INFO.shortName}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#081712]/70 via-transparent to-transparent pointer-events-none"
                  />
                  <div className="absolute bottom-2.5 sm:bottom-3.5 left-2.5 sm:left-3.5 right-2.5 sm:right-3.5 text-[#FAF8F3]">
                    <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#E5CFA2] block truncate">
                      {t.about.rightCaptionKicker}
                    </span>
                    <p className="font-display text-base sm:text-lg leading-tight">
                      {t.about.rightCaptionTitle}
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
