'use client';

import React, { useEffect, useRef } from 'react';

interface StringPhysics {
  amp: number;
  phase: number;
  freq: number;
  anchorX: number;
}

const STRING_COUNT = 6;
const WIDTH = 680;
const HEIGHT = 180;

export const GuitarInteractive: React.FC = () => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pathRefs = useRef<Array<SVGPathElement | null>>([]);
  const stringsRef = useRef<StringPhysics[]>(
    Array.from({ length: STRING_COUNT }, (_, i) => ({
      amp: 0,
      phase: 0,
      freq: 0.34 + i * 0.055,
      anchorX: 0.5,
    })),
  );
  const rafRef = useRef<number>(0);
  const lastYRef = useRef<number | null>(null);

  useEffect(() => {
    const animate = () => {
      let anyActive = false;
      stringsRef.current.forEach((st, idx) => {
        const pathEl = pathRefs.current[idx];
        if (!pathEl) return;
        const yBase = 24 + idx * 26;
        if (Math.abs(st.amp) > 0.15) {
          anyActive = true;
          st.phase += st.freq;
          st.amp *= 0.92;
          const offset = Math.sin(st.phase) * st.amp;
          const cx = WIDTH * st.anchorX;
          pathEl.setAttribute('d', `M 24 ${yBase} Q ${cx} ${yBase + offset} ${WIDTH - 24} ${yBase}`);
        } else if (st.amp !== 0) {
          st.amp = 0;
          pathEl.setAttribute('d', `M 24 ${yBase} Q ${WIDTH / 2} ${yBase} ${WIDTH - 24} ${yBase}`);
        }
      });

      if (anyActive) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        rafRef.current = 0;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const svg = svgRef.current;
      if (!svg) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const rect = svg.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const xRatio = Math.max(0.12, Math.min(0.88, (e.clientX - rect.left) / rect.width));
      const ySvg = ((e.clientY - rect.top) / rect.height) * HEIGHT;
      const prevY = lastYRef.current ?? ySvg;
      lastYRef.current = ySvg;

      let triggered = false;
      stringsRef.current.forEach((st, idx) => {
        const yBase = 24 + idx * 26;
        const crossed =
          (prevY <= yBase && ySvg >= yBase) ||
          (prevY >= yBase && ySvg <= yBase) ||
          Math.abs(ySvg - yBase) < 7;
        if (crossed) {
          const velocity = Math.max(7, Math.min(24, Math.abs(ySvg - prevY) * 1.4 + 10));
          st.amp = velocity * (ySvg >= prevY ? 1 : -1);
          st.anchorX = xRatio;
          triggered = true;
        }
      });

      if (triggered && !rafRef.current) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    const svg = svgRef.current;
    if (!svg) return;
    svg.addEventListener('pointermove', handlePointerMove, { passive: true });

    return () => {
      svg.removeEventListener('pointermove', handlePointerMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const pluckAll = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    stringsRef.current.forEach((st, idx) => {
      st.amp = 15 + idx * 1.8;
      st.anchorX = 0.5;
    });
    if (!rafRef.current) {
      const step = () => {
        let active = false;
        stringsRef.current.forEach((st, idx) => {
          const el = pathRefs.current[idx];
          if (!el) return;
          const yBase = 24 + idx * 26;
          if (Math.abs(st.amp) > 0.15) {
            active = true;
            st.phase += st.freq;
            st.amp *= 0.92;
            const offset = Math.sin(st.phase) * st.amp;
            el.setAttribute('d', `M 24 ${yBase} Q ${WIDTH * st.anchorX} ${yBase + offset} ${WIDTH - 24} ${yBase}`);
          } else {
            st.amp = 0;
            el.setAttribute('d', `M 24 ${yBase} Q ${WIDTH / 2} ${yBase} ${WIDTH - 24} ${yBase}`);
          }
        });
        if (active) rafRef.current = requestAnimationFrame(step);
        else rafRef.current = 0;
      };
      rafRef.current = requestAnimationFrame(step);
    }
  };

  return (
    <div style={{ marginTop: 18 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 8,
        }}
      >
        <span
          style={{
            fontFamily: 'var(--mono-font)',
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: 'var(--color-ink-muted)',
          }}
        >
          6-STRING HARMONIC STRUM · MOVE POINTER OR TAP
        </span>
        <button
          type="button"
          onClick={pluckAll}
          className="filter-chip"
          style={{ minHeight: 34, padding: '2px 12px' }}
        >
          Strum Chord
        </button>
      </div>

      <svg
        ref={svgRef}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        style={{
          width: '100%',
          height: 150,
          display: 'block',
          borderRadius: 'var(--radius-s)',
          border: 'var(--border-width) solid var(--color-border-strong)',
          background: 'var(--color-bg)',
          cursor: 'crosshair',
          touchAction: 'none',
        }}
        role="img"
        aria-label="Interactive six-string guitar physics widget"
        onClick={pluckAll}
      >
        <line x1="24" y1="10" x2="24" y2={HEIGHT - 10} stroke="var(--color-border-strong)" strokeWidth="4" />
        <line x1={WIDTH - 24} y1="10" x2={WIDTH - 24} y2={HEIGHT - 10} stroke="var(--color-border-strong)" strokeWidth="4" />
        {Array.from({ length: STRING_COUNT }, (_, idx) => {
          const yBase = 24 + idx * 26;
          return (
            <path
              key={idx}
              ref={(el) => {
                pathRefs.current[idx] = el;
              }}
              d={`M 24 ${yBase} Q ${WIDTH / 2} ${yBase} ${WIDTH - 24} ${yBase}`}
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth={2.6 - idx * 0.22}
            />
          );
        })}
      </svg>
    </div>
  );
};
