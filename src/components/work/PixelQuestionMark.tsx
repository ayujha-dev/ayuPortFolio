'use client';

import React, { useEffect, useState } from 'react';

const QUESTION_MATRIX = [
  '00011111000',
  '00111111100',
  '01110001110',
  '01100000110',
  '00000001110',
  '00000011100',
  '00000111000',
  '00001110000',
  '00001100000',
  '00001100000',
  '00000000000',
  '00000000000',
  '00001100000',
  '00001100000',
  '00000000000',
];

const PIXEL_CELLS: Array<{ r: number; c: number; key: string }> = [];
QUESTION_MATRIX.forEach((row, r) => {
  for (let c = 0; c < row.length; c++) {
    if (row[c] === '1') {
      PIXEL_CELLS.push({ r, c, key: `${r}-${c}` });
    }
  }
});

export interface PixelQuestionMarkProps {
  size?: number;
  className?: string;
}

export const PixelQuestionMark: React.FC<PixelQuestionMarkProps> = ({ size = 44, className = '' }) => {
  const [hovered, setHovered] = useState(false);
  const [seed, setSeed] = useState(0);

  useEffect(() => {
    if (!hovered) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      setSeed((prev) => (prev + 1) % 7);
    }, 95);
    return () => window.clearInterval(id);
  }, [hovered]);

  const height = Math.round((size / 11) * 15);

  return (
    <span
      className={className}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setSeed(0);
      }}
      style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
      aria-hidden="true"
    >
      <svg
        width={size}
        height={height}
        viewBox="0 0 11 15"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {PIXEL_CELLS.map((cell, idx) => {
          const isFlickered = hovered && (idx + seed) % 5 === 0;
          return (
            <rect
              key={cell.key}
              x={cell.c}
              y={cell.r}
              width="0.92"
              height="0.92"
              rx="0.12"
              fill={isFlickered ? 'var(--color-accent)' : 'currentColor'}
              opacity={isFlickered ? 0.55 : 1}
            />
          );
        })}
      </svg>
    </span>
  );
};
