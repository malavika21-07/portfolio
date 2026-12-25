import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle: string;
  fallbackTone?: string;
  priority?: boolean;
}

export function MediaFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  fallbackTitle,
  fallbackTone = 'from-slate-200 to-slate-300',
  priority = false,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-slate-200/70 ${className}`}>
      {hasError ? (
        <div
          className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br p-6 text-center ${fallbackTone}`}
          role="img"
          aria-label={alt}
        >
          <ImageOff className="mb-3 h-6 w-6 opacity-45" aria-hidden="true" />
          <p className="font-display text-lg font-medium tracking-tight opacity-75">
            {fallbackTitle}
          </p>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      )}
    </div>
  );
}
