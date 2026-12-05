import { memo, useEffect, useRef, useState } from 'react';
import { Utensils } from 'lucide-react';

interface OptimizedImageMeta {
  width: number;
  height: number;
  widths: [number, number];
}

const OPTIMIZED_MANIFEST: Record<string, OptimizedImageMeta> = {
  '/assets/aistudio/image_111366ba.png': { width: 574, height: 1020, widths: [420, 574] },
  '/assets/aistudio/image_25bb0876.png': { width: 768, height: 1020, widths: [420, 768] },
  '/assets/aistudio/image_592811b1.png': { width: 768, height: 1020, widths: [420, 768] },
  '/assets/aistudio/image_689bbc0f.png': { width: 1360, height: 766, widths: [640, 1280] },
  '/assets/aistudio/image_6fb127ed.png': { width: 1360, height: 766, widths: [640, 1280] },
  '/assets/aistudio/image_8b1086cf.png': { width: 574, height: 1020, widths: [420, 574] },
  '/assets/aistudio/image_a261812b.png': { width: 574, height: 1020, widths: [420, 574] },
  '/assets/aistudio/image_aef2433e.png': { width: 574, height: 1020, widths: [420, 574] },
  '/assets/aistudio/image_b68ab6c2.png': { width: 574, height: 1020, widths: [420, 574] },
  '/assets/aistudio/image_c70c921c.png': { width: 574, height: 1020, widths: [420, 574] },
  '/assets/aistudio/image_f02d8643.png': { width: 768, height: 1020, widths: [420, 768] },
  '/assets/aistudio/image_f54c56d9.png': { width: 574, height: 1020, widths: [420, 574] },
  '/assets/aistudio/image_f7132eb5.png': { width: 720, height: 250, widths: [480, 720] },
};

function getOptimizedSources(src: string) {
  const meta = OPTIMIZED_MANIFEST[src];
  if (!meta) return null;
  const filename = src.split('/').pop()?.replace(/\.png$/i, '');
  if (!filename) return null;
  const [smallW, largeW] = meta.widths;
  return {
    width: meta.width,
    height: meta.height,
    avifSrcSet: `/assets/optimized/${filename}-${smallW}w.avif ${smallW}w, /assets/optimized/${filename}-${largeW}w.avif ${largeW}w`,
    webpSrcSet: `/assets/optimized/${filename}-${smallW}w.webp ${smallW}w, /assets/optimized/${filename}-${largeW}w.webp ${largeW}w`,
  };
}

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  sizes?: string;
  fallbackTitle?: string;
}

export const ResilientImage = memo(function ResilientImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(() => loading === 'eager');
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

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

  const effectiveFetchPriority = fetchPriority ?? (loading === 'lazy' ? 'low' : 'auto');
  const revealClass = loaded ? 'opacity-100' : 'opacity-0';
  const combinedClass = `${className} transition-opacity duration-300 ease-out motion-reduce:transition-none ${revealClass}`;
  const optimized = getOptimizedSources(src);

  if (optimized) {
    return (
      <picture className="block w-full h-full">
        <source type="image/avif" srcSet={optimized.avifSrcSet} sizes={sizes} />
        <source type="image/webp" srcSet={optimized.webpSrcSet} sizes={sizes} />
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          width={optimized.width}
          height={optimized.height}
          loading={loading}
          decoding={decoding}
          fetchPriority={effectiveFetchPriority}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setHasError(true)}
          className={combinedClass}
        />
      </picture>
    );
  }

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      fetchPriority={effectiveFetchPriority}
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      onError={() => setHasError(true)}
      className={combinedClass}
    />
  );
});
