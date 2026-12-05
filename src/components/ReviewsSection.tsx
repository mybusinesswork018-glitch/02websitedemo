import { motion, useReducedMotion } from 'motion/react';
import { ExternalLink, Star } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';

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

const VERIFIED_PROFILE_FACTS = [
  {
    index: '01.',
    label: 'Google Rating',
    value: '4.5 / 5 Stars',
    detail: 'Verified score displayed on the official Google Maps listing.',
  },
  {
    index: '02.',
    label: 'Guest Reviews',
    value: '33 Google Reviews',
    detail: 'Read authentic diner feedback directly on Google Maps.',
  },
  {
    index: '03.',
    label: 'Price Range',
    value: '₹200–₹600 per person',
    detail: 'Accessible dining experience for families and gatherings.',
  },
];

export function ReviewsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="reviews"
      className="py-20 sm:py-28 bg-[#0E241C] text-[#FAF8F3] border-y border-[#D4B47B]/20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Primary Google Rating Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 bg-[#153328] border border-[#D4B47B]/35 p-8 sm:p-10 rounded-sm space-y-6"
          >
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D4B47B]">
              Verified Google Profile
            </p>

            <div className="flex items-baseline gap-3">
              <span className="font-display text-6xl sm:text-7xl font-semibold text-[#FAF8F3] tabular-nums leading-none">
                {RESTAURANT_INFO.rating}
              </span>
              <span className="font-display text-2xl text-[#E5CFA2] tabular-nums">/ 5</span>
            </div>

            <div
              className="flex items-center gap-1.5"
              role="img"
              aria-label="4.5 out of 5 stars on Google"
            >
              <Star className="w-5 h-5 fill-[#D4B47B] text-[#D4B47B]" aria-hidden="true" />
              <Star className="w-5 h-5 fill-[#D4B47B] text-[#D4B47B]" aria-hidden="true" />
              <Star className="w-5 h-5 fill-[#D4B47B] text-[#D4B47B]" aria-hidden="true" />
              <Star className="w-5 h-5 fill-[#D4B47B] text-[#D4B47B]" aria-hidden="true" />
              <HalfStar />
              <span className="ml-2 text-sm text-[#ECE4D6] tabular-nums">
                {RESTAURANT_INFO.reviewCount} Google Reviews
              </span>
            </div>

            <p className="text-sm text-[#DFD5C5]/90 leading-relaxed">
              Every review and rating shown here reflects the verified Google profile for{' '}
              <strong className="font-medium text-[#FAF8F3]">{RESTAURANT_INFO.name}</strong>.
              Visit Google Maps to explore full guest reviews and photos.
            </p>

            <a
              href={RESTAURANT_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-6 py-3.5 text-xs font-semibold tracking-wider uppercase bg-[#D4B47B] text-[#0E241C] hover:bg-[#E5CFA2] transition-colors rounded-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF8F3]"
            >
              <span>Visit Google Maps Profile</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </motion.div>

          {/* Verified Profile Highlight Cards (No fabricated testimonials) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D4B47B]">
                Guest Standing
              </p>
              <h2
                className="font-display font-semibold text-[#FAF8F3] leading-[1.1]"
                style={{
                  fontSize: 'clamp(2rem, 3.4vw, 2.85rem)',
                  textWrap: 'balance',
                }}
              >
                Recognized Hospitality in Kudasan, Gandhinagar
              </h2>
            </div>

            <div className="grid sm:grid-cols-3 gap-5">
              {VERIFIED_PROFILE_FACTS.map((fact) => (
                <div
                  key={fact.index}
                  className="bg-[#081712]/55 border border-[#D4B47B]/20 p-6 rounded-sm space-y-2.5"
                >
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
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
