'use client';

import React, { useEffect, useRef } from 'react';
import { ensureGsapRegistered, gsap } from '@/lib/gsap';
import { OWNER } from '@/data/portfolio';
import { OutlineButton } from '@/components/ui/OutlineButton';
import { PixelQuestionMark } from './PixelQuestionMark';

export const WorkSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    ensureGsapRegistered();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const section = sectionRef.current;
    const card = cardRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-work-line]', {
        yPercent: 105,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power4.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          once: true,
        },
      });

      if (card) {
        gsap.fromTo(
          card,
          { y: 24 },
          {
            y: -20,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="work" className="work-section" aria-label="Selected Work">
      <div className="work-header-row">
        <div>
          <div className="masked-line-wrap">
            <h2 data-work-line className="work-big-heading">
              WORK
            </h2>
          </div>
          <p
            style={{
              margin: '10px 0 0',
              fontFamily: 'var(--mono-font)',
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              color: 'var(--color-ink-muted)',
            }}
          >
            OPEN SOURCE REPOSITORIES &amp; ONE QUIET BUILD
          </p>
        </div>

        <OutlineButton href={OWNER.github} target="_blank" rel="noreferrer">
          <span>github.com/ayujha-dev</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
            <path d="M7 17L17 7M9 7h8v8" />
          </svg>
        </OutlineButton>
      </div>

      <article ref={cardRef} className="secret-teaser-card interactive-surface">
        <div className="secret-teaser-visual" aria-hidden="true">
          <img
            src="/media/secret-teaser.png"
            alt=""
            className="secret-teaser-img"
            loading="lazy"
          />
          <div className="secret-teaser-pixel-overlay">
            <PixelQuestionMark size={72} />
          </div>
        </div>

        <div className="secret-teaser-copy">
          <span className="secret-teaser-tag">PRIVATE REPOSITORY · IN PROGRESS</span>
          <h3 className="secret-teaser-title">SECRET Project ?</h3>
          <p className="secret-teaser-body">
            Currently under wraps while the core architecture settles. Explore all public builds,
            experiments, and open-source contributions directly on{' '}
            <a
              href={OWNER.github}
              target="_blank"
              rel="noreferrer"
              data-cursor="VIEW"
              className="secret-teaser-inline-link"
            >
              github.com/ayujha-dev
            </a>
            .
          </p>
          <div className="secret-teaser-actions">
            <OutlineButton href={OWNER.github} target="_blank" rel="noreferrer">
              <span>Explore on GitHub</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                <path d="M7 17L17 7M9 7h8v8" />
              </svg>
            </OutlineButton>
          </div>
        </div>
      </article>
    </section>
  );
};
