import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { RESTAURANT_IMAGES, RESTAURANT_INFO } from '../data/restaurant';
import { ResilientImage } from './ResilientImage';

const EDITORIAL_PILLARS = [
  {
    index: '01.',
    title: 'Taste of Gir Identity',
    text: 'Inspired by warm hospitality, earthy brick and brass textures, and unhurried dining traditions brought to Kudasan, Gandhinagar.',
  },
  {
    index: '02.',
    title: 'Crafted Ambience',
    text: 'Curved banquettes, illuminated brick arches, woven cane screens, and serene lighting suited to every gathering.',
  },
  {
    index: '03.',
    title: 'Open Every Day',
    text: `Welcoming families, friends, and celebrations daily from 11:00 AM – 11:30 PM at ${RESTAURANT_INFO.shortAddress}.`,
  },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const leftCardY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [18, -18]);
  const rightCardY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [-14, 14]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 sm:py-28 bg-[#F6F2EA] text-[#181A18] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Editorial Copy Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between space-y-10"
          >
            <div className="space-y-6">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#977234]">
                About The Grand Murlidhar
              </p>

              <h2
                className="font-display font-semibold text-[#0E241C] leading-[1.08]"
                style={{
                  fontSize: 'clamp(2.1rem, 3.8vw, 3.25rem)',
                  textWrap: 'balance',
                }}
              >
                Tradition, Taste &amp; Togetherness.
              </h2>

              <div className="h-px w-24 bg-[#B8914D]/60" aria-hidden="true" />

              <p className="text-base sm:text-lg text-[#323632] leading-relaxed max-w-xl">
                Located at Siddhraj Z Square in Kudasan, Gandhinagar,{' '}
                <strong className="font-semibold text-[#0E241C]">{RESTAURANT_INFO.name}</strong>{' '}
                brings the spirit of <strong className="font-semibold text-[#0E241C]">Taste of Gir</strong>{' '}
                to an inviting fine dining setting. Every detail—from the calm of the dining room
                and warm brick arches to attentive table service—is thoughtfully arranged for guests
                to share a memorable meal together.
              </p>

              <p className="text-base text-[#595E59] leading-relaxed max-w-xl">
                Whether visiting for a midday lunch or an evening family dinner, guests experience
                consistent hospitality every day of the week within a welcoming price range of{' '}
                <span className="font-medium text-[#0E241C] tabular-nums">
                  {RESTAURANT_INFO.priceRange}
                </span>
                .
              </p>
            </div>

            {/* Clean Unboxed Editorial Pillars */}
            <div className="grid sm:grid-cols-3 gap-6 pt-8 border-t border-[#DFD5C5]">
              {EDITORIAL_PILLARS.map((pillar) => (
                <div key={pillar.index} className="space-y-2">
                  <span className="font-display text-2xl font-semibold text-[#B8914D] tabular-nums block">
                    {pillar.index}
                  </span>
                  <h3 className="text-sm font-semibold text-[#0E241C] tracking-wide">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#595E59] leading-relaxed">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Dual Portrait Architectural Composition */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-6 items-center">
            <motion.div
              style={{ y: leftCardY }}
              className="relative aspect-[3/4] overflow-hidden rounded-sm border border-[#C8B89E]/80 bg-[#ECE4D6] shadow-lg"
            >
              <ResilientImage
                src={RESTAURANT_IMAGES.brandWallReception}
                alt="The Grand Murlidhar The Taste of Gir metallic crest on the reception wall"
                className="w-full h-full object-cover object-center"
                fallbackTitle="The Taste of Gir"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#081712]/65 via-transparent to-transparent pointer-events-none"
              />
              <div className="absolute bottom-3.5 left-3.5 right-3.5 text-[#FAF8F3]">
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#E5CFA2] block">
                  Reception Crest
                </span>
                <p className="font-display text-lg leading-tight">TGM · Taste of Gir</p>
              </div>
            </motion.div>

            <motion.div
              style={{ y: rightCardY }}
              className="relative aspect-[3/4] mt-8 sm:mt-12 overflow-hidden rounded-sm border border-[#C8B89E]/80 bg-[#ECE4D6] shadow-lg"
            >
              <ResilientImage
                src={RESTAURANT_IMAGES.brickArchBooth}
                alt="Curved banquette seating under warm backlit brick arch inside The Grand Murlidhar"
                className="w-full h-full object-cover object-center"
                fallbackTitle="Kudasan Dining Room"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#081712]/65 via-transparent to-transparent pointer-events-none"
              />
              <div className="absolute bottom-3.5 left-3.5 right-3.5 text-[#FAF8F3]">
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#E5CFA2] block">
                  Dining Sanctuary
                </span>
                <p className="font-display text-lg leading-tight">Brick Arch Seating</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
