import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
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

const STORAGE_KEY = 'tgm_gandhinagar_custom_menu_v2';

export function MenuSection() {
  const prefersReducedMotion = useReducedMotion();
  const [categories, setCategories] = useState<MenuCategory[]>(DEFAULT_MENU_CATEGORIES);
  const [items, setItems] = useState<MenuItem[]>(DEFAULT_MENU_ITEMS);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  // Load any local custom preview edits
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.categories) && Array.isArray(parsed.items)) {
          setCategories(parsed.categories);
          setItems(parsed.items);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const persistMenu = (nextCategories: MenuCategory[], nextItems: MenuItem[]) => {
    setCategories(nextCategories);
    setItems(nextItems);
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ categories: nextCategories, items: nextItems })
      );
    } catch {
      // Ignore storage errors
    }
  };

  const resetMenu = () => {
    setCategories(DEFAULT_MENU_CATEGORIES);
    setItems(DEFAULT_MENU_ITEMS);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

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

  const handleUpdateItem = (id: string, field: keyof MenuItem, value: string) => {
    const nextItems = items.map((it) => (it.id === id ? { ...it, [field]: value } : it));
    persistMenu(categories, nextItems);
  };

  const handleUpdateCategoryLabel = (id: string, label: string) => {
    const nextCategories = categories.map((cat) =>
      cat.id === id ? { ...cat, label } : cat
    );
    persistMenu(nextCategories, items);
  };

  const handleAddItem = () => {
    const nextCode = String(items.length + 1).padStart(2, '0');
    const targetCategory =
      activeCategory === 'all' ? categories[0]?.id || 'section-1' : activeCategory;
    const newItem: MenuItem = {
      id: `item-${Date.now()}`,
      categoryId: targetCategory,
      itemCode: nextCode,
      name: `Menu Entry ${nextCode} — Custom Dish`,
      description: 'Editable dish description.',
      price: '₹ TBD',
      note: 'Custom entry',
    };
    persistMenu(categories, [...items, newItem]);
  };

  return (
    <section id="menu" className="py-20 sm:py-28 bg-[#FAF8F3] text-[#181A18]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#DFD5C5] pb-8">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#977234]">
              Digital Menu Architecture
            </p>
            <h2
              className="font-display font-semibold text-[#0E241C] leading-[1.08]"
              style={{
                fontSize: 'clamp(2.1rem, 3.8vw, 3.25rem)',
                textWrap: 'balance',
              }}
            >
              Curated Menu Experience
            </h2>
            <p className="text-sm sm:text-base text-[#595E59] leading-relaxed">
              Structured and ready for the official dish catalog of{' '}
              <span className="font-medium text-[#0E241C]">{RESTAURANT_INFO.name}</span>. Verified
              dining price range:{' '}
              <span className="font-semibold text-[#0E241C] tabular-nums">
                {RESTAURANT_INFO.priceRange}
              </span>
              .
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsEditorOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-wider uppercase border border-[#0E241C]/25 text-[#0E241C] hover:bg-[#0E241C] hover:text-[#FAF8F3] transition-colors rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8914D]"
            >
              <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Customize Menu Data</span>
            </button>

            <a
              href={RESTAURANT_INFO.phoneHref}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-wider uppercase bg-[#0E241C] text-[#FAF8F3] hover:bg-[#153328] transition-colors rounded-sm whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8914D]"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4B47B]" aria-hidden="true" />
              <span>Call for Daily Menu</span>
            </a>
          </div>
        </div>

        {/* Transparent Template Notice */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 bg-[#F6F2EA] border border-[#C8B89E]/70 rounded-sm text-sm">
          <p className="text-[#323632]">
            <strong className="font-semibold text-[#0E241C]">Official Menu Pending:</strong>{' '}
            No dishes or item prices are invented here. Use{' '}
            <span className="font-medium text-[#0E241C]">Customize Menu Data</span> to preview real
            dishes or update <code className="text-xs font-mono text-[#977234]">src/data/menu.ts</code>{' '}
            when supplied.
          </p>
          <span className="text-xs font-medium text-[#977234] whitespace-nowrap shrink-0 tabular-nums">
            {items.length} Editable Slots
          </span>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Menu Categories"
            className="flex items-center gap-1.5 overflow-x-auto pb-1"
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
              All Sections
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
              placeholder="Filter menu entries..."
              aria-label="Filter menu entries"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#F6F2EA] border border-[#DFD5C5] rounded-sm text-[#181A18] placeholder:text-[#8D7C64] focus:outline-none focus:border-[#B8914D]"
            />
          </div>
        </div>

        {/* Menu Cards Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-16 text-center border border-[#DFD5C5] bg-[#F6F2EA] rounded-sm space-y-3">
            <UtensilsCrossed className="w-7 h-7 text-[#977234] mx-auto" aria-hidden="true" />
            <p className="font-display text-2xl text-[#0E241C]">No matching menu entries</p>
            <p className="text-sm text-[#595E59]">
              Try clearing your filter or selecting All Sections.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-[#0E241C] text-[#FAF8F3] rounded-sm"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <motion.div layout={!prefersReducedMotion} className="grid md:grid-cols-2 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => {
                const cat = categoryMap.get(item.categoryId);
                return (
                  <motion.article
                    key={item.id}
                    layout={!prefersReducedMotion}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="group bg-[#F6F2EA] border border-[#DFD5C5] hover:border-[#B8914D]/70 rounded-sm overflow-hidden transition-all duration-300 hover:-translate-y-0.5 flex flex-col sm:flex-row"
                  >
                    {/* Portrait-Friendly Visual Slot */}
                    <div className="sm:w-44 shrink-0 aspect-[4/5] sm:aspect-[4/5] bg-[#0E241C] overflow-hidden relative">
                      {item.image ? (
                        <ResilientImage
                          src={item.image}
                          alt={`Dish presentation from The Grand Murlidhar for ${item.name}`}
                          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                          fallbackTitle={item.name}
                        />
                      ) : (
                        <div className="w-full h-full min-h-[160px] flex flex-col items-center justify-center p-4 bg-gradient-to-br from-[#0E241C] to-[#1F4738] text-[#E5CFA2]">
                          <UtensilsCrossed className="w-5 h-5 mb-2 opacity-80" aria-hidden="true" />
                          <span className="font-display text-2xl tabular-nums">
                            {item.itemCode}
                          </span>
                          <span className="text-[11px] uppercase tracking-[0.16em] text-[#DFD5C5]/75 mt-0.5">
                            Menu Slot
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Content Slot */}
                    <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 text-xs text-[#977234]">
                          <span className="font-medium tracking-wide">
                            {cat?.label || 'Menu Section'}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums text-[#8D7C64]">Entry {item.itemCode}</span>
                        </div>

                        <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#0E241C] leading-snug">
                          {item.name}
                        </h3>

                        <p className="text-sm text-[#595E59] leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#DFD5C5] flex items-center justify-between gap-4">
                        <span className="text-xs text-[#8D7C64]">{item.note}</span>
                        <span className="font-display text-xl font-semibold text-[#0E241C] tabular-nums whitespace-nowrap">
                          {item.price}
                        </span>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Interactive Menu Customizer Modal */}
      {isEditorOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="menu-customizer-title"
          className="fixed inset-0 z-50 bg-[#081712]/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-[#FAF8F3] border border-[#C8B89E] rounded-sm max-w-3xl w-full max-h-[86vh] flex flex-col shadow-2xl">
            <div className="px-6 py-4 border-b border-[#DFD5C5] flex items-center justify-between gap-4">
              <div>
                <h3
                  id="menu-customizer-title"
                  className="font-display text-2xl font-semibold text-[#0E241C]"
                >
                  Customize Menu Preview
                </h3>
                <p className="text-xs text-[#595E59]">
                  Preview official categories, dishes, and prices live in your browser.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsEditorOpen(false)}
                aria-label="Close menu customizer"
                className="w-10 h-10 inline-flex items-center justify-center rounded-sm text-[#595E59] hover:text-[#0E241C] hover:bg-[#ECE4D6]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              {/* Category Names */}
              <div className="space-y-3">
                <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#977234]">
                  Category Labels
                </h4>
                <div className="grid sm:grid-cols-2 gap-3">
                  {categories.map((cat) => (
                    <label key={cat.id} className="block space-y-1">
                      <span className="text-xs text-[#595E59]">{cat.subtitle}</span>
                      <input
                        type="text"
                        value={cat.label}
                        onChange={(e) => handleUpdateCategoryLabel(cat.id, e.target.value)}
                        className="w-full px-3 py-2 text-sm bg-[#F6F2EA] border border-[#DFD5C5] rounded-sm focus:outline-none focus:border-[#B8914D]"
                      />
                    </label>
                  ))}
                </div>
              </div>

              {/* Menu Items */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#977234]">
                    Dish Entries ({items.length})
                  </h4>
                  <button
                    type="button"
                    onClick={handleAddItem}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#0E241C] text-[#FAF8F3] rounded-sm hover:bg-[#153328]"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Add Dish Slot</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 bg-[#F6F2EA] border border-[#DFD5C5] rounded-sm grid sm:grid-cols-12 gap-3"
                    >
                      <div className="sm:col-span-6 space-y-1">
                        <label className="text-xs text-[#595E59] block">
                          Dish Name ({item.itemCode})
                        </label>
                        <input
                          type="text"
                          value={item.name}
                          onChange={(e) => handleUpdateItem(item.id, 'name', e.target.value)}
                          className="w-full px-3 py-2 text-sm bg-[#FAF8F3] border border-[#DFD5C5] rounded-sm focus:outline-none focus:border-[#B8914D]"
                        />
                      </div>

                      <div className="sm:col-span-3 space-y-1">
                        <label className="text-xs text-[#595E59] block">Price</label>
                        <input
                          type="text"
                          value={item.price}
                          onChange={(e) => handleUpdateItem(item.id, 'price', e.target.value)}
                          className="w-full px-3 py-2 text-sm bg-[#FAF8F3] border border-[#DFD5C5] rounded-sm tabular-nums focus:outline-none focus:border-[#B8914D]"
                        />
                      </div>

                      <div className="sm:col-span-3 space-y-1">
                        <label className="text-xs text-[#595E59] block">Category</label>
                        <select
                          value={item.categoryId}
                          onChange={(e) => handleUpdateItem(item.id, 'categoryId', e.target.value)}
                          className="w-full px-3 py-2 text-sm bg-[#FAF8F3] border border-[#DFD5C5] rounded-sm focus:outline-none focus:border-[#B8914D]"
                        >
                          {categories.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                              {cat.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="sm:col-span-12 space-y-1">
                        <label className="text-xs text-[#595E59] block">Description</label>
                        <input
                          type="text"
                          value={item.description}
                          onChange={(e) =>
                            handleUpdateItem(item.id, 'description', e.target.value)
                          }
                          className="w-full px-3 py-2 text-sm bg-[#FAF8F3] border border-[#DFD5C5] rounded-sm focus:outline-none focus:border-[#B8914D]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-[#DFD5C5] bg-[#F6F2EA] flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={resetMenu}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#595E59] hover:text-[#0E241C]"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset to Blank Template</span>
              </button>

              <button
                type="button"
                onClick={() => setIsEditorOpen(false)}
                className="px-6 py-2.5 text-xs font-semibold uppercase tracking-wider bg-[#0E241C] text-[#FAF8F3] hover:bg-[#153328] rounded-sm"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
