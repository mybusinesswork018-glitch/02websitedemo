import { memo, useEffect, useRef, useState } from 'react';
import { Instagram, Menu, Phone, X } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';
import { useLanguage } from '../i18n/LanguageContext';
import { BrandLogo } from './BrandLogo';
import { LanguageSelector } from './LanguageSelector';

const OBSERVED_SECTION_IDS = ['top', 'about', 'showcase', 'menu', 'gallery', 'contact'] as const;

export const Navbar = memo(function Navbar() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('top');
  const scrolledRef = useRef(false);

  const navLinks = [
    { id: 'about', label: t.nav.about, href: '#about', index: '01' },
    { id: 'showcase', label: t.nav.showcase, href: '#showcase', index: '02' },
    { id: 'menu', label: t.nav.menu, href: '#menu', index: '03' },
    { id: 'gallery', label: t.nav.gallery, href: '#gallery', index: '04' },
    { id: 'contact', label: t.nav.contact, href: '#contact', index: '05' },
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
    if (typeof IntersectionObserver === 'undefined') return;

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleRatios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }

        let bestId = '';
        let bestRatio = 0;
        for (const id of OBSERVED_SECTION_IDS) {
          const ratio = visibleRatios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        if (bestId) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    const observeElements = () => {
      for (const id of OBSERVED_SECTION_IDS) {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      }
    };

    observeElements();
    // Re-attach once lazy sections mount
    const retryTimer = window.setTimeout(observeElements, 1100);

    return () => {
      window.clearTimeout(retryTimer);
      observer.disconnect();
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
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#081712]/94 backdrop-blur-md text-[#FAF8F3] shadow-[0_14px_40px_-10px_rgba(4,12,9,0.75)]'
          : 'bg-gradient-to-b from-[#081712]/90 via-[#081712]/55 to-transparent text-[#FAF8F3]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[76px] lg:h-20 flex items-center justify-between gap-2 sm:gap-4 lg:gap-5">
        {/* Zone 1: Framed Brand Crest + Two-Line Editorial Lockup */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 sm:gap-3.5 min-w-0 lg:shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B47B] rounded-sm pr-1"
        >
          <BrandLogo
            sizeClass="w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12"
            ringClass="border border-[#D4B47B]/85 ring-1 ring-[#E5CFA2]/30 ring-offset-2 ring-offset-[#081712] shadow-[0_4px_16px_rgba(8,23,18,0.45)] transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <span className="flex flex-col min-w-0">
            <span className="font-display text-[15px] min-[360px]:text-[17px] sm:text-[19px] xl:text-[22px] font-semibold tracking-[0.02em] leading-none text-[#FAF8F3] group-hover:text-[#E5CFA2] transition-colors truncate">
              {RESTAURANT_INFO.shortName}
            </span>
            <span className="hidden min-[380px]:flex items-center gap-1.5 mt-1 text-[9px] sm:text-[10px] uppercase tracking-[0.26em] text-[#D4B47B]/90 leading-none truncate">
              <span
                aria-hidden="true"
                className="hidden sm:inline-block w-3 h-px bg-[#D4B47B]/65 shrink-0"
              />
              <span className="truncate">{RESTAURANT_INFO.brandIdentity}</span>
            </span>
          </span>
        </a>

        {/* Zone 2: Editorial Single-Line Navigation with Active Indicator */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-3.5 xl:gap-6">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`group relative py-2 text-[13px] xl:text-[13.5px] font-medium tracking-[0.04em] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B47B] rounded-sm ${
                  isActive
                    ? 'text-[#E5CFA2]'
                    : 'text-[#FAF8F3]/85 hover:text-[#FAF8F3]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0.5 h-px bg-gradient-to-r from-[#D4B47B]/0 via-[#D4B47B] to-[#D4B47B]/0 transition-transform duration-300 origin-center ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
                <span
                  aria-hidden="true"
                  className={`absolute left-1/2 -bottom-0.5 -translate-x-1/2 w-1 h-1 rotate-45 bg-[#E5CFA2] transition-opacity duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Luxury Action Cluster (Social + Quick Call + Language + Reserve CTA + Mobile Menu) */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <a
            href={RESTAURANT_INFO.phoneHref}
            aria-label={`${t.nav.callLabel} ${RESTAURANT_INFO.phoneDisplay}`}
            title={RESTAURANT_INFO.phoneDisplay}
            className="hidden xl:inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#D4B47B]/30 hover:border-[#D4B47B]/85 bg-[#0E241C]/80 hover:bg-[#153328] text-[#E5CFA2] hover:text-[#FAF8F3] transition-colors duration-200 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B47B]"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <a
            href={RESTAURANT_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram ${RESTAURANT_INFO.instagramHandle}`}
            title={`Instagram ${RESTAURANT_INFO.instagramHandle}`}
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#D4B47B]/30 hover:border-[#D4B47B]/85 bg-[#0E241C]/80 hover:bg-[#153328] text-[#E5CFA2] hover:text-[#FAF8F3] transition-colors duration-200 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B47B]"
          >
            <Instagram className="w-4 h-4" aria-hidden="true" />
          </a>

          <LanguageSelector variant="header" />

          <span
            aria-hidden="true"
            className="hidden xl:block h-4 w-px bg-[#D4B47B]/25 mx-0.5 shrink-0"
          />

          <a
            href="#reserve"
            className="hidden sm:inline-flex items-center justify-center px-4 xl:px-5 py-2.5 text-[11px] xl:text-xs font-semibold tracking-[0.12em] uppercase bg-gradient-to-r from-[#C8A464] via-[#D4B47B] to-[#E5CFA2] text-[#081712] hover:from-[#D4B47B] hover:to-[#F0DEC0] border border-[#F2DFBA]/45 shadow-[0_4px_18px_rgba(212,180,123,0.22)] hover:shadow-[0_6px_22px_rgba(212,180,123,0.34)] transition-all duration-200 rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF8F3]"
          >
            {t.nav.reserveTable}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? t.nav.closeMenuAria : t.nav.openMenuAria}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-sm text-[#FAF8F3] hover:text-[#E5CFA2] bg-[#0E241C]/85 hover:bg-[#153328] border border-[#D4B47B]/35 hover:border-[#D4B47B]/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B47B]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Architectural Champagne Hairline Bottom Rule */}
      <div
        aria-hidden="true"
        className={`h-px w-full transition-opacity duration-300 ${
          scrolled || mobileOpen
            ? 'bg-gradient-to-r from-transparent via-[#D4B47B]/45 to-transparent opacity-100'
            : 'bg-gradient-to-r from-transparent via-[#D4B47B]/28 to-transparent opacity-80'
        }`}
      />

      {/* Bespoke Mobile & Tablet Concierge Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden bg-[#081712]/98 backdrop-blur-2xl border-t border-[#D4B47B]/20 px-4 sm:px-6 py-5 sm:py-6 space-y-5 max-h-[calc(100dvh-4rem)] sm:max-h-[calc(100dvh-4.75rem)] overflow-y-auto shadow-2xl"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#D4B47B]/15 text-[11px] tracking-[0.16em] uppercase text-[#D4B47B]/90">
            <span>{RESTAURANT_INFO.brandIdentity}</span>
            <span className="text-[#ECE4D6]/75 tabular-nums">{t.hero.hoursValue}</span>
          </div>

          <nav aria-label="Mobile Navigation" className="flex flex-col">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  aria-current={isActive ? 'location' : undefined}
                  className={`py-3.5 px-1.5 flex items-center justify-between gap-3 border-b border-[#D4B47B]/12 transition-colors ${
                    isActive
                      ? 'text-[#E5CFA2]'
                      : 'text-[#FAF8F3]/90 hover:text-[#E5CFA2]'
                  }`}
                >
                  <span className="flex items-center gap-3.5 min-w-0">
                    <span className="font-display text-xs tracking-[0.18em] text-[#D4B47B]/75 shrink-0">
                      {link.index}
                    </span>
                    <span className="text-base font-medium truncate">{link.label}</span>
                  </span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rotate-45 bg-[#D4B47B] shrink-0"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <LanguageSelector variant="mobile" />

          <div className="pt-2 flex flex-col gap-3">
            <a
              href="#reserve"
              onClick={handleNavClick}
              className="w-full py-3.5 px-5 text-center text-xs font-semibold tracking-[0.14em] uppercase bg-gradient-to-r from-[#C8A464] via-[#D4B47B] to-[#E5CFA2] text-[#081712] hover:from-[#D4B47B] hover:to-[#F0DEC0] border border-[#F2DFBA]/45 rounded-sm transition-all shadow-md"
            >
              {t.nav.reserveYourTable}
            </a>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="w-full py-3 px-4 inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-[#FAF8F3] border border-[#D4B47B]/35 hover:border-[#D4B47B] bg-[#0E241C]/60 rounded-sm transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#D4B47B] shrink-0" aria-hidden="true" />
                <span>{t.nav.callLabel} {RESTAURANT_INFO.phoneDisplay}</span>
              </a>
              <a
                href={RESTAURANT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-[#E5CFA2] border border-[#D4B47B]/30 hover:border-[#D4B47B] bg-[#0E241C]/60 rounded-sm transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t.contact.instagram} · {RESTAURANT_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
});
