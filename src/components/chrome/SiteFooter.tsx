'use client';

import React from 'react';
import { OWNER } from '@/data/portfolio';
import { DashedFrame } from '@/components/ui/DashedFrame';
import { UnderlineLink } from '@/components/ui/UnderlineLink';

export const SiteFooter: React.FC = () => {
  return (
    <footer
      id="site-footer"
      className="site-gutter"
      style={{
        position: 'relative',
        width: '100%',
        overflow: 'hidden',
        color: 'var(--c-text)',
      }}
    >
      <DashedFrame sides={['left', 'right']} className="site-wrap">
        {/* Top Row: CTA + Navigation Columns (Frosted Glass) */}
        <DashedFrame
          sides={['top', 'bottom']}
          className="glass-panel"
          style={{
            padding: 'clamp(2.5rem, 5vw, 4rem) clamp(1.25rem, 3vw, 2.5rem) 2rem',
            borderLeft: 'none',
            borderRight: 'none',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: '2.5rem',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <p
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-mono), ui-monospace, monospace',
                  fontSize: '0.75rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--c-text-ghost)',
                }}
              >
                Got a project or hackathon build?
              </p>
              <UnderlineLink
                text="Let's build together"
                href={`mailto:${OWNER.email}`}
                className="font-display"
                style={{
                  fontSize: 'clamp(1.75rem, 4vw, 3.25rem)',
                  fontWeight: 700,
                  lineHeight: 1.15,
                  color: 'var(--c-text)',
                }}
              />
            </div>

            <div style={{ display: 'flex', gap: 'clamp(2rem, 5vw, 4rem)', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <p
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-mono), ui-monospace, monospace',
                    fontSize: '0.75rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'var(--c-text-ghost)',
                  }}
                >
                  Navigate
                </p>
                <UnderlineLink text="Home" href="/" style={{ fontSize: '0.875rem', color: 'var(--c-text-2)' }} />
                <UnderlineLink text="Works" href="/works" style={{ fontSize: '0.875rem', color: 'var(--c-text-2)' }} />
                <UnderlineLink text="Lab" href="/lab" style={{ fontSize: '0.875rem', color: 'var(--c-text-2)' }} />
                <UnderlineLink text="About" href="/#about" style={{ fontSize: '0.875rem', color: 'var(--c-text-2)' }} />
                <UnderlineLink text="Contact" href="/#contact" style={{ fontSize: '0.875rem', color: 'var(--c-text-2)' }} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <p
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-mono), ui-monospace, monospace',
                    fontSize: '0.75rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'var(--c-text-ghost)',
                  }}
                >
                  Connect
                </p>
                <UnderlineLink
                  text="Email"
                  href={`mailto:${OWNER.email}`}
                  style={{ fontSize: '0.875rem', color: 'var(--c-text-2)' }}
                />
                <UnderlineLink
                  text="GitHub"
                  href={OWNER.github}
                  external
                  style={{ fontSize: '0.875rem', color: 'var(--c-text-2)' }}
                />
                <UnderlineLink
                  text="LinkedIn"
                  href={OWNER.linkedin}
                  external
                  style={{ fontSize: '0.875rem', color: 'var(--c-text-2)' }}
                />
              </div>
            </div>
          </div>
        </DashedFrame>

        {/* Middle Stage: Transparent window where UnifiedParticleField reconstructs into </> */}
        <DashedFrame
          sides={['bottom']}
          style={{
            position: 'relative',
            height: 'clamp(260px, 36vh, 400px)',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            paddingBottom: '1rem',
            pointerEvents: 'none',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono), ui-monospace, monospace',
              fontSize: '10px',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--c-text-dim)',
            }}
          >
            &lt;/&gt; // END OF BUFFER
          </span>
        </DashedFrame>

        {/* Bottom Row: Copyright & Handle */}
        <DashedFrame
          sides={['bottom']}
          className="glass-panel"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            padding: '1.25rem clamp(1.25rem, 3vw, 2.5rem)',
            borderLeft: 'none',
            borderRight: 'none',
          }}
        >
          <p
            style={{
              margin: 0,
              fontFamily: 'var(--font-mono), ui-monospace, monospace',
              fontSize: '0.75rem',
              color: 'var(--c-text-2)',
              letterSpacing: '0.06em',
            }}
          >
            © 2026 {OWNER.name} · Built with {OWNER.studio}
          </p>

          <UnderlineLink
            text={`GitHub / ${OWNER.handle}`}
            href={OWNER.github}
            external
            className="font-mono"
            style={{ fontSize: '0.75rem', color: 'var(--c-text-2)' }}
          />
        </DashedFrame>
      </DashedFrame>
    </footer>
  );
};
