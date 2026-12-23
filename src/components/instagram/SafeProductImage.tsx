import { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SafeProductImageProps {
  src: string;
  alt: string;
  className?: string;
  compact?: boolean;
}

/**
 * Renders supplied product photography with a calm fallback if an asset fails to load.
 */
export function SafeProductImage({
  src,
  alt,
  className,
  compact = false,
}: SafeProductImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        className={`ig-img-fallback ${compact ? 'ig-img-fallback--compact' : ''}`}
        role="img"
        aria-label={alt || 'Product image unavailable'}
      >
        <ImageOff size={compact ? 16 : 26} aria-hidden="true" />
        {!compact && <span>Image unavailable</span>}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
