import { memo, useEffect, useState } from 'react';
import { RESTAURANT_INFO } from '../data/restaurant';
import { useLanguage } from '../i18n/LanguageContext';

const WHATSAPP_CLICK_TO_CHAT_BASE = 'https://wa.me/918511663111';

export const FloatingWhatsAppButton = memo(function FloatingWhatsAppButton() {
  const { t } = useLanguage();
  const [isTabHidden, setIsTabHidden] = useState(false);

  useEffect(() => {
    const onVisibilityChange = () => setIsTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  const href = `${WHATSAPP_CLICK_TO_CHAT_BASE}?text=${encodeURIComponent(
    t.contact.whatsappTouchMessage
  )}`;

  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-[max(1rem,env(safe-area-inset-left))] sm:bottom-[max(1.5rem,env(safe-area-inset-bottom))] sm:left-[max(1.5rem,env(safe-area-inset-left))] z-40">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${t.contact.whatsapp} (${RESTAURANT_INFO.phoneDisplay})`}
        className="group relative inline-flex items-center focus-visible:outline-none"
      >
        {/* Subtle GPU-composited pulse halo */}
        <span
          aria-hidden="true"
          className={`absolute inset-0 rounded-full bg-[#25D366]/40 pointer-events-none animate-whatsapp-pulse ${
            isTabHidden ? 'is-paused' : ''
          }`}
        />

        {/* Circular WhatsApp Icon Button */}
        <span className="relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white border-2 border-[#D4B47B]/85 shadow-[0_10px_28px_rgba(8,23,18,0.42)] transition-transform duration-200 ease-out group-hover:scale-105 group-active:scale-95 group-focus-visible:ring-2 group-focus-visible:ring-[#FAF8F3]">
          <svg
            viewBox="0 0 32 32"
            fill="currentColor"
            className="w-6 h-6 sm:w-7 sm:h-7"
            aria-hidden="true"
          >
            <path d="M16.004 3.2c-7.058 0-12.8 5.742-12.8 12.8 0 2.256.592 4.456 1.716 6.394L3.1 28.8l6.588-1.728a12.74 12.74 0 0 0 6.316 1.668h.006c7.056 0 12.794-5.742 12.794-12.8 0-3.418-1.33-6.632-3.748-9.052A12.717 12.717 0 0 0 16.004 3.2zm0 23.382h-.005a10.6 10.6 0 0 1-5.402-1.48l-.388-.23-3.91 1.026 1.044-3.812-.252-.402a10.56 10.56 0 0 1-1.622-5.64c0-5.844 4.756-10.6 10.604-10.6 2.832 0 5.492 1.104 7.492 3.106a10.533 10.533 0 0 1 3.102 7.498c0 5.846-4.756 10.534-10.663 10.534zm5.816-7.934c-.318-.16-1.888-.932-2.18-1.038-.292-.106-.504-.16-.716.16-.212.318-.822 1.038-1.008 1.25-.186.212-.372.24-.69.08-.318-.16-1.346-.496-2.564-1.582-.948-.846-1.588-1.89-1.774-2.208-.186-.318-.02-.49.14-.648.144-.144.318-.372.478-.558.16-.186.212-.318.318-.53.106-.212.054-.398-.026-.558-.08-.16-.716-1.726-.982-2.364-.258-.622-.52-.538-.716-.548-.186-.008-.398-.01-.61-.01-.212 0-.558.08-.85.398-.292.318-1.114 1.088-1.114 2.654s1.14 3.078 1.3 3.29c.16.212 2.244 3.428 5.436 4.806.76.328 1.352.524 1.814.67.762.242 1.456.208 2.004.126.612-.092 1.888-.772 2.154-1.516.266-.744.266-1.382.186-1.516-.08-.132-.292-.212-.61-.372z" />
          </svg>
        </span>

        {/* Desktop Hover & Focus Tooltip */}
        <span
          aria-hidden="true"
          className="hidden md:inline-flex items-center gap-2 ml-3 px-3.5 py-2 rounded-sm bg-[#0E241C]/96 border border-[#D4B47B]/45 text-xs font-medium text-[#FAF8F3] shadow-xl whitespace-nowrap pointer-events-none opacity-0 -translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-200 tabular-nums"
        >
          <span className="text-[#E5CFA2] font-semibold">{t.contact.whatsapp}</span>
          <span className="text-[#D4B47B]/60">·</span>
          <span>{RESTAURANT_INFO.phoneDisplay}</span>
        </span>
      </a>
    </div>
  );
});
