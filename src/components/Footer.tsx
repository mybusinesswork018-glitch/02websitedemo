import { ExternalLink, Instagram, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';

export function Footer() {
  return (
    <footer className="bg-[#081712] text-[#FAF8F3] border-t border-[#D4B47B]/25">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5 space-y-3">
          <p className="text-xs uppercase tracking-[0.2em] text-[#D4B47B]">
            {RESTAURANT_INFO.brandIdentity}
          </p>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#FAF8F3]">
            {RESTAURANT_INFO.name}
          </h3>
          <p className="text-sm text-[#DFD5C5]/80 leading-relaxed max-w-md">
            {RESTAURANT_INFO.address}
          </p>
        </div>

        <div className="md:col-span-3 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4B47B]">
            Navigation
          </p>
          <ul className="space-y-2 text-sm text-[#DFD5C5]/85">
            <li>
              <a href="#about" className="hover:text-[#E5CFA2] transition-colors">
                About
              </a>
            </li>
            <li>
              <a href="#menu" className="hover:text-[#E5CFA2] transition-colors">
                Menu Experience
              </a>
            </li>
            <li>
              <a href="#showcase" className="hover:text-[#E5CFA2] transition-colors">
                Culinary Showcase
              </a>
            </li>
            <li>
              <a href="#gallery" className="hover:text-[#E5CFA2] transition-colors">
                Gallery
              </a>
            </li>
            <li>
              <a href="#reserve" className="hover:text-[#E5CFA2] transition-colors">
                Table Reservation
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4B47B]">
            Hours &amp; Connect
          </p>
          <p className="text-sm text-[#FAF8F3] tabular-nums">{RESTAURANT_INFO.hours}</p>
          <p className="text-sm text-[#DFD5C5]/85 tabular-nums">{RESTAURANT_INFO.priceRange}</p>
          <div className="pt-2 flex flex-wrap items-center gap-4 text-sm">
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 text-[#E5CFA2] hover:text-[#FAF8F3] transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{RESTAURANT_INFO.phoneDisplay}</span>
            </a>

            <a
              href={RESTAURANT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#E5CFA2] hover:text-[#FAF8F3] transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{RESTAURANT_INFO.instagramHandle}</span>
            </a>

            <a
              href={RESTAURANT_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#E5CFA2] hover:text-[#FAF8F3] transition-colors"
            >
              <span>Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-[#D4B47B]/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#DFD5C5]/70">
          <p>© {new Date().getFullYear()} {RESTAURANT_INFO.name}. All rights reserved.</p>
          <p>Taste of Gir · Kudasan, Gandhinagar</p>
        </div>
      </div>
    </footer>
  );
}
