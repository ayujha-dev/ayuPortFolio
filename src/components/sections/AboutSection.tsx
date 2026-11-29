'use client';

import React, { useEffect, useRef } from 'react';
import { Compass, GraduationCap, MapPin } from 'lucide-react';
import { ensureGsapRegistered, gsap, SplitText } from '@/lib/gsap';
import { ABOUT_DATA, OWNER } from '@/data/portfolio';
import { DashedFrame } from '@/components/ui/DashedFrame';
import { ActionButton } from '@/components/ui/ActionButton';
import { AccentAsterisk } from '@/components/ui/AccentAsterisk';

export const AboutSection: React.FC = () => {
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

      const beyondItems = gsap.utils.toArray<HTMLElement>('[data-beyond-item]', section);
      if (beyondItems.length) {
        gsap.from(beyondItems, {
          x: -18,
          opacity: 0,
          duration: 0.55,
          stagger: 0.07,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
            once: true,
          },
        });
      }

      const bioParas = gsap.utils.toArray<HTMLElement>('[data-bio-para]', section);
      if (bioParas.length) {
        gsap.from(bioParas, {
          y: 22,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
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
      id="about"
      aria-label="About Ayush Kumar Jha"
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
              <GraduationCap size={14} strokeWidth={2} aria-hidden="true" />
              <span>{ABOUT_DATA.badge}</span>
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
              About<AccentAsterisk size="0.34em" className="ml-[0.06em] align-baseline" />
            </h2>
          </DashedFrame>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.5rem',
              padding: 'clamp(1.25rem, 2.5vw, 2.5rem)',
            }}
          >
            <p
              className="font-mono"
              style={{
                margin: 0,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.45rem',
                fontSize: '0.75rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--c-text-2)',
              }}
            >
              <MapPin size={14} strokeWidth={2} style={{ color: 'var(--c-accent)' }} aria-hidden="true" />
              <span>{OWNER.origin}</span>
            </p>

            <ActionButton
              text="Message me"
              href="/#contact"
              scrollTarget="#contact"
              focusSelector="#contact-name"
            />
          </div>
        </DashedFrame>

        <div className="grid-36-64">
          {/* Left: Beyond Terminal */}
          <DashedFrame
            sides={['bottom']}
            mdSides={['right']}
            style={{
              padding: 'clamp(1.25rem, 2.5vw, 2.5rem)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem',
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
              <Compass size={13} strokeWidth={2} aria-hidden="true" />
              <span>Beyond Terminal</span>
            </p>
            <ul
              style={{
                margin: 0,
                padding: 0,
                listStyle: 'none',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.85rem',
                fontSize: '0.9375rem',
                lineHeight: 1.55,
                color: 'var(--c-text-2)',
              }}
            >
              {ABOUT_DATA.beyondTerminal.map((item) => (
                <li
                  key={item}
                  data-beyond-item=""
                  style={{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start' }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '9999px',
                      backgroundColor: 'var(--c-accent)',
                      marginTop: '0.52rem',
                      flexShrink: 0,
                    }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </DashedFrame>

          {/* Right: Bio Paragraphs */}
          <div
            style={{
              padding: 'clamp(1.25rem, 2.5vw, 2.5rem)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: '1.35rem',
            }}
          >
            {ABOUT_DATA.bioParagraphs.map((paragraph, i) => (
              <p
                key={i}
                data-bio-para=""
                style={{
                  margin: 0,
                  fontSize: 'clamp(1rem, 1.3vw, 1.25rem)',
                  lineHeight: 1.6,
                  color: i === 0 ? 'var(--c-off-text)' : 'var(--c-text-2)',
                  fontWeight: i === 0 ? 500 : 400,
                }}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </DashedFrame>
      </div>
    </section>
  );
};
