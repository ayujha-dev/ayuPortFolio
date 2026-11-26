'use client';

import React, { useEffect, useRef } from 'react';
import { ensureGsapRegistered, gsap } from '@/lib/gsap';
import { useTheme } from '@/context/ThemeContext';
import { useLenis } from '@/context/LenisContext';
import { OWNER } from '@/data/portfolio';
import { OutlineButton } from '@/components/ui/OutlineButton';
import ProfileCard from './ProfileCard';

export const HeroSection: React.FC = () => {
  const { theme } = useTheme();
  const { scrollTo } = useLenis();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    ensureGsapRegistered();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-hero-enter]', {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="hero" className="hero-section" aria-label="Introduction">
      <div className="hero-left">
        <h1 className="hero-hey-title" data-hero-enter>
          HEY!
        </h1>

        <div className="hero-bio-card" data-hero-enter>
          <div className="hero-bio-head">
            <h2 className="hero-name">{OWNER.name}</h2>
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

      <div className="hero-right" data-hero-enter>
        <ProfileCard
          avatarUrl="/portrait/ay-portrait.svg"
          miniAvatarUrl="/portrait/ay-portrait.svg"
          priority
          siteTheme={theme}
          name={OWNER.name}
          title={OWNER.title}
          handle={OWNER.handle}
          status="Available · Pune"
          statusColor={theme === 'gold' ? '#FFAE00' : '#16A34A'}
          contactText="Get in Touch"
          onContactClick={() => scrollTo('#contact-form', { focusSelector: '#contact-name' })}
        />
      </div>
    </section>
  );
};
