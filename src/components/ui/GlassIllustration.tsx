import { useEffect, useState, type ReactNode } from 'react';

interface GlassIllustrationProps {
  src: string;
  alt?: string;
  size?: number;
  className?: string;
  fallback?: ReactNode;
}

/**
 * Renders a supplied transparent 3D glass PNG with aspect-preserving sizing
 * and a clean fallback to the existing vector glyph if loading fails.
 */
export function GlassIllustration({
  src,
  alt = '',
  size = 28,
  className,
  fallback = null,
}: GlassIllustrationProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return <>{fallback}</>;
  }

  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      draggable={false}
      aria-hidden={alt === '' ? true : undefined}
      className={className}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        objectFit: 'contain',
        display: 'block',
        flexShrink: 0,
      }}
      onError={() => setFailed(true)}
    />
  );
}
