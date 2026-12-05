import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { RESTAURANT_IMAGES, RESTAURANT_INFO } from '../data/restaurant';
import { ResilientImage } from './ResilientImage';

interface ShowcaseCardProps {
  image: string;
  alt: string;
  kicker: string;
  title: string;
  description: string;
}

function ShowcasePortraitCard({ image, alt, kicker, title, description }: ShowcaseCardProps) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const prefersReducedMotion = useReducedMotion();

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-y * 5).toFixed(2)),
      rotateY: Number((x * 5).toFixed(2)),
    });
  };

  return (
    <div
      className="perspective-1200"
      onPointerMove={onMove}
      onPointerLeave={() => setTilt({ rotateX: 0, rotateY: 0 })}
    >
      <motion.article
        animate={prefersReducedMotion ? undefined : tilt}
        transition={{ type: 'spring', stiffness: 180, damping: 22 }}
        className="preserve-3d group bg-[#153328] border border-[#D4B47B]/25 rounded-sm overflow-hidden flex flex-col h-full"
      >
        <div className="relative aspect-[3/4] overflow-hidden bg-[#081712]">
          <ResilientImage
            src={image}
            alt={alt}
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            fallbackTitle={title}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#081712]/85 via-transparent to-transparent"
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
      </motion.article>
    </div>
  );
}

const PORTRAIT_SHOWCASES: ShowcaseCardProps[] = [
  {
    image: RESTAURANT_IMAGES.feastSpread,
    alt: 'Grand table spread of curries, rice, flatbreads, raita, and buttermilk at The Grand Murlidhar',
    kicker: 'Family Spread',
    title: 'Shared Table Feast',
    description:
      'Rich gravies, freshly roasted flatbreads, fragrant rice, and chilled accompaniments served together.',
  },
  {
    image: RESTAURANT_IMAGES.traditionalThaliSpread,
    alt: 'Traditional flatbreads, rotla, papad baskets, sabzi, and spiced buttermilk on marble',
    kicker: 'Regional Warmth',
    title: 'Traditional Breads & Chaas',
    description:
      'Hand-rolled rotla, spiced flatbreads, crisp papad, and cooling buttermilk prepared for comforting meals.',
  },
  {
    image: RESTAURANT_IMAGES.tandooriKebabDual,
    alt: 'Dual platters of roasted paneer tikka and green kebabs served with mint chutney',
    kicker: 'Charred Starters',
    title: 'Tandoori & Kebab Platters',
    description:
      'Char-grilled skewers and spiced green patties plated over crisp slaw with vibrant house chutney.',
  },
  {
    image: RESTAURANT_IMAGES.indoChineseSpread,
    alt: 'Wok-tossed noodles, crispy starters with grated cheese, and savory soup',
    kicker: 'Evening Favorites',
    title: 'Wok Noodles & Crisp Plates',
    description:
      'Aromatic tossed noodles, crispy golden bites, and tangy stir-fried plates for lively group dining.',
  },
];

export function FoodShowcase() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="showcase"
      className="py-20 sm:py-28 bg-[#0E241C] text-[#FAF8F3] border-y border-[#D4B47B]/20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#D4B47B]/20 pb-8"
        >
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D4B47B]">
              Culinary Presentation
            </p>
            <h2
              className="font-display font-semibold text-[#FAF8F3] leading-[1.1]"
              style={{
                fontSize: 'clamp(2rem, 3.6vw, 3rem)',
                textWrap: 'balance',
              }}
            >
              Crafted for Shared Tables &amp; Rich Aromas
            </h2>
          </div>

          <div className="space-y-2 lg:text-right max-w-md">
            <p className="text-xs text-[#DFD5C5]/80 leading-relaxed">
              Visual presentation from our dining room tables. Official dish titles and pricing
              remain separately maintained in the digital menu.
            </p>
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E5CFA2] hover:text-[#FAF8F3] transition-colors tabular-nums"
            >
              <span>Inquire at {RESTAURANT_INFO.phoneDisplay}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* 4-Column Portrait Showcase Matching Real Vertical Food Photography */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PORTRAIT_SHOWCASES.map((item) => (
            <ShowcasePortraitCard key={item.title} {...item} />
          ))}
        </div>

        {/* Wide Overhead Panorama Feature Strip */}
        <div className="grid lg:grid-cols-12 gap-6 items-center bg-[#153328] border border-[#D4B47B]/25 rounded-sm overflow-hidden">
          <div className="lg:col-span-7 relative aspect-[16/7] overflow-hidden bg-[#081712]">
            <ResilientImage
              src={RESTAURANT_IMAGES.overheadCurrySpread}
              alt="Overhead spread of spiced Indian curries, rice bowls, and stuffed wraps"
              className="w-full h-full object-cover object-left scale-[1.08]"
              fallbackTitle="Curries & Accompaniments"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#153328]/70 pointer-events-none"
            />
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 space-y-3">
            <span className="text-xs uppercase tracking-[0.18em] text-[#D4B47B] block">
              Every Day · 11:00 AM – 11:30 PM
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#FAF8F3]">
              Generous Portions, Memorable Gatherings
            </h3>
            <p className="text-sm text-[#ECE4D6]/85 leading-relaxed">
              From midday family lunches to late-evening celebrations in Kudasan, every table at{' '}
              {RESTAURANT_INFO.shortName} is set for warmth, comfort, and shared enjoyment.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
