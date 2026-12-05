import { memo, useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Language, SUPPORTED_LANGUAGES } from '../i18n/types';

interface LanguageSelectorProps {
  variant?: 'header' | 'mobile';
}

export const LanguageSelector = memo(function LanguageSelector({
  variant = 'header',
}: LanguageSelectorProps) {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentOption =
    SUPPORTED_LANGUAGES.find((opt) => opt.code === language) || SUPPORTED_LANGUAGES[0];

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleSelect = (code: Language) => {
    setLanguage(code);
    setOpen(false);
  };

  if (variant === 'mobile') {
    return (
      <div className="space-y-2.5 pt-3 border-t border-[#D4B47B]/15">
        <span className="text-[11px] uppercase tracking-[0.2em] text-[#D4B47B]/90 block px-1">
          {t.nav.languageLabel}
        </span>
        <div
          role="radiogroup"
          aria-label={t.nav.languageLabel}
          className="grid grid-cols-3 gap-2"
        >
          {SUPPORTED_LANGUAGES.map((opt) => {
            const active = opt.code === language;
            return (
              <button
                key={opt.code}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => handleSelect(opt.code)}
                className={`py-2.5 px-2 text-xs font-medium rounded-sm border transition-all whitespace-nowrap ${
                  active
                    ? 'bg-gradient-to-r from-[#C8A464] via-[#D4B47B] to-[#E5CFA2] text-[#081712] border-[#E5CFA2]/60 font-semibold shadow-sm'
                    : 'bg-[#0E241C]/80 text-[#FAF8F3]/90 border-[#D4B47B]/25 hover:border-[#D4B47B]/70 hover:text-[#E5CFA2]'
                }`}
              >
                {opt.nativeLabel}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t.nav.languageLabel}: ${currentOption.nativeLabel}`}
        className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 text-[11px] sm:text-xs font-medium tracking-[0.08em] text-[#FAF8F3] border rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B47B] ${
          open
            ? 'border-[#D4B47B] bg-[#153328] text-[#E5CFA2]'
            : 'border-[#D4B47B]/30 hover:border-[#D4B47B]/80 bg-[#0E241C]/80 hover:bg-[#153328]'
        }`}
      >
        <Globe className="w-3.5 h-3.5 text-[#D4B47B] shrink-0" aria-hidden="true" />
        <span>{currentOption.shortCode}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#E5CFA2]/90 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div className="absolute right-0 mt-2.5 w-48 bg-[#081712]/96 backdrop-blur-xl border border-[#D4B47B]/35 rounded-sm shadow-[0_20px_48px_rgba(4,12,9,0.75)] overflow-hidden z-50">
          <div
            aria-hidden="true"
            className="h-px w-full bg-gradient-to-r from-transparent via-[#E5CFA2]/70 to-transparent"
          />
          <ul
            role="listbox"
            aria-label={t.nav.languageLabel}
            className="py-1.5"
          >
            {SUPPORTED_LANGUAGES.map((opt) => {
              const active = opt.code === language;
              return (
                <li key={opt.code} role="option" aria-selected={active}>
                  <button
                    type="button"
                    onClick={() => handleSelect(opt.code)}
                    className={`w-full px-3.5 py-2.5 text-left text-sm flex items-center justify-between gap-3 transition-colors ${
                      active
                        ? 'bg-[#153328]/90 text-[#E5CFA2] font-semibold'
                        : 'text-[#FAF8F3]/85 hover:bg-[#153328]/55 hover:text-[#FAF8F3]'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span className="truncate">{opt.nativeLabel}</span>
                      <span className="text-[10px] tracking-[0.14em] text-[#D4B47B]/80 uppercase">
                        {opt.shortCode}
                      </span>
                    </span>
                    {active && <Check className="w-3.5 h-3.5 text-[#D4B47B] shrink-0" aria-hidden="true" />}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
});
