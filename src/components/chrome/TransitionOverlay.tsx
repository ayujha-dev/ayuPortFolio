'use client';

import React, { useEffect, useRef } from 'react';
import { ensureGsapRegistered, gsap } from '@/lib/gsap';
import { useTransitionNav } from '@/context/TransitionContext';

export const TransitionOverlay: React.FC = () => {
  const { curtain, notifyCurtainCovered, notifyCurtainDone } = useTransitionNav();
  const backLayerRef = useRef<HTMLDivElement | null>(null);
  const frontLayerRef = useRef<HTMLDivElement | null>(null);
  const curveSvgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (curtain.variant === 'idle') return;
    ensureGsapRegistered();

    const back = backLayerRef.current;
    const front = frontLayerRef.current;
    const curve = curveSvgRef.current;
    if (!back || !front) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || curtain.variant === 'fade') {
      const tl = gsap.timeline({ onComplete: notifyCurtainDone });
      tl.fromTo(front, { opacity: 0, yPercent: 0 }, { opacity: 1, duration: 0.18, ease: 'power2.out' })
        .call(notifyCurtainCovered)
        .to({}, { duration: 0.12 })
        .to(front, { opacity: 0, duration: 0.2, ease: 'power2.inOut' });
      return () => {
        tl.kill();
      };
    }

    const tl = gsap.timeline({ onComplete: notifyCurtainDone });
    gsap.set([back, front], { opacity: 1, yPercent: 115 });
    if (curve) gsap.set(curve, { scaleY: 1, transformOrigin: 'bottom center' });

    tl.to(back, { yPercent: 0, duration: 0.55, ease: 'power4.inOut' }, 0)
      .to(front, { yPercent: 0, duration: 0.58, ease: 'power4.inOut' }, 0.06)
      .to(curve, { scaleY: 0.1, duration: 0.45, ease: 'power3.inOut' }, 0.15)
      .call(notifyCurtainCovered)
      .to({}, { duration: 0.14 })
      .to(front, { yPercent: -115, duration: 0.55, ease: 'power4.inOut' })
      .to(back, { yPercent: -115, duration: 0.55, ease: 'power4.inOut' }, '-=0.48');

    return () => {
      tl.kill();
    };
  }, [curtain.token, curtain.variant, notifyCurtainCovered, notifyCurtainDone]);

  if (curtain.variant === 'idle') return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99,
        pointerEvents: 'all',
        overflow: 'hidden',
      }}
    >
      {/* Layer 1: Accent / Contrast Underlayer */}
      <div
        ref={backLayerRef}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'var(--c-accent)',
          transform: 'translate3d(0, 115%, 0)',
        }}
      />

      {/* Layer 2: Primary Surface + Curved SVG Edge */}
      <div
        ref={frontLayerRef}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'var(--c-bg)',
          transform: 'translate3d(0, 115%, 0)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg
          ref={curveSvgRef}
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          style={{
            position: 'absolute',
            top: '-159px',
            left: 0,
            width: '100%',
            height: '160px',
            display: 'block',
          }}
        >
          <path d="M0,160 Q720,0 1440,160 L1440,160 L0,160 Z" fill="var(--c-bg)" />
        </svg>

        <span
          style={{
            fontFamily: 'var(--font-mono), ui-monospace, monospace',
            fontSize: '0.75rem',
            fontWeight: 700,
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'var(--c-text-ghost)',
          }}
        >
          AYUSHJHA
        </span>
      </div>
    </div>
  );
};
