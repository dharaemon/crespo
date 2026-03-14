import { useState } from 'react';
import { getImageAsset } from '@/react-app/utils/imageAssets';

interface ImageWithFallbackProps {
  assetNumber: number;
  alt: string;
  className?: string;
}

export default function ImageWithFallback({ assetNumber, alt, className = '' }: ImageWithFallbackProps) {
  const [error, setError] = useState(false);
  const { primary, fallback } = getImageAsset(assetNumber);

  return (
    <img
      src={error ? fallback : primary}
      alt={alt}
      className={className}
      onError={() => setError(true)}
    />
  );
}
