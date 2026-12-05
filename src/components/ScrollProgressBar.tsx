import { memo, useEffect, useRef } from 'react';

export const ScrollProgressBar = memo(function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const el = barRef.current;
      if (!el) return;

      const doc = document.documentElement;
      const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight);
      const ratio =
        maxScroll <= 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / maxScroll));

      el.style.transform = `scale3d(${ratio.toFixed(4)}, 1, 1)`;
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    let resizeObserver: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(scheduleUpdate);
      resizeObserver.observe(document.documentElement);
    }

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      resizeObserver?.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 z-[60] h-[2.5px] sm:h-[3px] bg-[#081712]/35 pointer-events-none"
    >
      <div
        ref={barRef}
        style={{ transform: 'scale3d(0, 1, 1)' }}
        className="h-full w-full origin-left bg-gradient-to-r from-[#977234] via-[#D4B47B] to-[#E5CFA2] shadow-[0_0_8px_rgba(212,180,123,0.55)] will-change-transform transition-transform duration-150 ease-out motion-reduce:transition-none"
      />
    </div>
  );
});
