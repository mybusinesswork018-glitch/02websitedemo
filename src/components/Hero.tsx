import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowRight, Star } from 'lucide-react';
import { RESTAURANT_IMAGES, RESTAURANT_INFO } from '../data/restaurant';
import { ResilientImage } from './ResilientImage';

const HERO_SLIDES = [
  {
    src: RESTAURANT_IMAGES.heroReception,
    alt: 'The Grand Murlidhar Gandhinagar reception lounge featuring the TGM Taste of Gir wall emblem and warm brass lighting',
    position: 'object-center',
  },
  {
    src: RESTAURANT_IMAGES.heroDiningHall,
    alt: 'Main dining hall of The Grand Murlidhar Gandhinagar with tiered rattan chandelier and arched architectural details',
    position: 'object-center',
  },
];

export function Hero() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-y * 4).toFixed(2)),
      rotateY: Number((x * 5).toFixed(2)),
    });
  };

  const resetTilt = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <section
      id="top"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      className="relative bg-[#081712] text-[#FAF8F3] overflow-hidden"
    >
      {/* Full-viewport cinematic hero frame */}
      <div className="relative min-h-[90vh] lg:min-h-[94vh] flex items-center pt-20 pb-16">
        {/* Background Slideshow with GPU-composited transitions */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <AnimatePresence mode="sync">
            <motion.div
              key={HERO_SLIDES[slideIndex].src}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              <ResilientImage
                src={HERO_SLIDES[slideIndex].src}
                alt={HERO_SLIDES[slideIndex].alt}
                loading="eager"
                className={`w-full h-full object-cover ${HERO_SLIDES[slideIndex].position}`}
                fallbackTitle={RESTAURANT_INFO.name}
              />
            </motion.div>
          </AnimatePresence>

          {/* Measured contrast scrims ensuring >= 4.5:1 text legibility over warm architectural tones */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#081712]/90 via-[#0E241C]/68 to-[#081712]/38"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#081712]/90 via-transparent to-[#081712]/55"
          />
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 space-y-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm tracking-[0.18em] uppercase text-[#E5CFA2]"
            >
              <span>{RESTAURANT_INFO.brandIdentity}</span>
              <span aria-hidden="true">·</span>
              <span>The Grand Murlidhar Gandhinagar</span>
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-semibold tracking-tight text-[#FAF8F3] leading-[1.04] max-w-3xl"
              style={{
                fontSize: 'clamp(2.65rem, 5.4vw, 4.75rem)',
                textWrap: 'balance',
              }}
            >
              Experience The Taste of Gir
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-[#ECE4D6]/90 max-w-xl leading-relaxed"
            >
              A Memorable Dining Experience at The Grand Murlidhar.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="pt-2 flex flex-wrap items-center gap-4"
            >
              <a
                href="#menu"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold tracking-wider uppercase bg-[#D4B47B] text-[#0E241C] hover:bg-[#E5CFA2] transition-colors duration-200 rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF8F3]"
              >
                <span>Explore Our Menu</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#reserve"
                className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold tracking-wider uppercase border border-[#D4B47B]/65 text-[#FAF8F3] hover:bg-[#FAF8F3]/10 hover:border-[#E5CFA2] transition-colors duration-200 rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B47B]"
              >
                <span>Reserve Your Table</span>
              </a>
            </motion.div>
          </div>

          {/* Subtle 3D Perspective Architectural Card (Desktop) */}
          <div className="hidden lg:flex lg:col-span-4 justify-end perspective-1200">
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : { rotateX: tilt.rotateX, rotateY: tilt.rotateY }
              }
              transition={{ type: 'spring', stiffness: 160, damping: 20 }}
              className="preserve-3d w-full max-w-xs bg-[#0E241C]/85 backdrop-blur-md border border-[#D4B47B]/35 p-6 rounded-sm shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#D4B47B]/20 pb-4 mb-4">
                <span className="font-display text-xl text-[#E5CFA2] tracking-wide">
                  {RESTAURANT_INFO.brandIdentity}
                </span>
                <span className="text-xs text-[#DFD5C5]/85 tabular-nums">
                  {RESTAURANT_INFO.priceRange}
                </span>
              </div>

              <div className="space-y-3 text-sm text-[#ECE4D6]/90">
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#D4B47B]/85">
                    Location
                  </p>
                  <p className="mt-0.5 leading-snug">{RESTAURANT_INFO.shortAddress}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#D4B47B]/85">
                    Opening Hours
                  </p>
                  <p className="mt-0.5 tabular-nums">{RESTAURANT_INFO.hours}</p>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#D4B47B]/20 flex items-center justify-between text-xs text-[#E5CFA2]">
                <span className="inline-flex items-center gap-1.5 tabular-nums font-medium">
                  <Star className="w-3.5 h-3.5 fill-[#D4B47B] text-[#D4B47B]" aria-hidden="true" />
                  {RESTAURANT_INFO.rating} / 5 ({RESTAURANT_INFO.reviewCount} Reviews)
                </span>
                <a
                  href="#contact"
                  className="underline underline-offset-4 hover:text-[#FAF8F3] transition-colors"
                >
                  Directions
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Slide Indicator & Scroll Prompt */}
        <div className="absolute bottom-6 inset-x-0 z-10 max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          <a
            href="#about"
            className="inline-flex items-center gap-2.5 text-xs tracking-[0.16em] uppercase text-[#ECE4D6]/80 hover:text-[#E5CFA2] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B47B] rounded-sm py-1"
          >
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="w-3.5 h-3.5 text-[#D4B47B]" aria-hidden="true" />
            </motion.span>
            <span>Scroll to explore</span>
          </a>

          <div className="flex items-center gap-2" role="group" aria-label="Hero photography slides">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => setSlideIndex(idx)}
                aria-label={`View restaurant photograph ${idx + 1}`}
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
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8 text-sm">
          <div className="flex flex-col">
            <span className="text-xs uppercase tracking-[0.14em] text-[#D4B47B]">
              Google Rating
            </span>
            <span className="mt-1 font-medium text-[#FAF8F3] tabular-nums">
              {RESTAURANT_INFO.rating} Stars · {RESTAURANT_INFO.reviewCount} Google Reviews
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs uppercase tracking-[0.14em] text-[#D4B47B]">
              Dining Range
            </span>
            <span className="mt-1 font-medium text-[#FAF8F3] tabular-nums">
              {RESTAURANT_INFO.priceRange}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs uppercase tracking-[0.14em] text-[#D4B47B]">
              Opening Hours
            </span>
            <span className="mt-1 font-medium text-[#FAF8F3] tabular-nums">
              {RESTAURANT_INFO.hours}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs uppercase tracking-[0.14em] text-[#D4B47B]">
              Reservations &amp; Desk
            </span>
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="mt-1 font-medium text-[#FAF8F3] hover:text-[#E5CFA2] transition-colors tabular-nums w-fit"
            >
              {RESTAURANT_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
