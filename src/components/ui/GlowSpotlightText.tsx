'use client';

import React, { useRef } from 'react';

export interface GlowSpotlightTextProps {
  children: React.ReactNode;
  className?: string;
  as?: 'span' | 'p' | 'h2' | 'h3';
}

export const GlowSpotlightText: React.FC<GlowSpotlightTextProps> = ({
  children,
  className = '',
  as: Tag = 'span',
}) => {
  const ref = useRef<HTMLElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = (((e.clientX - rect.left) / rect.width) * 100).toFixed(1);
    const y = (((e.clientY - rect.top) / rect.height) * 100).toFixed(1);
    el.style.setProperty('--spot-x', `${x}%`);
    el.style.setProperty('--spot-y', `${y}%`);
  };

  return (
    <Tag
      ref={ref as never}
      className={`glow-spotlight-text ${className}`.trim()}
      onPointerMove={handlePointerMove}
      style={{
        display: 'inline-block',
        backgroundImage:
          'radial-gradient(circle 96px at var(--spot-x, 50%) var(--spot-y, 50%), var(--color-accent), currentColor 65%)',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
      }}
    >
      {children}
    </Tag>
  );
};
