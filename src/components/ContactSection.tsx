import { Clock, ExternalLink, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';

export function ContactSection() {
  const whatsappGeneral = `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${RESTAURANT_INFO.name}, I would like to get in touch.`
  )}`;

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-[#F6F2EA] text-[#181A18] border-t border-[#DFD5C5]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="space-y-3 max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#977234]">
            Visit &amp; Connect
          </p>
          <h2
            className="font-display font-semibold text-[#0E241C] leading-[1.08]"
            style={{
              fontSize: 'clamp(2.1rem, 3.8vw, 3.25rem)',
              textWrap: 'balance',
            }}
          >
            {RESTAURANT_INFO.name}
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Verified Location & Contact Card */}
          <div className="lg:col-span-5 bg-[#FAF8F3] border border-[#C8B89E] p-7 sm:p-9 rounded-sm flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#977234] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#977234]">
                    Address
                  </p>
                  <p className="text-sm sm:text-base text-[#181A18] leading-relaxed">
                    {RESTAURANT_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#977234] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#977234]">
                    Contact
                  </p>
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="text-base font-medium text-[#0E241C] hover:text-[#977234] transition-colors tabular-nums"
                  >
                    {RESTAURANT_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#977234] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#977234]">
                    Opening Hours
                  </p>
                  <p className="text-sm sm:text-base text-[#181A18] tabular-nums">
                    Daily: 11:00 AM – 11:30 PM
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#DFD5C5] grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={RESTAURANT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold tracking-wider uppercase bg-[#0E241C] text-[#FAF8F3] hover:bg-[#153328] transition-colors rounded-sm whitespace-nowrap"
              >
                <MapPin className="w-3.5 h-3.5 text-[#D4B47B]" aria-hidden="true" />
                <span>Get Directions</span>
              </a>

              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold tracking-wider uppercase border border-[#0E241C]/30 text-[#0E241C] hover:bg-[#ECE4D6] transition-colors rounded-sm whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-[#977234]" aria-hidden="true" />
                <span>Click to Call</span>
              </a>

              <a
                href={whatsappGeneral}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold tracking-wider uppercase border border-[#0E241C]/30 text-[#0E241C] hover:bg-[#ECE4D6] transition-colors rounded-sm whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#977234]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>

              <a
                href={RESTAURANT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold tracking-wider uppercase border border-[#0E241C]/30 text-[#0E241C] hover:bg-[#ECE4D6] transition-colors rounded-sm whitespace-nowrap"
              >
                <Instagram className="w-3.5 h-3.5 text-[#977234]" aria-hidden="true" />
                <span>Instagram</span>
              </a>
            </div>
          </div>

          {/* Interactive Google Map Container */}
          <div className="lg:col-span-7 flex flex-col bg-[#0E241C] border border-[#C8B89E] rounded-sm overflow-hidden min-h-[380px]">
            <div className="px-5 py-3.5 bg-[#0E241C] text-[#FAF8F3] flex items-center justify-between gap-4 border-b border-[#D4B47B]/20">
              <div className="flex items-center gap-2 text-xs text-[#E5CFA2]">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="truncate">{RESTAURANT_INFO.shortAddress}</span>
              </div>
              <a
                href={RESTAURANT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#FAF8F3] hover:text-[#E5CFA2] whitespace-nowrap shrink-0"
              >
                <span>Open Google Maps</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>

            <div className="relative flex-1 min-h-[340px] bg-[#ECE4D6]">
              <iframe
                title="Map showing The Grand Murlidhar Gandhinagar at Siddhraj Z Square, Kudasan"
                src={RESTAURANT_INFO.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[340px] border-0"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
