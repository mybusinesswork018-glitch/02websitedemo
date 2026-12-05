import { memo, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem, RESTAURANT_INFO } from '../data/restaurant';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';
import { useInView } from '../hooks/useInView';
import { useLanguage } from '../i18n/LanguageContext';

type GalleryFilterKey = 'All' | GalleryItem['category'];

interface GalleryCardProps {
  item: GalleryItem;
  displayTitle: string;
  displayCategory: string;
  index: number;
  onSelect: (index: number) => void;
}

const GalleryCard = memo(function GalleryCard({
  item,
  displayTitle,
  displayCategory,
  index,
  onSelect,
}: GalleryCardProps) {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.08 });

  return (
    <div
      ref={ref}
      style={
        {
          '--reveal-delay': `${(index % 3) * 80}ms`,
          '--reveal-duration': '780ms',
        } as React.CSSProperties
      }
      className={`break-inside-avoid w-full reveal-up ${isInView ? 'is-visible' : ''} ${
        item.aspectClass
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect(index)}
        className="luxury-card-dark w-full h-full group relative overflow-hidden rounded-sm border border-[#C8B89E]/75 bg-[#0E241C] text-left block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8914D]"
      >
        <ResilientImage
          src={item.src}
          alt={item.alt}
          sizes="(max-width: 640px) 94vw, (max-width: 1024px) 47vw, 31vw"
          className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${
            item.imgClass || 'object-center'
          }`}
          fallbackTitle={displayTitle}
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#081712]/85 via-[#081712]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300 pointer-events-none"
        />

        <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#0E241C]/80 border border-[#D4B47B]/40 flex items-center justify-center text-[#E5CFA2] opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
          <Maximize2 className="w-4 h-4" aria-hidden="true" />
        </div>

        <div className="absolute bottom-4 left-4 right-4 text-[#FAF8F3] space-y-1 pointer-events-none">
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#E5CFA2] block">
            {displayCategory}
          </span>
          <h3 className="font-display text-xl sm:text-2xl font-medium leading-tight">
            {displayTitle}
          </h3>
        </div>
      </button>
    </div>
  );
});

export const GallerySection = memo(function GallerySection() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<GalleryFilterKey>('All');
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const filterOptions: Array<{ key: GalleryFilterKey; label: string }> = useMemo(
    () => [
      { key: 'All', label: t.gallery.filters.all },
      { key: 'Restaurant Interior', label: t.gallery.filters.interior },
      { key: 'Dining Experience', label: t.gallery.filters.experience },
      { key: 'Food Photography', label: t.gallery.filters.food },
      { key: 'Table Settings', label: t.gallery.filters.tableSettings },
      { key: 'Restaurant Ambience', label: t.gallery.filters.ambience },
    ],
    [t]
  );

  const categoryLabelMap = useMemo<Record<GalleryItem['category'], string>>(
    () => ({
      'Restaurant Interior': t.gallery.filters.interior,
      'Dining Experience': t.gallery.filters.experience,
      'Food Photography': t.gallery.filters.food,
      'Table Settings': t.gallery.filters.tableSettings,
      'Restaurant Ambience': t.gallery.filters.ambience,
    }),
    [t]
  );

  const visibleItems = useMemo(
    () =>
      filter === 'All'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === filter),
    [filter]
  );

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIdx(null);
      if (e.key === 'ArrowRight') {
        setSelectedIdx((prev) => (prev === null ? null : (prev + 1) % visibleItems.length));
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIdx((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIdx, visibleItems.length]);

  const activePhoto = selectedIdx !== null ? visibleItems[selectedIdx] : null;
  const activeCopy = activePhoto ? t.gallery.items[activePhoto.id] : null;

  return (
    <section id="gallery" className="perf-section py-16 sm:py-24 lg:py-28 bg-[#F6F2EA] text-[#181A18]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        <Reveal durationMs={760}>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#DFD5C5] pb-8">
            <div className="space-y-3 max-w-2xl min-w-0">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#977234]">
                {t.gallery.eyebrow}
              </p>
              <h2
                className="font-display font-semibold text-[#0E241C] leading-[1.12]"
                style={{
                  fontSize: 'clamp(1.9rem, 3.6vw, 3.2rem)',
                  textWrap: 'balance',
                }}
              >
                {t.gallery.headline}
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-[#595E59] max-w-md leading-relaxed">
              {t.gallery.subtitleBefore}
              <strong className="font-medium text-[#0E241C]">{RESTAURANT_INFO.name}</strong>
              {t.gallery.subtitleAfter}
            </p>
          </div>
        </Reveal>

        {/* Category Filter Bar */}
        <Reveal delayMs={80} durationMs={720}>
          <div
            role="tablist"
            aria-label={t.gallery.eyebrow}
            className="flex items-center gap-2 overflow-x-auto max-w-full min-w-0 pb-1"
          >
            {filterOptions.map((opt) => (
              <button
                key={opt.key}
                type="button"
                role="tab"
                aria-selected={filter === opt.key}
                onClick={() => {
                  setFilter(opt.key);
                  setSelectedIdx(null);
                }}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8914D] ${
                  filter === opt.key
                    ? 'bg-[#0E241C] text-[#FAF8F3]'
                    : 'bg-[#FAF8F3] text-[#595E59] hover:text-[#0E241C] border border-[#DFD5C5]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* True-Proportion Multi-Column Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {visibleItems.map((item, idx) => {
            const copy = t.gallery.items[item.id];
            return (
              <GalleryCard
                key={item.id}
                item={item}
                displayTitle={copy?.title || item.title}
                displayCategory={categoryLabelMap[item.category]}
                index={idx}
                onSelect={setSelectedIdx}
              />
            );
          })}
        </div>
      </div>

      {/* Full-Screen Lightbox */}
      {activePhoto && selectedIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeCopy?.title || activePhoto.title}
          className="fixed inset-0 z-50 h-[100dvh] bg-[#081712]/96 flex flex-col justify-between p-3 sm:p-8 text-[#FAF8F3]"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="space-y-0.5 min-w-0">
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.16em] text-[#D4B47B] block truncate">
                {categoryLabelMap[activePhoto.category]}
              </span>
              <p className="font-display text-lg sm:text-2xl text-[#FAF8F3] truncate">
                {activeCopy?.title || activePhoto.title}
              </p>
            </div>

            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
              <span className="text-xs text-[#DFD5C5] tabular-nums">
                {selectedIdx + 1} / {visibleItems.length}
              </span>
              <button
                type="button"
                onClick={() => setSelectedIdx(null)}
                aria-label={t.gallery.closeLightboxAria}
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-sm border border-[#D4B47B]/40 hover:bg-[#FAF8F3]/10 flex items-center justify-center text-[#FAF8F3]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="relative flex-1 my-3 sm:my-4 flex items-center justify-center min-h-0">
            <button
              type="button"
              onClick={() =>
                setSelectedIdx(
                  (selectedIdx - 1 + visibleItems.length) % visibleItems.length
                )
              }
              aria-label={t.gallery.prevAria}
              className="hidden sm:flex w-12 h-12 rounded-full border border-[#D4B47B]/40 hover:bg-[#FAF8F3]/10 items-center justify-center mr-4 shrink-0"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="max-h-full max-w-5xl w-full h-full flex items-center justify-center overflow-hidden rounded-sm border border-[#D4B47B]/25 bg-[#0E241C]">
              <ResilientImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                loading="eager"
                decoding="async"
                sizes="90vw"
                className="max-h-[62dvh] sm:max-h-[72dvh] w-auto max-w-full object-contain"
                fallbackTitle={activeCopy?.title || activePhoto.title}
              />
            </div>

            <button
              type="button"
              onClick={() => setSelectedIdx((selectedIdx + 1) % visibleItems.length)}
              aria-label={t.gallery.nextAria}
              className="hidden sm:flex w-12 h-12 rounded-full border border-[#D4B47B]/40 hover:bg-[#FAF8F3]/10 items-center justify-center ml-4 shrink-0"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 border-t border-[#D4B47B]/20 pt-3 sm:pt-4">
            <p className="text-xs sm:text-sm text-[#DFD5C5]/90 text-center sm:text-left line-clamp-2 sm:line-clamp-none">
              {activeCopy?.caption || activePhoto.caption}
            </p>
            <div className="flex sm:hidden items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setSelectedIdx(
                    (selectedIdx - 1 + visibleItems.length) % visibleItems.length
                  )
                }
                className="px-4 py-2 text-xs uppercase tracking-wider border border-[#D4B47B]/40 rounded-sm"
              >
                {t.gallery.prevShort}
              </button>
              <button
                type="button"
                onClick={() => setSelectedIdx((selectedIdx + 1) % visibleItems.length)}
                className="px-4 py-2 text-xs uppercase tracking-wider border border-[#D4B47B]/40 rounded-sm"
              >
                {t.gallery.nextShort}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
});
