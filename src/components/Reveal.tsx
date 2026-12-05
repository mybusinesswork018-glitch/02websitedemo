import { memo, type CSSProperties, type ReactNode } from 'react';
import { useInView } from '../hooks/useInView';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  durationMs?: number;
  threshold?: number;
  rootMargin?: string;
}

export const Reveal = memo(function Reveal({
  children,
  className = '',
  delayMs = 0,
  durationMs = 780,
  threshold = 0.06,
  rootMargin = '0px 0px -32px 0px',
}: RevealProps) {
  const { ref, isInView } = useInView<HTMLDivElement>({
    threshold,
    rootMargin,
    once: true,
  });

  const style: CSSProperties | undefined =
    delayMs > 0 || durationMs !== 780
      ? ({
          '--reveal-delay': `${delayMs}ms`,
          '--reveal-duration': `${durationMs}ms`,
        } as CSSProperties)
      : undefined;

  return (
    <div
      ref={ref}
      style={style}
      className={`reveal-up ${isInView ? 'is-visible' : ''} ${className}`.trim()}
    >
      {children}
    </div>
  );
});
