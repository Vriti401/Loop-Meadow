import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackBgClass?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
  decoding?: 'async' | 'sync' | 'auto';
}

/**
 * Resilient image component that preserves Stitch hotlinked and generated assets
 * with `referrerPolicy="no-referrer"` and renders a styled editorial fallback
 * if an asset cannot be loaded.
 */
export function StudioImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackBgClass = 'bg-butter',
  fallbackLabel,
  loading = 'lazy',
  decoding = 'async',
}: StudioImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full flex flex-col items-center justify-center p-6 text-center ${fallbackBgClass}`}
      >
        <div className="w-12 h-12 border border-ink bg-light-surface-container-lowest flex items-center justify-center mb-3">
          <Sparkles className="w-5 h-5 text-light-primary" aria-hidden="true" />
        </div>
        <span className="font-headline text-sm font-bold text-ink max-w-[200px] leading-tight">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
