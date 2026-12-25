import { useState } from 'react';
import { BRAND_CONFIG } from '../../constants/brand.constants';

interface SafeImageProps {
  readonly src: string;
  readonly fallbackSrc?: string;
  readonly alt: string;
  readonly className?: string;
  readonly width?: number;
  readonly height?: number;
  readonly loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  fallbackSrc = BRAND_CONFIG.assets.iconPng,
  alt,
  className,
  width,
  height,
  loading = 'eager',
}: SafeImageProps) {
  const [currentSrc, setCurrentSrc] = useState<string>(src);
  const [didFallback, setDidFallback] = useState<boolean>(false);

  const handleError = (): void => {
    if (!didFallback && fallbackSrc && currentSrc !== fallbackSrc) {
      setDidFallback(true);
      setCurrentSrc(fallbackSrc);
    }
  };

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      width={width}
      height={height}
      loading={loading}
      decoding="async"
      onError={handleError}
    />
  );
}
