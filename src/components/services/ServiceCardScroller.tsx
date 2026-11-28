'use client';

import React, { useEffect, useRef } from 'react';
import { ensureGsapRegistered, gsap, Draggable, InertiaPlugin } from '@/lib/gsap';
import { useCircadian } from '@/context/CircadianContext';
import type { StackCraftItem } from '@/data/portfolio';

export interface ServiceCardScrollerProps {
  items: StackCraftItem[];
}

export const ServiceCardScroller: React.FC<ServiceCardScrollerProps> = ({ items }) => {
  const { isDark: isGold } = useCircadian();
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    ensureGsapRegistered();
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    let disposed = false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let minX = 0;
    const computeBounds = () => {
      if (disposed) return;
      minX = Math.min(0, viewport.clientWidth - track.scrollWidth - 24);
    };
    computeBounds();

    const applyPendulumTilt = () => {
      if (reduced) return;
      const vx = InertiaPlugin.getVelocity(track, 'x') || 0;
      const clampedDeg = Math.max(-12, Math.min(12, vx * -0.008));
      cardRefs.current.forEach((card, idx) => {
        if (!card) return;
        const phaseScale = idx % 2 === 0 ? 1 : 0.85;
        gsap.set(card, { rotation: clampedDeg * phaseScale });
      });
    };

    const settleCards = () => {
      if (reduced) return;
      cardRefs.current.forEach((card) => {
        if (!card) return;
        gsap.to(card, {
          rotation: 0,
          duration: 0.75,
          ease: 'elastic.out(1, 0.45)',
          overwrite: true,
        });
      });
    };

    const dragInstance = Draggable.create(track, {
      type: 'x',
      bounds: { minX, maxX: 0 },
      inertia: !reduced,
      edgeResistance: 0.72,
      onDrag: applyPendulumTilt,
      onThrowUpdate: applyPendulumTilt,
      onDragEnd: () => {
        if (!dragInstance[0].isThrowing) settleCards();
      },
      onThrowComplete: settleCards,
    });

    const handleResize = () => {
      computeBounds();
      dragInstance[0]?.applyBounds({ minX, maxX: 0 });
    };

    window.addEventListener('resize', handleResize);
    document.fonts?.ready.then(handleResize);
    return () => {
      disposed = true;
      window.removeEventListener('resize', handleResize);
      gsap.killTweensOf(track);
      cardRefs.current.forEach((c) => c && gsap.killTweensOf(c));
      dragInstance.forEach((d) => d.kill());
    };
  }, [items.length]);

  const scrollByCards = (dir: -1 | 1) => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    const minX = Math.min(0, viewport.clientWidth - track.scrollWidth - 24);
    const currentX = Number(gsap.getProperty(track, 'x')) || 0;
    const nextX = Math.max(minX, Math.min(0, currentX - dir * 320));
    gsap.to(track, {
      x: nextX,
      duration: 0.55,
      ease: 'expo.out',
      onUpdate: () => {
        cardRefs.current.forEach((card) => {
          if (card) gsap.set(card, { rotation: dir * -5 });
        });
      },
      onComplete: () => {
        cardRefs.current.forEach((card) => {
          if (card) {
            gsap.to(card, { rotation: 0, duration: 0.65, ease: 'elastic.out(1, 0.5)' });
          }
        });
      },
    });
  };

  return (
    <div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 var(--content-margin) 10px',
          position: 'relative',
          zIndex: 7,
        }}
      >
        <span
          style={{
            fontFamily: 'var(--mono-font)',
            fontSize: 12,
            fontWeight: 700,
            textTransform: 'uppercase',
            color: 'var(--color-ink-muted)',
          }}
        >
          DRAG OR SCROLL HORIZONTALLY ALONG THE WIRE
        </span>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            className="carousel-arrow-btn"
            style={{ minWidth: 44, minHeight: 44 }}
            aria-label="Scroll stack left"
            onClick={() => scrollByCards(-1)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </button>
          <button
            type="button"
            className="carousel-arrow-btn"
            style={{ minWidth: 44, minHeight: 44 }}
            aria-label="Scroll stack right"
            onClick={() => scrollByCards(1)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>

      <div ref={viewportRef} className="services-rail-viewport">
        <div className="services-rail-wire" aria-hidden="true" />

        <div ref={trackRef} className="services-rail-track">
          {items.map((item, idx) => {
            const palette = isGold ? item.goldColors : item.normalColors;
            return (
              <div
                key={item.code}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="service-hanging-card"
                style={{
                  background: palette.cardBg,
                  color: palette.textInk,
                  borderColor: palette.border,
                }}
              >
                <div
                  className="service-clip-connector"
                  style={{
                    background: 'var(--color-bg-elevated)',
                    color: 'var(--color-ink)',
                    borderColor: palette.border,
                  }}
                  aria-hidden="true"
                >
                  <span
                    style={{
                      width: 24,
                      height: 8,
                      borderRadius: 99,
                      border: `2px solid ${palette.border}`,
                      background: palette.headerBg,
                    }}
                  />
                  <span style={{ fontFamily: 'var(--mono-font)', fontSize: 10, fontWeight: 700 }}>
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                <div
                  className="service-card-top"
                  style={{
                    background: palette.headerBg,
                    color: palette.headerInk,
                    borderColor: palette.border,
                  }}
                >
                  <p className="service-card-code">{item.code}</p>
                  <p
                    style={{
                      margin: '6px 0 0',
                      fontFamily: 'var(--mono-font)',
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: '0.06em',
                      opacity: 0.9,
                    }}
                  >
                    {item.category}
                  </p>
                </div>

                <div className="service-card-body">
                  <div>
                    <h3
                      style={{
                        margin: 0,
                        fontFamily: 'var(--heading-font)',
                        fontWeight: 700,
                        fontSize: 32,
                        lineHeight: 0.95,
                        textTransform: 'uppercase',
                      }}
                    >
                      {item.title}
                    </h3>
                    <p style={{ margin: '10px 0 14px', fontSize: 14, lineHeight: 1.45 }}>
                      {item.description}
                    </p>
                    <ul
                      style={{
                        listStyle: 'none',
                        padding: 0,
                        margin: 0,
                        display: 'grid',
                        gap: 6,
                      }}
                    >
                      {item.items.map((tech) => (
                        <li
                          key={tech}
                          style={{
                            padding: '5px 10px',
                            borderRadius: 'var(--radius-xs)',
                            border: `1.5px solid ${palette.border}`,
                            fontFamily: 'var(--mono-font)',
                            fontSize: 12,
                            fontWeight: 700,
                          }}
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    style={{
                      paddingTop: 10,
                      borderTop: `1.5px dashed ${palette.border}`,
                      fontFamily: 'var(--mono-font)',
                      fontSize: 11,
                      fontWeight: 700,
                      display: 'flex',
                      justifyContent: 'space-between',
                      letterSpacing: '0.06em',
                    }}
                  >
                    <span>STACK NODE</span>
                    <span>{item.footerTag}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
