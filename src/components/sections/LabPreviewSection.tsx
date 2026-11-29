'use client';

import React, { useEffect, useRef } from 'react';
import { FlaskConical } from 'lucide-react';
import { ensureGsapRegistered, gsap, SplitText } from '@/lib/gsap';
import { useTransitionNav } from '@/context/TransitionContext';
import { DashedFrame } from '@/components/ui/DashedFrame';
import { ActionButton } from '@/components/ui/ActionButton';
import { AccentAsterisk } from '@/components/ui/AccentAsterisk';

const MARQUEE_TOKENS = [
  'TYPESCRIPT',
  'TRANSFORMERS.JS',
  'DISTILGPT-2',
  'BL4NK',
  'FFMPEG',
  'PYODIDE',
  'ZERO-BLOAT UI',
];

export const LabPreviewSection: React.FC = () => {
  const { navigateTo } = useTransitionNav();
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const reelRef = useRef<HTMLDivElement | null>(null);
  const rowContent = MARQUEE_TOKENS.join(' · ') + ' · ';

  useEffect(() => {
    ensureGsapRegistered();
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const card = section.querySelector<HTMLElement>('[data-section-card]');
      if (card) {
        gsap.fromTo(
          card,
          { opacity: 0, y: 38, scale: 0.94 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.52,
            ease: 'power4.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 78%',
              once: true,
            },
          },
        );
      }

      let split: SplitText | null = null;
      if (headingRef.current) {
        split = SplitText.create(headingRef.current, { type: 'words,chars' });
        gsap.from(split.chars, {
          yPercent: 95,
          opacity: 0,
          duration: 0.55,
          stagger: 0.015,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 84%',
            once: true,
          },
        });
      }

      if (reelRef.current) {
        const rows = gsap.utils.toArray<HTMLElement>('[data-reel-shift]', reelRef.current);
        rows.forEach((row, idx) => {
          const dir = idx % 2 === 0 ? -6 : 6;
          gsap.fromTo(
            row,
            { xPercent: -dir },
            {
              xPercent: dir,
              ease: 'none',
              scrollTrigger: {
                trigger: reelRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.5,
              },
            },
          );
        });
      }

      return () => {
        split?.revert();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="lab-preview"
      aria-label="Experimental Lab"
      className="site-gutter"
      style={{
        minHeight: '86dvh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        paddingBlock: 'clamp(4.5rem, 9vh, 6.5rem)',
      }}
    >
      <div data-section-card="" className="site-wrap">
        <DashedFrame sides={['top', 'right', 'bottom', 'left']} className="glass-panel">
        <DashedFrame sides={['bottom']} className="grid-36-64">
          <DashedFrame
            sides={['bottom']}
            mdSides={['right']}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              padding: 'clamp(1.25rem, 2.5vw, 2.5rem)',
            }}
          >
            <p
              className="font-mono"
              style={{
                margin: 0,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontSize: '10px',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--c-accent)',
              }}
            >
              <FlaskConical size={13} strokeWidth={2} aria-hidden="true" />
              <span>Experiments</span>
            </p>
            <h2
              ref={headingRef}
              className="font-display"
              style={{
                margin: 0,
                fontSize: 'clamp(2.5rem, 5.5vw, 5.25rem)',
                lineHeight: 0.88,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                color: 'var(--c-off-text)',
              }}
            >
              From the{' '}
              <span style={{ whiteSpace: 'nowrap' }}>
                lab<AccentAsterisk size="0.34em" className="ml-[0.06em] align-baseline" />
              </span>
            </h2>
          </DashedFrame>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '1.5rem',
              padding: 'clamp(1.25rem, 2.5vw, 2.5rem)',
            }}
          >
            <p
              style={{
                margin: 0,
                maxWidth: '28rem',
                fontSize: 'clamp(0.9375rem, 1.05vw, 1.0625rem)',
                lineHeight: 1.6,
                color: 'var(--c-text-2)',
              }}
            >
              Browser-first AI inference, 3D vector embedding sandboxes, deterministic FFmpeg
              pipelines, and zero-build runtimes.
            </p>

            <ActionButton text="Open the lab" href="/lab" accent badge />
          </div>
        </DashedFrame>

        {/* Kinetic Marquee Reel */}
        <a
          href="/lab"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('/lab');
          }}
          aria-label="Open Experimental Lab"
          style={{
            display: 'block',
            padding: 'clamp(1.25rem, 2.5vw, 2.5rem)',
          }}
        >
          <div
            ref={reelRef}
            style={{
              position: 'relative',
              width: '100%',
              aspectRatio: '16 / 6.5',
              minHeight: '190px',
              overflow: 'hidden',
              backgroundColor: 'rgba(13, 13, 15, 0.55)',
              border: '1px solid var(--c-glass-border)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: '0.4rem',
              containerType: 'size',
              userSelect: 'none',
            }}
          >
            {[
              { opacity: 1, cls: '' },
              { opacity: 0.8, cls: 'reverse' },
              { opacity: 0.48, cls: 'slow' },
            ].map((row, i) => (
              <div
                key={i}
                data-reel-shift=""
                style={{
                  overflow: 'hidden',
                  whiteSpace: 'nowrap',
                  opacity: row.opacity,
                  color: i === 1 ? 'var(--c-accent)' : 'var(--c-off-text)',
                }}
              >
                <div
                  className={`reel-drift-track font-display ${row.cls}`.trim()}
                  style={{
                    fontSize: 'clamp(2rem, 8cqw, 5.25rem)',
                    fontWeight: 700,
                    lineHeight: 0.95,
                    letterSpacing: '-0.03em',
                  }}
                >
                  <span>{rowContent}</span>
                  <span>{rowContent}</span>
                </div>
              </div>
            ))}
          </div>
        </a>
      </DashedFrame>
      </div>
    </section>
  );
};
