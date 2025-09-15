import Image from 'next/image';
import { useState } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
}

export default function OptimizedImage({
  src,
  alt,
  width,
  height,
  className = '',
  priority = false
}: OptimizedImageProps) {
  const [error, setError] = useState(false);
  const fallbackImage = 'https://via.placeholder.com/400x400?text=Image+Not+Found';

  return (
    <Image
      src={error ? fallbackImage : src}
      alt={alt}
      width={width}
      height={height}
      className={`${className} transition-opacity duration-300`}
      onError={() => setError(true)}
      priority={priority}
      loading={priority ? "eager" : "lazy"}
      quality={85}
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
    />
  );
}