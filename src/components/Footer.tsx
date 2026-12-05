import { memo } from 'react';
import { ExternalLink, Instagram, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';
import { useLanguage } from '../i18n/LanguageContext';
import { BrandLogo } from './BrandLogo';
import { Reveal } from './Reveal';

export const Footer = memo(function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="perf-section bg-[#081712] text-[#FAF8F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10">
        <Reveal delayMs={0} durationMs={760} className="md:col-span-5 min-w-0 space-y-4">
          <div className="flex items-center gap-4">
            <BrandLogo
              sizeClass="w-20 h-20 sm:w-24 sm:h-24"
              ringClass="border-2 border-[#D4B47B]/80 ring-4 ring-[#D4B47B]/15 shadow-lg"
            />
            <div className="min-w-0 space-y-1">
              <p className="text-xs uppercase tracking-[0.2em] text-[#D4B47B]">
                {RESTAURANT_INFO.brandIdentity}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#FAF8F3] leading-tight">
                {RESTAURANT_INFO.name}
              </h3>
            </div>
          </div>
          <p className="text-sm text-[#DFD5C5]/80 leading-relaxed max-w-md break-words">
            {RESTAURANT_INFO.address}
          </p>
        </Reveal>

        <Reveal delayMs={90} durationMs={760} className="md:col-span-3 min-w-0 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4B47B]">
            {t.footer.navigationHeading}
          </p>
          <ul className="space-y-2 text-sm text-[#DFD5C5]/85">
            <li>
              <a href="#about" className="hover:text-[#E5CFA2] transition-colors">
                {t.nav.about}
              </a>
            </li>
            <li>
              <a href="#menu" className="hover:text-[#E5CFA2] transition-colors">
                {t.nav.menu}
              </a>
            </li>
            <li>
              <a href="#showcase" className="hover:text-[#E5CFA2] transition-colors">
                {t.nav.showcase}
              </a>
            </li>
            <li>
              <a href="#gallery" className="hover:text-[#E5CFA2] transition-colors">
                {t.nav.gallery}
              </a>
            </li>
            <li>
              <a href="#reserve" className="hover:text-[#E5CFA2] transition-colors">
                {t.nav.reserveYourTable}
              </a>
            </li>
          </ul>
        </Reveal>

        <Reveal delayMs={180} durationMs={760} className="md:col-span-4 min-w-0 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4B47B]">
            {t.footer.hoursConnectHeading}
          </p>
          <p className="text-sm text-[#FAF8F3] tabular-nums">{t.hero.hoursValue}</p>
          <p className="text-sm text-[#DFD5C5]/85 tabular-nums">{t.hero.priceRangeValue}</p>
          <div className="pt-2 flex flex-wrap items-center gap-4 text-sm">
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 text-[#E5CFA2] hover:text-[#FAF8F3] transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{RESTAURANT_INFO.phoneDisplay}</span>
            </a>

            <a
              href={RESTAURANT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#E5CFA2] hover:text-[#FAF8F3] transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{RESTAURANT_INFO.instagramHandle}</span>
            </a>

            <a
              href={RESTAURANT_INFO.googleBusinessProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#E5CFA2] hover:text-[#FAF8F3] transition-colors"
            >
              <span>{t.footer.googleProfileLink}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={RESTAURANT_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#E5CFA2] hover:text-[#FAF8F3] transition-colors"
            >
              <span>{t.footer.googleMapsLink}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>

      <div className="border-t border-[#D4B47B]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-16 sm:py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#DFD5C5]/70 text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} {RESTAURANT_INFO.name}. {t.footer.rightsReserved}
          </p>
          <p>{t.footer.locationLine}</p>
        </div>
      </div>
    </footer>
  );
});
