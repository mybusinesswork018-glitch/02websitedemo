import { memo } from 'react';
import { Clock, ExternalLink, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';
import { Reveal } from './Reveal';
import { useInView } from '../hooks/useInView';
import { useLanguage } from '../i18n/LanguageContext';

export const ContactSection = memo(function ContactSection() {
  const { t } = useLanguage();
  const { ref: mapContainerRef, isInView: shouldMountMap } = useInView<HTMLDivElement>({
    rootMargin: '400px 0px',
    threshold: 0,
    once: true,
  });

  const whatsappGeneral = `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
    t.contact.whatsappTouchMessage
  )}`;

  return (
    <section
      id="contact"
      className="perf-section py-16 sm:py-24 lg:py-28 bg-[#F6F2EA] text-[#181A18]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        <Reveal durationMs={760}>
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#977234]">
              {t.contact.eyebrow}
            </p>
            <h2
              className="font-display font-semibold text-[#0E241C] leading-[1.12]"
              style={{
                fontSize: 'clamp(1.9rem, 3.6vw, 3.2rem)',
                textWrap: 'balance',
              }}
            >
              {RESTAURANT_INFO.name}
            </h2>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Verified Location & Contact Card */}
          <Reveal durationMs={780} className="lg:col-span-5 min-w-0 flex">
            <div className="luxury-card-light w-full bg-[#FAF8F3] border border-[#C8B89E] p-5 sm:p-9 rounded-sm flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#977234] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1 min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#977234]">
                    {t.contact.addressLabel}
                  </p>
                  <p className="text-sm sm:text-base text-[#181A18] leading-relaxed break-words">
                    {RESTAURANT_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#977234] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1 min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#977234]">
                    {t.contact.contactLabel}
                  </p>
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="text-base font-medium text-[#0E241C] hover:text-[#977234] transition-colors tabular-nums break-all"
                  >
                    {RESTAURANT_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#977234] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1 min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#977234]">
                    {t.contact.hoursLabel}
                  </p>
                  <p className="text-sm sm:text-base text-[#181A18] tabular-nums">
                    {t.contact.hoursValue}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#DFD5C5] grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={RESTAURANT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold tracking-wider uppercase bg-[#0E241C] text-[#FAF8F3] hover:bg-[#153328] transition-colors rounded-sm whitespace-normal sm:whitespace-nowrap text-center"
              >
                <MapPin className="w-3.5 h-3.5 text-[#D4B47B] shrink-0" aria-hidden="true" />
                <span>{t.contact.getDirections}</span>
              </a>

              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold tracking-wider uppercase border border-[#0E241C]/30 text-[#0E241C] hover:bg-[#ECE4D6] transition-colors rounded-sm whitespace-normal sm:whitespace-nowrap text-center"
              >
                <Phone className="w-3.5 h-3.5 text-[#977234] shrink-0" aria-hidden="true" />
                <span>{t.contact.clickToCall}</span>
              </a>

              <a
                href={whatsappGeneral}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold tracking-wider uppercase border border-[#0E241C]/30 text-[#0E241C] hover:bg-[#ECE4D6] transition-colors rounded-sm whitespace-normal sm:whitespace-nowrap text-center"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#977234] shrink-0" aria-hidden="true" />
                <span>{t.contact.whatsapp}</span>
              </a>

              <a
                href={RESTAURANT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold tracking-wider uppercase border border-[#0E241C]/30 text-[#0E241C] hover:bg-[#ECE4D6] transition-colors rounded-sm whitespace-normal sm:whitespace-nowrap text-center"
              >
                <Instagram className="w-3.5 h-3.5 text-[#977234] shrink-0" aria-hidden="true" />
                <span>{t.contact.instagram}</span>
              </a>
            </div>
            </div>
          </Reveal>

          {/* Interactive Google Map Container */}
          <Reveal delayMs={120} durationMs={820} className="lg:col-span-7 min-w-0 flex">
            <div
              ref={mapContainerRef}
              className="w-full flex flex-col bg-[#0E241C] border border-[#C8B89E] rounded-sm overflow-hidden min-h-[320px] sm:min-h-[380px]"
            >
            <div className="px-4 sm:px-5 py-3.5 bg-[#0E241C] text-[#FAF8F3] flex items-center justify-between gap-4 border-b border-[#D4B47B]/20">
              <div className="flex items-center gap-2 text-xs text-[#E5CFA2] min-w-0">
                <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{RESTAURANT_INFO.shortAddress}</span>
              </div>
              <a
                href={RESTAURANT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#FAF8F3] hover:text-[#E5CFA2] whitespace-nowrap shrink-0"
              >
                <span>{t.contact.openMaps}</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>

            <div className="relative flex-1 min-h-[300px] sm:min-h-[340px] bg-[#ECE4D6]">
              {shouldMountMap ? (
                <iframe
                  title={`Map showing ${RESTAURANT_INFO.name}`}
                  src={RESTAURANT_INFO.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[300px] sm:min-h-[340px] border-0"
                  allowFullScreen
                />
              ) : (
                <div className="w-full h-full min-h-[300px] sm:min-h-[340px] flex flex-col items-center justify-center text-center p-6 text-[#0E241C]">
                  <MapPin className="w-6 h-6 text-[#977234] mb-2" aria-hidden="true" />
                  <p className="font-display text-xl font-medium">
                    {RESTAURANT_INFO.shortAddress}
                  </p>
                  <p className="text-xs text-[#595E59] mt-1">{t.contact.loadingMap}</p>
                </div>
              )}
            </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
});
