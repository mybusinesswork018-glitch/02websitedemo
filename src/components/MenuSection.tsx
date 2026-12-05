import { memo, useCallback, useEffect, useMemo, useState } from 'react';
import {
  Edit3,
  Phone,
  Plus,
  RotateCcw,
  Search,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import {
  DEFAULT_MENU_CATEGORIES,
  DEFAULT_MENU_ITEMS,
  MenuCategory,
  MenuItem,
} from '../data/menu';
import { RESTAURANT_INFO } from '../data/restaurant';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';
import { useInView } from '../hooks/useInView';
import { useLanguage } from '../i18n/LanguageContext';

const STORAGE_KEY = 'tgm_gandhinagar_custom_menu_v2';

interface MenuItemCardProps {
  item: MenuItem;
  categoryLabel: string;
  entryPrefix: string;
  menuSlotBadge: string;
  index: number;
}

const MenuItemCard = memo(function MenuItemCard({
  item,
  categoryLabel,
  entryPrefix,
  menuSlotBadge,
  index,
}: MenuItemCardProps) {
  const { ref, isInView } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      style={
        {
          '--reveal-delay': `${(index % 2) * 80}ms`,
          '--reveal-duration': '740ms',
        } as React.CSSProperties
      }
      className={`h-full reveal-up ${isInView ? 'is-visible' : ''}`}
    >
      <article className="luxury-card-light group h-full bg-[#F6F2EA] border border-[#DFD5C5] rounded-sm overflow-hidden flex flex-col sm:flex-row">
        <div className="sm:w-44 shrink-0 aspect-[5/6] sm:aspect-[4/5] bg-[#0E241C] overflow-hidden relative">
          {item.image ? (
            <ResilientImage
              src={item.image}
              alt={`Dish presentation from The Grand Murlidhar for ${item.name}`}
              sizes="(max-width: 640px) 92vw, 180px"
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              fallbackTitle={item.name}
            />
          ) : (
            <div className="w-full h-full min-h-[160px] flex flex-col items-center justify-center p-4 bg-gradient-to-br from-[#0E241C] to-[#1F4738] text-[#E5CFA2]">
              <UtensilsCrossed className="w-5 h-5 mb-2 opacity-80" aria-hidden="true" />
              <span className="font-display text-2xl tabular-nums">{item.itemCode}</span>
              <span className="text-[11px] uppercase tracking-[0.14em] text-[#DFD5C5]/75 mt-0.5 text-center">
                {menuSlotBadge}
              </span>
            </div>
          )}
        </div>

        <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between gap-4 min-w-0">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs text-[#977234]">
              <span className="font-medium tracking-wide truncate">{categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums text-[#8D7C64] whitespace-nowrap">
                {entryPrefix} {item.itemCode}
              </span>
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#0E241C] leading-snug">
              {item.name}
            </h3>

            <p className="text-sm text-[#595E59] leading-relaxed">{item.description}</p>
          </div>

          <div className="pt-3 border-t border-[#DFD5C5] flex flex-wrap items-center justify-between gap-2 sm:gap-4">
            <span className="text-xs text-[#8D7C64]">{item.note}</span>
            <span className="font-display text-xl font-semibold text-[#0E241C] tabular-nums whitespace-nowrap">
              {item.price}
            </span>
          </div>
        </div>
      </article>
    </div>
  );
});

export const MenuSection = memo(function MenuSection() {
  const { t } = useLanguage();
  const [customData, setCustomData] = useState<{
    categories: MenuCategory[];
    items: MenuItem[];
  } | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.categories) && Array.isArray(parsed.items)) {
          setCustomData({ categories: parsed.categories, items: parsed.items });
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Derive localized defaults unless user saved custom menu entries
  const categories = useMemo<MenuCategory[]>(() => {
    if (customData) return customData.categories;
    return DEFAULT_MENU_CATEGORIES.map((cat) => {
      const tr = t.menu.defaultCategoryLabels[cat.id];
      return tr ? { ...cat, label: tr.label, subtitle: tr.subtitle } : cat;
    });
  }, [customData, t]);

  const items = useMemo<MenuItem[]>(() => {
    if (customData) return customData.items;
    return DEFAULT_MENU_ITEMS.map((item) => ({
      ...item,
      name: `${t.menu.defaultItemDefaults.namePrefix} ${item.itemCode} — ${t.menu.defaultItemDefaults.nameSuffix}`,
      description: t.menu.defaultItemDefaults.description,
      price: t.menu.defaultItemDefaults.price,
      note: t.menu.defaultItemDefaults.note,
    }));
  }, [customData, t]);

  const persistMenu = useCallback(
    (nextCategories: MenuCategory[], nextItems: MenuItem[]) => {
      setCustomData({ categories: nextCategories, items: nextItems });
      try {
        window.localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ categories: nextCategories, items: nextItems })
        );
      } catch {
        // Ignore storage errors
      }
    },
    []
  );

  const resetMenu = useCallback(() => {
    setCustomData(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.categoryId === activeCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [items, activeCategory, searchQuery]);

  const categoryMap = useMemo(() => {
    const map = new Map<string, MenuCategory>();
    categories.forEach((cat) => map.set(cat.id, cat));
    return map;
  }, [categories]);

  const handleUpdateItem = useCallback(
    (id: string, field: keyof MenuItem, value: string) => {
      const nextItems = items.map((it) => (it.id === id ? { ...it, [field]: value } : it));
      persistMenu(categories, nextItems);
    },
    [categories, items, persistMenu]
  );

  const handleUpdateCategoryLabel = useCallback(
    (id: string, label: string) => {
      const nextCategories = categories.map((cat) =>
        cat.id === id ? { ...cat, label } : cat
      );
      persistMenu(nextCategories, items);
    },
    [categories, items, persistMenu]
  );

  const handleAddItem = useCallback(() => {
    const nextCode = String(items.length + 1).padStart(2, '0');
    const targetCategory =
      activeCategory === 'all' ? categories[0]?.id || 'section-1' : activeCategory;
    const newItem: MenuItem = {
      id: `item-${Date.now()}`,
      categoryId: targetCategory,
      itemCode: nextCode,
      name: `${t.menu.defaultItemDefaults.namePrefix} ${nextCode} — ${t.menu.modal.customDishSuffix}`,
      description: t.menu.modal.customDishDesc,
      price: t.menu.defaultItemDefaults.price,
      note: t.menu.modal.customNote,
    };
    persistMenu(categories, [...items, newItem]);
  }, [activeCategory, categories, items, persistMenu, t]);

  return (
    <section id="menu" className="perf-section py-16 sm:py-24 lg:py-28 bg-[#FAF8F3] text-[#181A18]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        {/* Header Row */}
        <Reveal durationMs={760}>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#DFD5C5] pb-8">
            <div className="space-y-3 max-w-2xl min-w-0">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#977234]">
                {t.menu.eyebrow}
              </p>
              <h2
                className="font-display font-semibold text-[#0E241C] leading-[1.12]"
                style={{
                  fontSize: 'clamp(1.9rem, 3.6vw, 3.2rem)',
                  textWrap: 'balance',
                }}
              >
                {t.menu.headline}
              </h2>
              <p className="text-sm sm:text-base text-[#595E59] leading-relaxed">
                {t.menu.subtitleBefore}
                <span className="font-medium text-[#0E241C]">{RESTAURANT_INFO.name}</span>
                {t.menu.subtitleMiddle}
                <span className="font-semibold text-[#0E241C] tabular-nums">
                  {t.hero.priceRangeValue}
                </span>
                .
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setIsEditorOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-wider uppercase border border-[#0E241C]/25 text-[#0E241C] hover:bg-[#0E241C] hover:text-[#FAF8F3] transition-colors rounded-sm whitespace-normal sm:whitespace-nowrap text-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8914D]"
              >
                <Edit3 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t.menu.customizeBtn}</span>
              </button>

              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-wider uppercase bg-[#0E241C] text-[#FAF8F3] hover:bg-[#153328] transition-colors rounded-sm whitespace-normal sm:whitespace-nowrap text-center shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8914D]"
              >
                <Phone className="w-3.5 h-3.5 text-[#D4B47B] shrink-0" aria-hidden="true" />
                <span>{t.menu.callBtn}</span>
              </a>
            </div>
          </div>
        </Reveal>

        {/* Transparent Template Notice */}
        <Reveal delayMs={60} durationMs={720}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-4 sm:px-5 py-4 bg-[#F6F2EA] border border-[#C8B89E]/70 rounded-sm text-sm">
            <p className="text-[#323632] min-w-0">
              <strong className="font-semibold text-[#0E241C]">{t.menu.pendingTitle}</strong>{' '}
              {t.menu.pendingBodyBefore}
              <span className="font-medium text-[#0E241C]">{t.menu.customizeBtn}</span>
              {t.menu.pendingBodyMiddle}
              <code className="text-xs font-mono text-[#977234] break-all">src/data/menu.ts</code>
              {t.menu.pendingBodyAfter}
            </p>
            <span className="text-xs font-medium text-[#977234] whitespace-nowrap shrink-0 tabular-nums">
              {items.length} {t.menu.editableSlotsLabel}
            </span>
          </div>
        </Reveal>

        {/* Filter & Search Bar */}
        <Reveal delayMs={100} durationMs={720}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 min-w-0">
            <div
              role="tablist"
              aria-label={t.menu.eyebrow}
              className="flex items-center gap-1.5 overflow-x-auto max-w-full min-w-0 pb-1"
            >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8914D] ${
                activeCategory === 'all'
                  ? 'bg-[#0E241C] text-[#FAF8F3]'
                  : 'bg-[#F6F2EA] text-[#595E59] hover:text-[#0E241C] border border-[#DFD5C5]'
              }`}
            >
              {t.menu.allSectionsTab}
            </button>

            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8914D] ${
                  activeCategory === cat.id
                    ? 'bg-[#0E241C] text-[#FAF8F3]'
                    : 'bg-[#F6F2EA] text-[#595E59] hover:text-[#0E241C] border border-[#DFD5C5]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

            <div className="relative w-full md:w-72 shrink-0">
              <Search
                className="w-4 h-4 text-[#8D7C64] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.menu.searchPlaceholder}
                aria-label={t.menu.searchAria}
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#F6F2EA] border border-[#DFD5C5] rounded-sm text-[#181A18] placeholder:text-[#8D7C64] focus:outline-none focus:border-[#B8914D]"
              />
            </div>
          </div>
        </Reveal>

        {/* Menu Cards Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-16 px-4 text-center border border-[#DFD5C5] bg-[#F6F2EA] rounded-sm space-y-3">
            <UtensilsCrossed className="w-7 h-7 text-[#977234] mx-auto" aria-hidden="true" />
            <p className="font-display text-2xl text-[#0E241C]">{t.menu.emptyTitle}</p>
            <p className="text-sm text-[#595E59]">{t.menu.emptyBody}</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-[#0E241C] text-[#FAF8F3] rounded-sm"
            >
              {t.menu.resetFilter}
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {filteredItems.map((item, idx) => (
              <MenuItemCard
                key={item.id}
                item={item}
                categoryLabel={categoryMap.get(item.categoryId)?.label || ''}
                entryPrefix={t.menu.entryPrefix}
                menuSlotBadge={t.menu.menuSlotBadge}
                index={idx}
              />
            ))}
          </div>
        )}
      </div>

      {/* Interactive Menu Customizer Modal */}
      {isEditorOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="menu-customizer-title"
          className="fixed inset-0 z-50 bg-[#081712]/80 flex items-center justify-center p-3 sm:p-4"
        >
          <div className="bg-[#FAF8F3] border border-[#C8B89E] rounded-sm max-w-3xl w-full max-h-[88dvh] flex flex-col shadow-2xl overflow-hidden">
            <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[#DFD5C5] flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h3
                  id="menu-customizer-title"
                  className="font-display text-xl sm:text-2xl font-semibold text-[#0E241C]"
                >
                  {t.menu.modal.title}
                </h3>
                <p className="text-xs text-[#595E59]">{t.menu.modal.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setIsEditorOpen(false)}
                aria-label={t.menu.modal.closeAria}
                className="w-10 h-10 shrink-0 inline-flex items-center justify-center rounded-sm text-[#595E59] hover:text-[#0E241C] hover:bg-[#ECE4D6]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-6 overflow-y-auto space-y-6">
              <div className="space-y-3">
                <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#977234]">
                  {t.menu.modal.categoryLabelsHeading}
                </h4>
                <div className="grid sm:grid-cols-2 gap-3">
                  {categories.map((cat) => (
                    <label key={cat.id} className="block min-w-0 space-y-1">
                      <span className="text-xs text-[#595E59]">{cat.subtitle}</span>
                      <input
                        type="text"
                        value={cat.label}
                        onChange={(e) => handleUpdateCategoryLabel(cat.id, e.target.value)}
                        className="w-full min-w-0 px-3 py-2 text-sm bg-[#F6F2EA] border border-[#DFD5C5] rounded-sm focus:outline-none focus:border-[#B8914D]"
                      />
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#977234]">
                    {t.menu.modal.dishEntriesHeading} ({items.length})
                  </h4>
                  <button
                    type="button"
                    onClick={handleAddItem}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#0E241C] text-[#FAF8F3] rounded-sm hover:bg-[#153328] whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.menu.modal.addDishSlot}</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 bg-[#F6F2EA] border border-[#DFD5C5] rounded-sm grid sm:grid-cols-12 gap-3"
                    >
                      <div className="sm:col-span-6 min-w-0 space-y-1">
                        <label className="text-xs text-[#595E59] block">
                          {t.menu.modal.dishNameLabel} ({item.itemCode})
                        </label>
                        <input
                          type="text"
                          value={item.name}
                          onChange={(e) => handleUpdateItem(item.id, 'name', e.target.value)}
                          className="w-full min-w-0 px-3 py-2 text-sm bg-[#FAF8F3] border border-[#DFD5C5] rounded-sm focus:outline-none focus:border-[#B8914D]"
                        />
                      </div>

                      <div className="sm:col-span-3 min-w-0 space-y-1">
                        <label className="text-xs text-[#595E59] block">
                          {t.menu.modal.priceLabel}
                        </label>
                        <input
                          type="text"
                          value={item.price}
                          onChange={(e) => handleUpdateItem(item.id, 'price', e.target.value)}
                          className="w-full min-w-0 px-3 py-2 text-sm bg-[#FAF8F3] border border-[#DFD5C5] rounded-sm tabular-nums focus:outline-none focus:border-[#B8914D]"
                        />
                      </div>

                      <div className="sm:col-span-3 min-w-0 space-y-1">
                        <label className="text-xs text-[#595E59] block">
                          {t.menu.modal.categoryLabel}
                        </label>
                        <select
                          value={item.categoryId}
                          onChange={(e) => handleUpdateItem(item.id, 'categoryId', e.target.value)}
                          className="w-full min-w-0 px-3 py-2 text-sm bg-[#FAF8F3] border border-[#DFD5C5] rounded-sm focus:outline-none focus:border-[#B8914D]"
                        >
                          {categories.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                              {cat.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="sm:col-span-12 min-w-0 space-y-1">
                        <label className="text-xs text-[#595E59] block">
                          {t.menu.modal.descriptionLabel}
                        </label>
                        <input
                          type="text"
                          value={item.description}
                          onChange={(e) =>
                            handleUpdateItem(item.id, 'description', e.target.value)
                          }
                          className="w-full min-w-0 px-3 py-2 text-sm bg-[#FAF8F3] border border-[#DFD5C5] rounded-sm focus:outline-none focus:border-[#B8914D]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-t border-[#DFD5C5] bg-[#F6F2EA] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={resetMenu}
                className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#595E59] hover:text-[#0E241C]"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t.menu.modal.resetTemplate}</span>
              </button>

              <button
                type="button"
                onClick={() => setIsEditorOpen(false)}
                className="px-5 sm:px-6 py-2.5 text-xs font-semibold uppercase tracking-wider bg-[#0E241C] text-[#FAF8F3] hover:bg-[#153328] rounded-sm"
              >
                {t.menu.modal.done}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
});
