'use client';

import React, { useEffect, useRef } from 'react';
import { ensureGsapRegistered, gsap } from '@/lib/gsap';
import { OWNER } from '@/data/portfolio';
import { OutlineButton } from '@/components/ui/OutlineButton';
import { ContactForm } from './ContactForm';
import { GuitarInteractive } from './GuitarInteractive';

export const ContactSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const curvePathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    ensureGsapRegistered();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const section = sectionRef.current;
    const curve = curvePathRef.current;
    if (!section || !curve) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        curve,
        { attr: { d: 'M0,120 Q720,0 1440,120 L1440,120 L0,120 Z' } },
        {
          attr: { d: 'M0,120 Q720,120 1440,120 L1440,120 L0,120 Z' },
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'top 35%',
            scrub: 0.7,
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="contact" className="contact-section" aria-label="Contact">
      <div style={{ width: '100%', overflow: 'hidden', lineHeight: 0 }} aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" style={{ width: '100%', height: 74, display: 'block' }}>
          <path
            ref={curvePathRef}
            d="M0,120 Q720,0 1440,120 L1440,120 L0,120 Z"
            fill="var(--hero-box-bg)"
            stroke="var(--color-border-strong)"
            strokeWidth="2.5"
          />
        </svg>
      </div>

      <div style={{ padding: 'clamp(28px, 4vw, 52px) var(--content-margin) 24px' }}>
        <h2
          style={{
            margin: 0,
            fontFamily: 'var(--heading-font)',
            fontWeight: 500,
            fontSize: 'var(--headline-xl)',
            lineHeight: 0.82,
            textTransform: 'uppercase',
          }}
        >
          LET&apos;S BUILD
        </h2>
        <p
          style={{
            margin: '10px 0 0',
            fontFamily: 'var(--mono-font)',
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: '0.05em',
            color: 'var(--color-ink-muted)',
          }}
        >
          DIRECT EMAIL, GITHUB REPOSITORIES, LINKEDIN OR A QUICK NOTE BELOW
        </p>
      </div>

      <div className="contact-grid">
        <ContactForm />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div
            style={{
              border: 'var(--border-width) solid var(--color-border-strong)',
              borderRadius: 'var(--radius-l)',
              background: 'var(--color-bg-elevated)',
              padding: 'clamp(20px, 2.6vw, 32px)',
              display: 'grid',
              gap: 14,
            }}
          >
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
              Direct Channels
            </h3>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.5, color: 'var(--color-ink)' }}>
              Open to hackathon teams, open-source UI collaborations, and frontend / browser AI engineering builds.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <OutlineButton href={`mailto:${OWNER.email}`}>
                <span>Email ({OWNER.email})</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </OutlineButton>

              <OutlineButton href={OWNER.linkedin} target="_blank" rel="noreferrer">
                <span>LinkedIn</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </OutlineButton>

              <OutlineButton href={OWNER.github} target="_blank" rel="noreferrer">
                <span>GitHub</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </OutlineButton>
            </div>
          </div>

          <div
            style={{
              border: 'var(--border-width) solid var(--color-border-strong)',
              borderRadius: 'var(--radius-l)',
              background: 'var(--color-bg-elevated)',
              padding: 'clamp(18px, 2.2vw, 28px)',
            }}
          >
            <GuitarInteractive />
          </div>
        </div>
      </div>
    </section>
  );
};
