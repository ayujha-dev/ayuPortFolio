'use client';

import React, { useEffect, useRef, useState } from 'react';
import type { LabExperiment } from '@/data/portfolio';
import { useCircadian } from '@/context/CircadianContext';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { OutlineButton } from '@/components/ui/OutlineButton';
import { LabDrawer } from './LabDrawer';

interface RevealTileCanvasProps {
  active: boolean;
  isGold: boolean;
}

const RevealTileCanvas: React.FC<RevealTileCanvasProps> = ({ active, isGold }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cols = 8;
    const rows = 6;
    const total = cols * rows;
    const opacities = new Float32Array(total).fill(active ? 0.68 : 0);
    let rafId = 0;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      const cellW = w / cols;
      const cellH = h / rows;

      let stillAnimating = false;
      ctx.fillStyle = isGold ? '#FFAE00' : '#1D4ED8';

      for (let i = 0; i < total; i++) {
        const target = active ? (((i * 7) % 5) * 0.08 + 0.12) : 0;
        opacities[i] += (target - opacities[i]) * 0.2;
        if (Math.abs(target - opacities[i]) > 0.01) stillAnimating = true;
        if (opacities[i] > 0.01) {
          const r = Math.floor(i / cols);
          const c = i % cols;
          ctx.globalAlpha = opacities[i];
          ctx.fillRect(c * cellW, r * cellH, cellW + 0.5, cellH + 0.5);
        }
      }

      if (stillAnimating) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [active, isGold]);

  return (
    <canvas
      ref={canvasRef}
      width={320}
      height={240}
      className="lab-tile-reveal"
      aria-hidden="true"
    />
  );
};

export interface LabGridProps {
  experiments: LabExperiment[];
}

export const LabGrid: React.FC<LabGridProps> = ({ experiments }) => {
  const { isDark: isGold } = useCircadian();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  return (
    <>
      <section className="lab-grid" aria-label="Experiments catalog">
        {experiments.map((exp, idx) => {
          const isHovered = hoveredSlug === exp.slug;
          return (
            <article
              key={exp.slug}
              className="lab-row"
              onMouseEnter={() => setHoveredSlug(exp.slug)}
              onMouseLeave={() => setHoveredSlug(null)}
            >
              <div className="lab-row-meta">
                <div>
                  <h2
                    style={{
                      margin: '0 0 6px',
                      fontFamily: 'var(--heading-font)',
                      fontWeight: 700,
                      fontSize: 'clamp(30px, 3vw, 44px)',
                      lineHeight: 0.92,
                      textTransform: 'uppercase',
                    }}
                  >
                    {exp.title}
                  </h2>
                  <p
                    style={{
                      margin: '0 0 12px',
                      fontFamily: 'var(--mono-font)',
                      fontSize: 12,
                      fontWeight: 700,
                      color: 'var(--color-accent-link)',
                    }}
                  >
                    {exp.code} · {exp.year} · {exp.category}
                  </p>
                  <p style={{ margin: 0, fontSize: 15, lineHeight: 1.5 }}>{exp.summary}</p>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, paddingTop: 14 }}>
                  <OutlineButton
                    type="button"
                    onClick={(e) => {
                      triggerRef.current = e.currentTarget as HTMLElement;
                      setSelectedIndex(idx);
                    }}
                  >
                    <span>Open Notes</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </OutlineButton>

                  {exp.liveUrl && (
                    <OutlineButton href={exp.liveUrl} target="_blank" rel="noreferrer">
                      <span>Live</span>
                    </OutlineButton>
                  )}
                </div>
              </div>

              <div className="lab-row-media">
                <MediaFrame media={exp.media} priority={idx === 0} active />
                <RevealTileCanvas active={isHovered} isGold={isGold} />
              </div>
            </article>
          );
        })}
      </section>

      <LabDrawer
        experiments={experiments}
        activeIndex={selectedIndex}
        onClose={() => {
          setSelectedIndex(null);
          window.requestAnimationFrame(() => triggerRef.current?.focus());
        }}
        onSelectIndex={(next) => setSelectedIndex(next)}
      />
    </>
  );
};
