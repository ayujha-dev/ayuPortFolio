'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import { ensureGsapRegistered, gsap } from '@/lib/gsap';
import { useLenis } from '@/context/LenisContext';
import { OWNER } from '@/data/portfolio';
import { OutlineButton } from '@/components/ui/OutlineButton';
import Lanyard from './Lanyard';
import {
  buildLanyardBackSvgUrl,
  buildLanyardFrontSvgUrl,
  buildLanyardStrapSvgUrl,
} from './lanyardArtwork';

export const HeroSection: React.FC = () => {
  const { scrollTo } = useLenis();
  const sectionRef = useRef<HTMLElement | null>(null);
  const lanyardWrapRef = useRef<HTMLDivElement | null>(null);

  const lanyardArt = useMemo(
    () => ({
      front: buildLanyardFrontSvgUrl(),
      back: buildLanyardBackSvgUrl(),
      strap: buildLanyardStrapSvgUrl(),
    }),
    []
  );

  useEffect(() => {
    ensureGsapRegistered();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const section = sectionRef.current;
    const lanyardEl = lanyardWrapRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-hero-line]', {
        yPercent: 105,
        duration: 0.78,
        stagger: 0.08,
        ease: 'power4.out',
        clearProps: 'transform',
      });

      gsap.from('[data-hero-enter]', {
        y: 18,
        opacity: 0,
        duration: 0.58,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      if (lanyardEl) {
        gsap.to(lanyardEl, {
          y: -68,
          opacity: 0.72,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.9,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="hero" className="hero-section" aria-label="Introduction">
      <div className="hero-left">
        <div className="masked-line-wrap">
          <h1 className="hero-hey-title" data-hero-line>
            HEY!
          </h1>
        </div>

        <div className="hero-bio-card interactive-surface" data-hero-enter>
          <div className="hero-bio-head">
            <div className="masked-line-wrap">
              <h2 className="hero-name" data-hero-line>
                {OWNER.name}
              </h2>
            </div>
            <span
              style={{
                fontFamily: 'var(--mono-font)',
                fontSize: '13px',
                fontWeight: 700,
                color: 'var(--color-accent-link)',
              }}
            >
              @{OWNER.handle}
            </span>
          </div>

          <p className="hero-role-meta">{OWNER.statusLine}</p>

          <p className="hero-copy">
            Self-taught since 8th grade, building calm, minimalist web experiences, browser AI
            inspection tools, and fast software stripped of clutter—alongside my team{' '}
            <strong>{OWNER.studio}</strong>.
          </p>
        </div>

        <div className="hero-actions-row" data-hero-enter>
          <OutlineButton
            href="/#work"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#work');
            }}
          >
            <span>View Work</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
              <path d="M12 5v14M6 13l6 6 6-6" />
            </svg>
          </OutlineButton>

          <OutlineButton href={OWNER.github} target="_blank" rel="noreferrer">
            <span>GitHub</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
              <path d="M7 17L17 7M9 7h8v8" />
            </svg>
          </OutlineButton>

          <OutlineButton
            href="/#contact-form"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#contact-form', { focusSelector: '#contact-name' });
            }}
          >
            <span>Get in Touch</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </OutlineButton>
        </div>
      </div>

      <div
        ref={lanyardWrapRef}
        className="hero-right hero-lanyard-stage interactive-surface"
        data-cursor="DRAG"
        data-hero-enter
      >
        <Lanyard
          frontImage={lanyardArt.front}
          backImage={lanyardArt.back}
          strapImage={lanyardArt.strap}
          anchor="right"
          finish="holographic"
          metal="silver"
          breeze={0.55}
          interactive
          intro
        />
      </div>
    </section>
  );
};
