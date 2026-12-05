import React, { useState } from 'react';
import { Disc3 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  containerClassName?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  title,
  className = 'w-full h-full object-cover',
  containerClassName = 'relative overflow-hidden bg-[#1B1A1F]',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`${containerClassName} flex flex-col items-center justify-center border border-[#F2CA50]/25 bg-[#1B1A1F] p-6 text-center`}
        role="img"
        aria-label={alt}
      >
        <Disc3 className="w-10 h-10 text-[#F2CA50] mb-3" aria-hidden="true" />
        <span className="font-display text-sm font-bold text-[#F2CA50]">
          {title || alt}
        </span>
      </div>
    );
  }

  return (
    <div className={containerClassName}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
    </div>
  );
};
