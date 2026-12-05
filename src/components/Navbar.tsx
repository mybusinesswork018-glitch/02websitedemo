import { memo, useEffect, useRef, useState } from 'react';
import { Instagram, Menu, X } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';
import { useLanguage } from '../i18n/LanguageContext';
import { BrandLogo } from './BrandLogo';
import { LanguageSelector } from './LanguageSelector';

export const Navbar = memo(function Navbar() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrolledRef = useRef(false);

  const navLinks = [
    { label: t.nav.about, href: '#about' },
    { label: t.nav.menu, href: '#menu' },
    { label: t.nav.showcase, href: '#showcase' },
    { label: t.nav.gallery, href: '#gallery' },
    { label: t.nav.contact, href: '#contact' },
  ];

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const next = window.scrollY > 36;
      if (scrolledRef.current !== next) {
        scrolledRef.current = next;
        setScrolled(next);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#0E241C]/96 border-b border-[#D4B47B]/20 text-[#FAF8F3] shadow-sm'
          : 'bg-gradient-to-b from-[#081712]/80 to-transparent text-[#FAF8F3]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-2 sm:gap-4 lg:gap-5">
        {/* Zone 1: Round Brand Crest Logo + Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 sm:gap-3 font-display text-[15px] min-[360px]:text-[17px] sm:text-xl xl:text-2xl font-semibold tracking-wide text-[#FAF8F3] hover:text-[#E5CFA2] transition-colors min-w-0 lg:shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B47B] rounded-sm pr-1"
        >
          <BrandLogo sizeClass="w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12" />
          <span className="truncate">{RESTAURANT_INFO.shortName}</span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-3.5 xl:gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-[13px] xl:text-sm font-medium tracking-wide text-[#FAF8F3]/90 hover:text-[#E5CFA2] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B47B] rounded-sm"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px bg-[#D4B47B] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Instagram + Language Selector + Primary CTA + Mobile/Tablet Toggle */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <a
            href={RESTAURANT_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram ${RESTAURANT_INFO.instagramHandle}`}
            title={`Instagram ${RESTAURANT_INFO.instagramHandle}`}
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#D4B47B]/35 hover:border-[#D4B47B] bg-[#0E241C]/70 text-[#E5CFA2] hover:text-[#FAF8F3] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B47B]"
          >
            <Instagram className="w-4 h-4" aria-hidden="true" />
          </a>

          <LanguageSelector variant="header" />

          <a
            href="#reserve"
            className="hidden sm:inline-flex items-center justify-center px-3.5 lg:px-5 py-2 text-xs font-semibold tracking-wider uppercase bg-[#D4B47B] text-[#0E241C] hover:bg-[#E5CFA2] transition-colors duration-200 rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF8F3]"
          >
            {t.nav.reserveTable}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? t.nav.closeMenuAria : t.nav.openMenuAria}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-sm text-[#FAF8F3] hover:text-[#E5CFA2] border border-[#D4B47B]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B47B]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden bg-[#0E241C] border-t border-[#D4B47B]/20 px-4 sm:px-6 py-5 sm:py-6 space-y-4 max-h-[calc(100dvh-4rem)] sm:max-h-[calc(100dvh-4.5rem)] overflow-y-auto"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="py-3 px-2 text-base font-medium text-[#FAF8F3] hover:text-[#E5CFA2] border-b border-[#FAF8F3]/10 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <LanguageSelector variant="mobile" />

          <div className="pt-2 flex flex-col gap-3">
            <a
              href="#reserve"
              onClick={handleNavClick}
              className="w-full py-3 px-5 text-center text-sm font-semibold tracking-wider uppercase bg-[#D4B47B] text-[#0E241C] hover:bg-[#E5CFA2] rounded-sm transition-colors"
            >
              {t.nav.reserveYourTable}
            </a>
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="w-full py-3 px-5 text-center text-sm font-medium text-[#FAF8F3] border border-[#D4B47B]/40 hover:border-[#D4B47B] rounded-sm transition-colors tabular-nums"
            >
              {t.nav.callLabel} {RESTAURANT_INFO.phoneDisplay}
            </a>
            <a
              href={RESTAURANT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-5 inline-flex items-center justify-center gap-2 text-sm font-medium text-[#E5CFA2] border border-[#D4B47B]/30 hover:border-[#D4B47B] rounded-sm transition-colors"
            >
              <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.contact.instagram} · {RESTAURANT_INFO.instagramHandle}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
});
