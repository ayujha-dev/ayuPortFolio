'use client';

import React, { useEffect, useRef } from 'react';
import { ensureGsapRegistered, gsap } from '@/lib/gsap';
import { useTransitionNav } from '@/context/TransitionContext';

const BAR_COUNT = 12;
const COL_COUNT = 6;

function mixHex(hex: string, factor: number): string {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.replace(/./g, (d) => d + d) : clean;
  const r = parseInt(full.slice(0, 2), 16) || 29;
  const g = parseInt(full.slice(2, 4), 16) || 78;
  const b = parseInt(full.slice(4, 6), 16) || 216;
  const mixR = Math.round(r * (0.45 + 0.55 * factor));
  const mixG = Math.round(g * (0.45 + 0.55 * factor));
  const mixB = Math.round(b * (0.45 + 0.55 * factor));
  return `rgb(${mixR}, ${mixG}, ${mixB})`;
}

export const TransitionOverlay: React.FC = () => {
  const { curtain, notifyCurtainCovered, notifyCurtainDone } = useTransitionNav();
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (curtain.variant === 'idle' || curtain.token === 0) return;

    ensureGsapRegistered();
    const root = rootRef.current;
    if (!root) {
      notifyCurtainCovered();
      notifyCurtainDone();
      return;
    }

    if (curtain.variant === 'fade') {
      const fadeEl = root.querySelector<HTMLDivElement>('.transition-fade');
      if (!fadeEl) {
        notifyCurtainCovered();
        notifyCurtainDone();
        return;
      }
      const tl = gsap.timeline({ onComplete: notifyCurtainDone });
      tl.to(fadeEl, { opacity: 1, duration: 0.16, ease: 'power1.out' })
        .add(() => notifyCurtainCovered())
        .to(fadeEl, { opacity: 0, duration: 0.16, ease: 'power1.in' });
      return () => {
        tl.kill();
      };
    }

    if (curtain.variant === 'horizontal') {
      const bars = root.querySelectorAll<HTMLDivElement>('.transition-bar');
      gsap.set(bars, { x: '-100vw' });
      const tl = gsap.timeline({ onComplete: notifyCurtainDone });
      tl.to(bars, {
        x: '0vw',
        duration: 0.4,
        stagger: 0.06,
        ease: 'power3.inOut',
      })
        .add(() => notifyCurtainCovered())
        .to({}, { duration: 0.14 })
        .to(bars, {
          x: '100vw',
          duration: 0.4,
          stagger: 0.06,
          ease: 'power3.inOut',
        });

      return () => {
        tl.kill();
      };
    }

    // LabVerticalTransition: 6 vertical columns
    const cols = root.querySelectorAll<HTMLDivElement>('.transition-col');
    gsap.set(cols, { y: '100vh' });
    const tl = gsap.timeline({ onComplete: notifyCurtainDone });
    tl.to(cols, {
      y: '0vh',
      duration: 0.7,
      stagger: 0.06,
      ease: 'power3.inOut',
    })
      .add(() => notifyCurtainCovered())
      .to({}, { duration: 0.16 })
      .to(cols, {
        y: '-100vh',
        duration: 0.7,
        stagger: -0.06,
        ease: 'power3.inOut',
      });

    return () => {
      tl.kill();
    };
  }, [curtain, notifyCurtainCovered, notifyCurtainDone]);

  if (curtain.variant === 'idle') return null;

  return (
    <div ref={rootRef} className="transition-overlay" aria-hidden="true">
      {curtain.variant === 'fade' && <div className="transition-fade" />}

      {curtain.variant === 'horizontal' && (
        <div className="transition-bars">
          {Array.from({ length: BAR_COUNT }, (_, idx) => (
            <div
              key={idx}
              className="transition-bar"
              style={{
                backgroundColor: mixHex(curtain.accentColor, idx / (BAR_COUNT - 1)),
              }}
            />
          ))}
        </div>
      )}

      {curtain.variant === 'lab' && (
        <div className="transition-cols">
          {Array.from({ length: COL_COUNT }, (_, idx) => (
            <div key={idx} className="transition-col" />
          ))}
        </div>
      )}
    </div>
  );
};
