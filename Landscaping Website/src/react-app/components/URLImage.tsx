import { useState } from 'react';

interface URLImageProps {
  src: string;
  alt: string;
  className?: string;
}

export default function URLImage({ src, alt, className = '' }: URLImageProps) {
  const [error, setError] = useState(false);
  
  // Generic fallback image
  const fallback = 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=2000&q=80';

  return (
    <img
      src={error ? fallback : src}
      alt={alt}
      className={className}
      onError={() => setError(true)}
    />
  );
}
