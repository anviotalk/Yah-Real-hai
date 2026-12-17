import { useState } from 'react';

interface BrandMarkProps {
  className?: string;
}

const LOGO_SRC = '/assets/aistudio/Logo_Global_Architects.jpg_2df8379c.jpeg';

export function BrandMark({ className = 'h-7 w-7' }: BrandMarkProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <svg className={`ga-mark ${className}`} viewBox="0 0 56 56" aria-hidden="true">
        <line className="linework" x1="6" y1="48" x2="50" y2="48" />
        <rect className="linework" x="12" y="22" width="11" height="26" rx="0.5" />
        <rect className="linework" x="33" y="10" width="11" height="38" rx="0.5" />
        <circle className="fill-accent" cx="28" cy="6" r="2" />
      </svg>
    );
  }

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ${className}`}
    >
      <img
        src={LOGO_SRC}
        alt="Global Architects logo"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="h-full w-full object-contain"
      />
    </span>
  );
}
