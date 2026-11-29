'use client';

import React, { useEffect, useRef } from 'react';
import { useTheme } from '@/context/ThemeContext';

export const ScrollRuler: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 20;
    const height = 236;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const draw = () => {
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / docHeight));

      const styles = getComputedStyle(document.documentElement);
      const gridColor = styles.getPropertyValue('--c-grid').trim() || '#323232';
      const accentColor = styles.getPropertyValue('--c-accent').trim() || '#f97316';

      ctx.clearRect(0, 0, width, height);

      const ticks = 28;
      const activeIndex = Math.round(progress * (ticks - 1));

      for (let i = 0; i < ticks; i++) {
        const y = 8 + (i / (ticks - 1)) * (height - 16);
        const dist = Math.abs(i - activeIndex);
        const isMajor = i % 7 === 0;
        const tickWidth = dist === 0 ? 16 : dist === 1 ? 11 : isMajor ? 9 : 5;

        ctx.strokeStyle = dist === 0 ? accentColor : gridColor;
        ctx.lineWidth = dist === 0 ? 2 : 1;
        ctx.beginPath();
        ctx.moveTo(width - tickWidth, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
    };

    draw();
    window.addEventListener('scroll', draw, { passive: true });
    window.addEventListener('resize', draw, { passive: true });

    return () => {
      window.removeEventListener('scroll', draw);
      window.removeEventListener('resize', draw);
    };
  }, [theme]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-1/2 right-1 z-30 hidden -translate-y-1/2 sm:block lg:right-[2.2%]"
      style={{ width: 20, height: 236 }}
    >
      <canvas ref={canvasRef} style={{ width: 20, height: 236, display: 'block' }} />
    </div>
  );
};
