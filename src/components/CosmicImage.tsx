import { useState } from 'react';
import { Orbit } from 'lucide-react';

interface CosmicImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function CosmicImage({ src, alt, className = '', fallbackLabel }: CosmicImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-gutter-sm bg-gradient-to-br from-dark-surface-container-lowest via-dark-surface-container to-dark-secondary-container/40 text-accent/80 ${className}`}
      >
        <Orbit className="w-8 h-8" strokeWidth={1.5} aria-hidden="true" />
        <span className="font-mono text-label-sm text-cosmic-silver/80 px-gutter-md text-center">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
