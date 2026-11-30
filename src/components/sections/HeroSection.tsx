'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ensureGsapRegistered, gsap } from '@/lib/gsap';
import { OWNER } from '@/data/portfolio';
import { PROFILE_CARD_DATA } from '@/data/profileCardData';
import { useLenis } from '@/context/LenisContext';
import { AccentAsterisk } from '@/components/ui/AccentAsterisk';
import { ActionButton } from '@/components/ui/ActionButton';
import { ProfileCard } from '@/components/ui/ProfileCard';

export const HeroSection: React.FC = () => {
  const [istTime, setIstTime] = useState('--:--:--');
  const sectionRef = useRef<HTMLElement | null>(null);
  const heroCopyRef = useRef<HTMLDivElement | null>(null);
  const asteriskWrapRef = useRef<HTMLSpanElement | null>(null);
  const { scrollTo } = useLenis();

  useEffect(() => {
    const updateClock = () => {
      try {
        setIstTime(
          new Date().toLocaleTimeString('en-GB', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            timeZone: 'Asia/Kolkata',
            hour12: false,
          }),
        );
      } catch {
        setIstTime('--:--:--');
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    ensureGsapRegistered();
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-hero-reveal]', {
        yPercent: 105,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
      });

      // Roll the Hero star upward and fade it out right after it passes the Name (well before top bar)
      if (asteriskWrapRef.current) {
        const starTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom 62%',
            scrub: 0.35,
          },
        });
        starTl
          .to(
            asteriskWrapRef.current,
            {
              y: () => -Math.round(window.innerHeight * 0.2),
              rotation: 240,
              scale: 1.24,
              duration: 0.65,
              ease: 'power2.out',
            },
            0,
          )
          .to(
            asteriskWrapRef.current,
            {
              opacity: 0,
              scale: 0.8,
              duration: 0.34,
              ease: 'power2.in',
            },
            0.3,
          );
      }

      if (heroCopyRef.current) {
        gsap.to(heroCopyRef.current, {
          y: -36,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Introduction"
      className="hero-section"
    >
      {/* Top Metadata Strip */}
      <div
        className="site-wrap site-gutter"
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          fontFamily: 'var(--font-mono), ui-monospace, monospace',
          fontSize: '11px',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: 'var(--c-text-ghost)',
        }}
      >
        <span>{OWNER.title}</span>

        <span className="hidden md:inline">
          PUNE <span style={{ color: 'var(--c-text-2)', fontVariantNumeric: 'tabular-nums' }}>{istTime}</span> IST
        </span>

        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
          <span className="status-dot-wrap">
            <span className="status-dot-ping" />
            <span className="status-dot-core" />
          </span>
          <span>
            Available <span className="hidden md:inline">· Pune</span>
          </span>
        </span>
      </div>

      {/* Asymmetric Split Hero: Headline + Intro on Left, 3D Flip ProfileCard on Right */}
      <div className="site-wrap site-gutter hero-split">
        <div
          ref={heroCopyRef}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 'clamp(1rem, 2.2vh, 1.6rem)',
            minWidth: 0,
          }}
        >
          <div
            className="glass-panel"
            data-hero-reveal=""
            style={{
              maxWidth: '30rem',
              padding: 'clamp(1rem, 2vw, 1.35rem)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.9rem',
            }}
          >
            <p
              style={{
                margin: 0,
                fontSize: 'clamp(0.9375rem, 1.1vw, 1.0625rem)',
                lineHeight: 1.6,
                color: 'var(--c-text-2)',
              }}
            >
              1st-Year B.Tech CSE (AI) student at NST ADYPU Pune building lightweight software and
              utilities, designing minimalist Frontends and participating in Hackathons alongside my
              team <strong style={{ color: 'var(--c-text)', fontWeight: 600 }}>{OWNER.studio}</strong>
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
              <ActionButton
                text="Explore work"
                href="/#work"
                scrollTarget="#work"
                accent
                badge
              />
              <ActionButton text="GitHub" href={OWNER.github} external brand="github" />
            </div>
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: 'clamp(3.25rem, 10.2vw, 10.6rem)',
              lineHeight: 0.84,
              fontWeight: 700,
              letterSpacing: '-0.03em',
              color: 'var(--c-text)',
            }}
          >
            <span style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.06em' }}>
              <span data-hero-reveal="" style={{ display: 'block' }}>
                Ayush
              </span>
            </span>
            <span
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                paddingBottom: '0.06em',
              }}
            >
              <span data-hero-reveal="" style={{ display: 'inline-block' }}>
                Jha
              </span>
              <span
                ref={asteriskWrapRef}
                style={{
                  display: 'inline-flex',
                  marginTop: '0.06em',
                  marginLeft: '0.05em',
                  transformOrigin: 'center center',
                  willChange: 'transform',
                }}
              >
                <AccentAsterisk size="0.32em" />
              </span>
            </span>
          </h1>
        </div>

        <div className="hero-card-col" data-hero-reveal="">
          <ProfileCard
            data={PROFILE_CARD_DATA}
            onContactClick={() => scrollTo('#contact', { focusSelector: '#contact-name' })}
          />
        </div>
      </div>
    </section>
  );
};
