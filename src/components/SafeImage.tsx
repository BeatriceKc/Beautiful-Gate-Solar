import { useState } from 'react';
import { Sun } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = 'relative overflow-hidden bg-[#E8F1EC]',
  fallbackTitle,
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`${containerClassName} flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#0D3B2C] via-[#14503C] to-[#1D694F] text-white`}
        role="img"
        aria-label={alt}
      >
        <Sun className="w-8 h-8 text-[#E4BD57] mb-2" aria-hidden="true" />
        <p className="text-sm font-medium text-white/95 max-w-[220px]">
          {fallbackTitle || alt}
        </p>
      </div>
    );
  }

  return (
    <div className={containerClassName}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    </div>
  );
}
