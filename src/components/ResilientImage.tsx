import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0E241C] via-[#153328] to-[#1F4738] text-[#F6F2EA] p-6 text-center ${className}`}
      >
        <div className="w-10 h-10 rounded-full border border-[#D4B47B]/40 flex items-center justify-center mb-3">
          <Utensils className="w-4 h-4 text-[#D4B47B]" aria-hidden="true" />
        </div>
        <span className="font-display text-lg tracking-wide text-[#FAF8F3]">
          {fallbackTitle || 'Taste of Gir'}
        </span>
        <span className="mt-1 text-xs text-[#DFD5C5]/80">The Grand Murlidhar Gandhinagar</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
