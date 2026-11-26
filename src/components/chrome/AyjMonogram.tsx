import React from 'react';

interface AyjMonogramProps {
  id?: string;
  className?: string;
  height?: number;
}

export const AyjMonogram: React.FC<AyjMonogramProps> = ({
  id,
  className = '',
  height = 30,
}) => {
  const width = Math.round((height * 120) / 64);

  return (
    <svg
      id={id}
      className={className}
      width={width}
      height={height}
      viewBox="0 0 120 64"
      fill="currentColor"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={`${id || 'ayj'}-clip-a`}>
          <rect x="0" y="0" width="46" height="64" />
        </clipPath>
        <clipPath id={`${id || 'ayj'}-clip-y`}>
          <rect x="42" y="0" width="42" height="64" />
        </clipPath>
        <clipPath id={`${id || 'ayj'}-clip-j`}>
          <rect x="82" y="0" width="38" height="64" />
        </clipPath>
      </defs>

      <g clipPath={`url(#${id || 'ayj'}-clip-a)`}>
        <g data-letter="A">
          <path d="M4 58V22C4 10 13 4 24 4C35 4 44 10 44 22V58H32V36H16V58H4ZM16 26H32V20C32 16 29 13 24 13C19 13 16 16 16 20V26Z" />
        </g>
      </g>

      <g clipPath={`url(#${id || 'ayj'}-clip-y)`}>
        <g data-letter="Y">
          <path d="M44 4H57L64 24L71 4H84L70 36V58H58V36L44 4Z" />
        </g>
      </g>

      <g clipPath={`url(#${id || 'ayj'}-clip-j)`}>
        <g data-letter="J">
          <path d="M84 4H116V15H106V40C106 53 98 60 85 60H81V49H85C91 49 94 46 94 40V4Z" />
        </g>
      </g>
    </svg>
  );
};
