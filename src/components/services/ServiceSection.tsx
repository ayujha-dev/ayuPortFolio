'use client';

import React, { useEffect, useRef } from 'react';
import { ensureGsapRegistered, gsap, MorphSVGPlugin, SplitText } from '@/lib/gsap';
import { STACK_AND_CRAFT } from '@/data/portfolio';
import { OutlineButton } from '@/components/ui/OutlineButton';
import { useLenis } from '@/context/LenisContext';
import { ServiceCardScroller } from './ServiceCardScroller';

const WAVE_SHAPES = [
  {
    start: 'M0,160 Q360,90 720,160 T1440,160 L1440,420 L0,420 Z',
    end: 'M0,130 Q360,220 720,130 T1440,130 L1440,420 L0,420 Z',
  },
  {
    start: 'M0,210 Q360,260 720,200 T1440,210 L1440,420 L0,420 Z',
    end: 'M0,180 Q360,120 720,220 T1440,180 L1440,420 L0,420 Z',
  },
  {
    start: 'M0,255 Q360,195 720,255 T1440,240 L1440,420 L0,420 Z',
    end: 'M0,275 Q360,330 720,245 T1440,280 L1440,420 L0,420 Z',
  },
  {
    start: 'M0,305 Q360,350 720,295 T1440,315 L1440,420 L0,420 Z',
    end: 'M0,290 Q360,240 720,335 T1440,295 L1440,420 L0,420 Z',
  },
  {
    start: 'M0,355 Q360,315 720,355 T1440,340 L1440,420 L0,420 Z',
    end: 'M0,340 Q360,385 720,330 T1440,365 L1440,420 L0,420 Z',
  },
];

export const ServiceSection: React.FC = () => {
  const { scrollTo } = useLenis();
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const waveRefs = useRef<Array<SVGPathElement | null>>([]);

  useEffect(() => {
    ensureGsapRegistered();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const section = sectionRef.current;
    const heading = headingRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      waveRefs.current.forEach((pathEl, idx) => {
        if (!pathEl) return;
        const target = WAVE_SHAPES[idx]?.end;
        if (!target) return;
        gsap.to(pathEl, {
          morphSVG: target,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8 + idx * 0.12,
          },
        });
      });

      if (heading) {
        const split = SplitText.create(heading, { type: 'words,chars' });
        gsap.from(split.chars, {
          yPercent: 105,
          opacity: 0,
          stagger: 0.018,
          duration: 0.55,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: heading,
            start: 'top 84%',
            once: true,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  void MorphSVGPlugin;

  return (
    <section ref={sectionRef} id="stack" className="services-section" aria-label="Stack and Craft">
      <svg
        className="services-waves-svg"
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {WAVE_SHAPES.map((w, idx) => (
          <path
            key={idx}
            ref={(el) => {
              waveRefs.current[idx] = el;
            }}
            d={w.start}
            fill="var(--hero-box-bg)"
            stroke="var(--stadium-grid-stroke)"
            strokeWidth={1.6}
            opacity={0.45 + idx * 0.1}
          />
        ))}
      </svg>

      <div className="services-header">
        <div>
          <h2 ref={headingRef} className="services-heading">
            STACK &amp; CRAFT
          </h2>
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
            TOOLS, FRAMEWORKS &amp; OBSESSIONS HANGING ON THE WIRE
          </p>
        </div>

        <OutlineButton
          href="/#contact-form"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('#contact-form', { focusSelector: '#contact-name' });
          }}
        >
          <span>Start a Build Together</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </OutlineButton>
      </div>

      <ServiceCardScroller items={STACK_AND_CRAFT} />
    </section>
  );
};
