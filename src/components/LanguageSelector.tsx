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
      <div className="space-y-2 pt-2 border-t border-[#FAF8F3]/10">
        <span className="text-xs uppercase tracking-[0.16em] text-[#D4B47B] block px-2">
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
                className={`py-2.5 px-2 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#D4B47B] text-[#0E241C] border-[#D4B47B] font-semibold'
                    : 'bg-[#153328] text-[#FAF8F3] border-[#D4B47B]/30 hover:border-[#D4B47B]'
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
        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium tracking-wide text-[#FAF8F3] border border-[#D4B47B]/35 hover:border-[#D4B47B] bg-[#0E241C]/70 rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B47B]"
      >
        <Globe className="w-3.5 h-3.5 text-[#D4B47B]" aria-hidden="true" />
        <span>{currentOption.shortCode}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#E5CFA2] transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t.nav.languageLabel}
          className="absolute right-0 mt-2 w-44 bg-[#0E241C] border border-[#D4B47B]/40 rounded-sm shadow-2xl py-1 z-50"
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
                      ? 'bg-[#153328] text-[#E5CFA2] font-semibold'
                      : 'text-[#FAF8F3]/90 hover:bg-[#153328]/70 hover:text-[#FAF8F3]'
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span className="truncate">{opt.nativeLabel}</span>
                    <span className="text-[11px] text-[#D4B47B]/80 uppercase">
                      {opt.shortCode}
                    </span>
                  </span>
                  {active && <Check className="w-3.5 h-3.5 text-[#D4B47B] shrink-0" aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
});
