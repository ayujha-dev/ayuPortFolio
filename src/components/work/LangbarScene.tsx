'use client';

import React, { useEffect, useRef } from 'react';
import { ensureGsapRegistered, gsap } from '@/lib/gsap';

export const LangbarScene: React.FC = () => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const cyclistRef = useRef<SVGGElement | null>(null);
  const farHillRef = useRef<SVGPathElement | null>(null);
  const nearHillRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    ensureGsapRegistered();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const svg = svgRef.current;
    const cyclist = cyclistRef.current;
    const farHill = farHillRef.current;
    const nearHill = nearHillRef.current;
    if (!svg || !cyclist || !farHill || !nearHill) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cyclist,
        { x: -120 },
        {
          x: 680,
          ease: 'none',
          scrollTrigger: {
            trigger: svg.closest('.work-section') || svg,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        },
      );
      gsap.fromTo(
        farHill,
        { x: 0 },
        {
          x: -55,
          ease: 'none',
          scrollTrigger: {
            trigger: svg.closest('.work-section') || svg,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
          },
        },
      );
      gsap.fromTo(
        nearHill,
        { x: 0 },
        {
          x: -110,
          ease: 'none',
          scrollTrigger: {
            trigger: svg.closest('.work-section') || svg,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        },
      );
    }, svg);

    return () => ctx.revert();
  }, []);

  return (
    <svg
      ref={svgRef}
      className="langbar-scene-svg"
      viewBox="0 0 1440 360"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <path
        ref={farHillRef}
        d="M-120 360 L-120 210 Q 180 120, 480 205 T 1060 175 T 1600 220 L 1600 360 Z"
        fill="none"
        stroke="var(--stadium-grid-stroke)"
        strokeWidth="2"
        strokeDasharray="6 6"
      />
      <path
        ref={nearHillRef}
        d="M-140 360 L-140 270 Q 260 215, 620 278 T 1240 245 T 1620 270 L 1620 360 Z"
        fill="var(--hero-box-bg)"
        stroke="var(--stadium-grid-stroke)"
        strokeWidth="2.5"
      />
      {/* Stylized wireframe cyclist moving along the ridge */}
      <g ref={cyclistRef} transform="translate(220 218)" stroke="var(--color-accent)" strokeWidth="2.4" fill="none">
        <circle cx="0" cy="36" r="14" />
        <circle cx="48" cy="36" r="14" />
        <path d="M0 36 L20 14 L42 14 L24 36 Z" />
        <path d="M42 14 L48 36 M36 8 L46 8" />
        <circle cx="24" cy="2" r="5" fill="var(--color-accent)" stroke="none" />
        <path d="M22 8 L16 20 L26 26 L22 36" />
      </g>
    </svg>
  );
};
