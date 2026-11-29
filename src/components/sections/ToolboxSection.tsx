'use client';

import React, { useEffect, useRef } from 'react';
import { Code2, Cpu, Layers, Palette, Sparkles, TerminalSquare } from 'lucide-react';
import { ensureGsapRegistered, gsap, SplitText } from '@/lib/gsap';
import { STACK_AND_CRAFT } from '@/data/portfolio';
import { DashedFrame } from '@/components/ui/DashedFrame';
import { AccentAsterisk } from '@/components/ui/AccentAsterisk';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  LNG: <Code2 size={14} strokeWidth={2} aria-hidden="true" />,
  AI: <Cpu size={14} strokeWidth={2} aria-hidden="true" />,
  CLI: <TerminalSquare size={14} strokeWidth={2} aria-hidden="true" />,
  DSN: <Palette size={14} strokeWidth={2} aria-hidden="true" />,
  BLK: <Layers size={14} strokeWidth={2} aria-hidden="true" />,
  OFF: <Sparkles size={14} strokeWidth={2} aria-hidden="true" />,
};

export const ToolboxSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);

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

      const rows = gsap.utils.toArray<HTMLElement>('[data-stack-row]', section);
      if (rows.length) {
        gsap.from(rows, {
          y: 26,
          opacity: 0,
          duration: 0.65,
          stagger: 0.065,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: rows[0],
            start: 'top 84%',
            once: true,
          },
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
      id="stack"
      aria-label="Tech Stack and Craft"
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
              <Layers size={13} strokeWidth={2} aria-hidden="true" />
              <span>Toolbox</span>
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
              Tech{' '}
              <span style={{ whiteSpace: 'nowrap' }}>
                stack<AccentAsterisk size="0.34em" className="ml-[0.06em] align-baseline" />
              </span>
            </h2>
          </DashedFrame>

          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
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
              Tools, frameworks, and obsessions across frontend engineering, browser AI, CLI
              pipelines, and BL4NK builds.
            </p>
          </div>
        </DashedFrame>

        <ol style={{ margin: 0, padding: 0, listStyle: 'none' }}>
          {STACK_AND_CRAFT.map((group, idx) => (
            <DashedFrame
              key={group.code}
              as="li"
              sides={idx < STACK_AND_CRAFT.length - 1 ? ['bottom'] : []}
            >
              <div
                data-stack-row=""
                className="grid-1-3"
                style={{
                  padding: 'clamp(1.35rem, 2.6vw, 2.5rem) clamp(1.25rem, 2.5vw, 2.5rem)',
                }}
              >
                <p
                  className="font-mono"
                  style={{
                    margin: 0,
                    paddingTop: '0.35rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    height: 'fit-content',
                    fontSize: '11px',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'var(--c-text-2)',
                  }}
                >
                  <span style={{ color: 'var(--c-accent)', display: 'inline-flex' }}>
                    {CATEGORY_ICONS[group.code] ?? <Code2 size={14} aria-hidden="true" />}
                  </span>
                  <span>{group.title}</span>
                </p>

                <p
                  className="stack-row font-display"
                  style={{
                    margin: 0,
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'baseline',
                    columnGap: '0.32em',
                    rowGap: '0.18em',
                    fontSize: 'clamp(1.85rem, 4.4vw, 4.25rem)',
                    lineHeight: 1.02,
                    fontWeight: 700,
                    letterSpacing: '-0.03em',
                    color: 'var(--c-off-text)',
                  }}
                >
                  {group.items.map((item, iIdx) => (
                    <span
                      key={item}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        columnGap: '0.32em',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      <span
                        className="stack-item"
                        style={{
                          cursor: 'default',
                          transition: 'color 0.25s ease, opacity 0.25s ease',
                        }}
                      >
                        {item}
                      </span>
                      {iIdx < group.items.length - 1 && (
                        <span
                          aria-hidden="true"
                          style={{
                            fontSize: '0.42em',
                            lineHeight: 1,
                            color: 'var(--c-accent)',
                          }}
                        >
                          *
                        </span>
                      )}
                    </span>
                  ))}
                </p>
              </div>
            </DashedFrame>
          ))}
        </ol>
      </DashedFrame>
      </div>
    </section>
  );
};
