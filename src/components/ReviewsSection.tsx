import { memo } from 'react';
import { ExternalLink, Star } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';
import { Reveal } from './Reveal';
import { useInView } from '../hooks/useInView';
import { useLanguage } from '../i18n/LanguageContext';

function HalfStar() {
  return (
    <span className="relative inline-block w-5 h-5" aria-hidden="true">
      <Star className="w-5 h-5 text-[#D4B47B]/30" />
      <span className="absolute inset-0 overflow-hidden w-1/2">
        <Star className="w-5 h-5 fill-[#D4B47B] text-[#D4B47B]" />
      </span>
    </span>
  );
}

export const ReviewsSection = memo(function ReviewsSection() {
  const { t } = useLanguage();
  const { ref, isInView } = useInView<HTMLDivElement>();

  return (
    <section
      id="reviews"
      className="perf-section py-16 sm:py-24 lg:py-28 bg-[#0E241C] text-[#FAF8F3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Primary Google Rating Card */}
          <div
            ref={ref}
            className={`lg:col-span-5 min-w-0 reveal-up ${isInView ? 'is-visible' : ''}`}
          >
            <div className="luxury-card-dark bg-[#153328] border border-[#D4B47B]/35 p-6 sm:p-10 rounded-sm space-y-6">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D4B47B]">
              {t.reviews.eyebrow}
            </p>

            <div className="flex items-baseline gap-3">
              <span className="font-display text-6xl sm:text-7xl font-semibold text-[#FAF8F3] tabular-nums leading-none">
                {RESTAURANT_INFO.rating}
              </span>
              <span className="font-display text-2xl text-[#E5CFA2] tabular-nums">/ 5</span>
            </div>

            <div
              className="flex items-center gap-1.5 flex-wrap"
              role="img"
              aria-label={`${RESTAURANT_INFO.rating} / 5 ${t.reviews.googleReviewsCount}`}
            >
              <Star className="w-5 h-5 fill-[#D4B47B] text-[#D4B47B]" aria-hidden="true" />
              <Star className="w-5 h-5 fill-[#D4B47B] text-[#D4B47B]" aria-hidden="true" />
              <Star className="w-5 h-5 fill-[#D4B47B] text-[#D4B47B]" aria-hidden="true" />
              <Star className="w-5 h-5 fill-[#D4B47B] text-[#D4B47B]" aria-hidden="true" />
              <HalfStar />
              <span className="ml-1 sm:ml-2 text-sm text-[#ECE4D6] tabular-nums">
                {t.reviews.googleReviewsCount}
              </span>
            </div>

            <p className="text-sm text-[#DFD5C5]/90 leading-relaxed">
              {t.reviews.summaryBefore}
              <strong className="font-medium text-[#FAF8F3]">{RESTAURANT_INFO.name}</strong>
              {t.reviews.summaryAfter}
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
              <a
                href={RESTAURANT_INFO.googleBusinessProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-5 sm:px-6 py-3.5 text-xs font-semibold tracking-wider uppercase bg-[#D4B47B] text-[#0E241C] hover:bg-[#E5CFA2] transition-colors rounded-sm whitespace-normal sm:whitespace-nowrap text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF8F3]"
              >
                <span>{t.reviews.visitBusinessProfileBtn}</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={RESTAURANT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-5 sm:px-6 py-3.5 text-xs font-semibold tracking-wider uppercase border border-[#D4B47B]/55 text-[#FAF8F3] hover:bg-[#FAF8F3]/10 transition-colors rounded-sm whitespace-normal sm:whitespace-nowrap text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B47B]"
              >
                <span>{t.reviews.visitMapsBtn}</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
            </div>
          </div>

          {/* Verified Profile Highlight Cards */}
          <div className="lg:col-span-7 min-w-0 space-y-6">
            <Reveal durationMs={760}>
              <div className="space-y-3">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D4B47B]">
                  {t.reviews.standingEyebrow}
                </p>
                <h2
                  className="font-display font-semibold text-[#FAF8F3] leading-[1.14]"
                  style={{
                    fontSize: 'clamp(1.9rem, 3.4vw, 2.85rem)',
                    textWrap: 'balance',
                  }}
                >
                  {t.reviews.standingHeadline}
                </h2>
              </div>
            </Reveal>

            <div className="grid sm:grid-cols-3 gap-5">
              {t.reviews.facts.map((fact, idx) => (
                <Reveal
                  key={fact.index}
                  delayMs={90 + idx * 85}
                  durationMs={740}
                  className="h-full"
                >
                  <div className="luxury-card-dark h-full bg-[#081712]/55 border border-[#D4B47B]/20 p-5 sm:p-6 rounded-sm space-y-2.5 min-w-0">
                    <span className="font-display text-xl text-[#D4B47B] tabular-nums block">
                      {fact.index}
                    </span>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#DFD5C5]/75">
                      {fact.label}
                    </p>
                    <p className="font-display text-2xl font-semibold text-[#FAF8F3] tabular-nums">
                      {fact.value}
                    </p>
                    <p className="text-xs text-[#DFD5C5]/80 leading-relaxed">{fact.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
