import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Showcase', href: '#showcase' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#0E241C]/95 backdrop-blur-md border-b border-[#D4B47B]/20 text-[#FAF8F3]'
          : 'bg-gradient-to-b from-[#081712]/80 to-transparent text-[#FAF8F3]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-xl sm:text-2xl font-semibold tracking-wide text-[#FAF8F3] hover:text-[#E5CFA2] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B47B] rounded-sm px-1"
        >
          {RESTAURANT_INFO.shortName}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-medium tracking-wide text-[#FAF8F3]/90 hover:text-[#E5CFA2] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B47B] rounded-sm"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px bg-[#D4B47B] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#reserve"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-xs font-semibold tracking-wider uppercase bg-[#D4B47B] text-[#0E241C] hover:bg-[#E5CFA2] transition-colors duration-200 rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF8F3]"
          >
            Reserve Table
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm text-[#FAF8F3] hover:text-[#E5CFA2] border border-[#D4B47B]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B47B]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="md:hidden bg-[#0E241C] border-t border-[#D4B47B]/20 px-6 py-6 space-y-2"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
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
          <div className="pt-4 flex flex-col gap-3">
            <a
              href="#reserve"
              onClick={handleNavClick}
              className="w-full py-3 px-5 text-center text-sm font-semibold tracking-wider uppercase bg-[#D4B47B] text-[#0E241C] hover:bg-[#E5CFA2] rounded-sm transition-colors"
            >
              Reserve Your Table
            </a>
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="w-full py-3 px-5 text-center text-sm font-medium text-[#FAF8F3] border border-[#D4B47B]/40 hover:border-[#D4B47B] rounded-sm transition-colors tabular-nums"
            >
              Call {RESTAURANT_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
