'use client';

import React, { useEffect, useRef } from 'react';
import { ensureGsapRegistered, gsap, SplitText } from '@/lib/gsap';
import { useTransitionNav } from '@/context/TransitionContext';
import { OutlineButton } from '@/components/ui/OutlineButton';

export const LabHeader: React.FC = () => {
  const { navigateTo } = useTransitionNav();
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    ensureGsapRegistered();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const heading = headingRef.current;
    if (!heading) return;

    const split = SplitText.create(heading, { type: 'words,chars' });
    gsap.from(split.chars, {
      yPercent: 100,
      opacity: 0,
      stagger: 0.02,
      duration: 0.55,
      ease: 'expo.out',
      clearProps: 'transform,opacity',
    });

    return () => {
      split.revert();
    };
  }, []);

  return (
    <header className="lab-header">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 18 }}>
        <div>
          <h1 ref={headingRef} className="work-big-heading" style={{ fontSize: 'var(--headline-xl)' }}>
            EXPERIMENTS LAB
          </h1>
          <p
            style={{
              margin: '12px 0 0',
              fontFamily: 'var(--mono-font)',
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: '0.05em',
              color: 'var(--color-ink-muted)',
              textTransform: 'uppercase',
            }}
          >
            CLIENT-SIDE INFERENCE STUDIES, FFMPEG PIPELINES &amp; INTERACTIVE KERNELS
          </p>
        </div>

        <OutlineButton
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('/');
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
          <span>Back to Portfolio</span>
        </OutlineButton>
      </div>
    </header>
  );
};
