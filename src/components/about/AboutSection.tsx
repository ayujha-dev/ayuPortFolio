'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ensureGsapRegistered, gsap, SplitText } from '@/lib/gsap';
import { ABOUT_DATA, OWNER } from '@/data/portfolio';
import { OutlineButton } from '@/components/ui/OutlineButton';
import { useLenis } from '@/context/LenisContext';
import { StadiumBall } from './StadiumBall';
import { AwardsTicker } from './AwardsTicker';

export const AboutSection: React.FC = () => {
  const { scrollTo } = useLenis();
  const [scores, setScores] = useState({ left: 0, right: 0 });
  const sectionRef = useRef<HTMLElement | null>(null);
  const stadiumZoomRef = useRef<HTMLDivElement | null>(null);
  const infoBoxRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    ensureGsapRegistered();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const section = sectionRef.current;
    const zoomEl = stadiumZoomRef.current;
    const boxEl = infoBoxRef.current;
    const headingEl = headingRef.current;
    if (!section || !zoomEl || !boxEl) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        zoomEl,
        { scale: 1 },
        {
          scale: 2.2,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.75,
          },
        },
      );

      gsap.from(boxEl, {
        y: 36,
        opacity: 0,
        duration: 0.7,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: boxEl,
          start: 'top 84%',
          once: true,
        },
      });

      if (headingEl) {
        const split = SplitText.create(headingEl, { type: 'words,chars' });
        gsap.from(split.chars, {
          yPercent: 95,
          opacity: 0,
          stagger: 0.02,
          duration: 0.55,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: boxEl,
            start: 'top 84%',
            once: true,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="about-section" aria-label="About Ayush Kumar Jha">
      <div className="about-stadium-wrap" aria-hidden="true">
        <div
          ref={stadiumZoomRef}
          style={{ width: 'min(96vw, 1320px)', height: '82%', transformOrigin: '50% 50%' }}
        >
          <svg width="100%" height="100%" viewBox="0 0 1200 720" fill="none">
            <rect
              x="40"
              y="40"
              width="1120"
              height="640"
              rx="180"
              stroke="var(--stadium-grid-stroke)"
              strokeWidth="2.5"
            />
            <rect
              x="120"
              y="100"
              width="960"
              height="520"
              rx="130"
              stroke="var(--stadium-grid-stroke)"
              strokeWidth="2"
              strokeDasharray="10 10"
            />
            <line x1="600" y1="100" x2="600" y2="620" stroke="var(--stadium-grid-stroke)" strokeWidth="2" />
            <circle cx="600" cy="360" r="88" stroke="var(--stadium-grid-stroke)" strokeWidth="2" />
          </svg>
        </div>
      </div>

      <div className="about-pitch-layer">
        <div className="about-arena-box">
          <StadiumBall
            onGoalLeft={() => setScores((s) => ({ ...s, right: s.right + 1 }))}
            onGoalRight={() => setScores((s) => ({ ...s, left: s.left + 1 }))}
          />
        </div>
      </div>

      <div ref={infoBoxRef} className="about-info-box">
        <div className="about-info-grid">
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
            <div>
              <h2
                ref={headingRef}
                style={{
                  margin: 0,
                  fontFamily: 'var(--heading-font)',
                  fontWeight: 600,
                  fontSize: 'var(--headline-l)',
                  lineHeight: 0.85,
                  textTransform: 'uppercase',
                }}
              >
                {ABOUT_DATA.heading}
              </h2>
              <p
                style={{
                  margin: '10px 0 0',
                  fontFamily: 'var(--mono-font)',
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  color: 'var(--color-ink-muted)',
                }}
              >
                {ABOUT_DATA.badge}
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start' }}>
              <OutlineButton
                href="/#contact-form"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#contact-form', { focusSelector: '#contact-name' });
                }}
              >
                <span>Message Me</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </OutlineButton>
              <span
                style={{
                  fontFamily: 'var(--mono-font)',
                  fontSize: 12,
                  fontWeight: 700,
                  color: 'var(--color-ink-muted)',
                }}
              >
                {OWNER.origin}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 16 }}>
            {ABOUT_DATA.bioParagraphs.map((paragraph, i) => (
              <p key={i} style={{ margin: 0, fontSize: 'clamp(15px, 1.25vw, 18px)', lineHeight: 1.55 }}>
                {paragraph}
              </p>
            ))}
          </div>

          <div
            style={{
              borderLeft: '2px dashed var(--color-border-strong)',
              paddingLeft: 'clamp(14px, 2vw, 24px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 10,
            }}
          >
            <h3
              style={{
                margin: 0,
                fontFamily: 'var(--heading-font)',
                fontWeight: 700,
                fontSize: 28,
                lineHeight: 1,
                textTransform: 'uppercase',
              }}
            >
              Beyond Terminal
            </h3>
            <ul
              style={{
                margin: 0,
                padding: '0 0 0 18px',
                display: 'grid',
                gap: 8,
                fontSize: 14,
                lineHeight: 1.45,
              }}
            >
              {ABOUT_DATA.beyondTerminal.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="about-scoreboard-row">
          <div className="scoreboard-counters" aria-label="Stadium minigame score">
            <div className="scoreboard-cell">
              <span style={{ fontFamily: 'var(--mono-font)', fontSize: 10, opacity: 0.8 }}>HOME</span>
              <span style={{ fontFamily: 'var(--heading-font)', fontSize: 24, fontWeight: 700 }}>
                {String(scores.left).padStart(2, '0')}
              </span>
            </div>
            <span style={{ fontFamily: 'var(--mono-font)', fontWeight: 700, fontSize: 14 }}>:</span>
            <div className="scoreboard-cell">
              <span style={{ fontFamily: 'var(--mono-font)', fontSize: 10, opacity: 0.8 }}>AWAY</span>
              <span style={{ fontFamily: 'var(--heading-font)', fontSize: 24, fontWeight: 700 }}>
                {String(scores.right).padStart(2, '0')}
              </span>
            </div>
          </div>

          <div style={{ flex: 1, overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
            <AwardsTicker items={ABOUT_DATA.tickerItems} />
          </div>
        </div>
      </div>
    </section>
  );
};
