'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ensureGsapRegistered, gsap, ScrollTrigger } from '@/lib/gsap';
import { ActionButton } from '@/components/ui/ActionButton';

export interface ActiveSectionMeta {
  id: string;
  label: string;
  subtitle: string;
  ctaText: string;
  ctaHref: string;
  scrollTarget?: string;
}

const SECTION_META: ActiveSectionMeta[] = [
  {
    id: 'work',
    label: 'WORK',
    subtitle: 'CURATED BUILDS, BL4NK UTILITIES & CLIENT-SIDE AI',
    ctaText: 'All works',
    ctaHref: '/works',
  },
  {
    id: 'lab-preview',
    label: 'LAB',
    subtitle: 'BROWSER AI, VECTOR PROJECTION & FFMPEG PIPELINES',
    ctaText: 'Open the lab',
    ctaHref: '/lab',
  },
  {
    id: 'about',
    label: 'ABOUT',
    subtitle: 'NST · ADYPU PUNE · BEYOND TERMINAL',
    ctaText: 'Message me',
    ctaHref: '/#contact',
    scrollTarget: '#contact',
  },
  {
    id: 'stack',
    label: 'SKILLS',
    subtitle: 'LANGUAGES, FRAMEWORKS & APPLIED SYSTEMS',
    ctaText: 'Explore lab',
    ctaHref: '/lab',
  },
  {
    id: 'contact',
    label: "LET'S BUILD",
    subtitle: 'DIRECT EMAIL, GITHUB & COLLABORATIONS',
    ctaText: 'Send note',
    ctaHref: '/#contact-form',
    scrollTarget: '#contact-form',
  },
];

// Monotonic 2880px-wide wave paths (strictly y >= 0, zero self-intersection)
const WIDE_WAVE_BACK =
  'M0,0 L2880,0 L2880,190 C2640,245 2400,130 2160,185 C1920,240 1680,135 1440,190 C1200,245 960,130 720,185 C480,240 240,135 0,190 Z';
const WIDE_WAVE_MID =
  'M0,0 L2880,0 L2880,175 C2680,120 2460,235 2220,170 C1980,105 1740,225 1440,165 C1240,115 1020,235 780,170 C540,105 300,225 0,165 Z';
const WIDE_WAVE_FRONT =
  'M0,0 L2880,0 L2880,150 C2640,210 2420,95 2160,155 C1900,215 1680,95 1440,150 C1200,210 980,95 720,155 C460,215 240,95 0,150 Z';

export const SectionWaveBanner: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('work');
  const [bannerVisible, setBannerVisible] = useState(false);
  const [inFooter, setInFooter] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);

  const curtainRef = useRef<HTMLDivElement | null>(null);
  const curtainBackRef = useRef<SVGSVGElement | null>(null);
  const curtainMidRef = useRef<SVGSVGElement | null>(null);
  const curtainFrontRef = useRef<SVGSVGElement | null>(null);

  const skirtBackRef = useRef<SVGSVGElement | null>(null);
  const skirtMidRef = useRef<SVGSVGElement | null>(null);
  const skirtFrontRef = useRef<SVGSVGElement | null>(null);
  const labelRef = useRef<HTMLHeadingElement | null>(null);

  // Listen to SiteHeader visibility without pushing the sticky banner down
  useEffect(() => {
    const onVis = (e: Event) => {
      const detail = (e as CustomEvent<boolean>).detail;
      setHeaderVisible(Boolean(detail));
    };
    window.addEventListener('ayj:header-visibility', onVis);
    return () => window.removeEventListener('ayj:header-visibility', onVis);
  }, []);

  // 1) Half-screen (50vh) GPU-composited crashing waves right after Hero star fades out
  useEffect(() => {
    ensureGsapRegistered();
    const hero = document.getElementById('hero');
    const curtain = curtainRef.current;
    const cBack = curtainBackRef.current;
    const cMid = curtainMidRef.current;
    const cFront = curtainFrontRef.current;
    if (!hero || !curtain || !cBack || !cMid || !cFront) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.set(curtain, { yPercent: -102, opacity: 0 });
      gsap.set([cBack, cMid, cFront], { xPercent: 0, scaleY: 1, transformOrigin: 'top center' });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.4,
          onUpdate: (self) => {
            setBannerVisible(self.progress > 0.72);
          },
        },
      });

      // 0.00 -> 0.25: Hold while Hero star rolls past Name & fades out
      tl.to({}, { duration: 0.25 }, 0);

      // 0.25 -> 0.58: Flood top 50vh with 3-layer waves rolling horizontally via GPU transform
      tl.to(curtain, { yPercent: 0, opacity: 1, duration: 0.3, ease: 'power3.out' }, 0.25);
      tl.to(cBack, { xPercent: -14, duration: 0.65, ease: 'none' }, 0.25);
      tl.to(cMid, { xPercent: -24, duration: 0.65, ease: 'none' }, 0.25);
      tl.to(cFront, { xPercent: -36, duration: 0.65, ease: 'none' }, 0.25);

      // 0.58 -> 0.88: Smoothly flatten wave amplitude into slim slanted header & cross-fade
      tl.to([cBack, cMid, cFront], { scaleY: 0.16, duration: 0.28, ease: 'power2.inOut' }, 0.58);
      tl.to(curtain, { opacity: 0, duration: 0.16, ease: 'power2.out' }, 0.82);
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      const st = ScrollTrigger.create({
        trigger: hero,
        start: 'bottom 40%',
        onEnter: () => setBannerVisible(true),
        onLeaveBack: () => setBannerVisible(false),
      });
      return () => st.kill();
    });

    return () => mm.revert();
  }, []);

  // 2) Continuously animate the slim sticky wave skirt layers as user scrolls down the page
  useEffect(() => {
    ensureGsapRegistered();
    const sBack = skirtBackRef.current;
    const sMid = skirtMidRef.current;
    const sFront = skirtFrontRef.current;
    if (!sBack || !sMid || !sFront) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const st = {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.35,
      };
      gsap.fromTo(sBack, { xPercent: 0 }, { xPercent: -22, ease: 'none', scrollTrigger: st });
      gsap.fromTo(sMid, { xPercent: 0 }, { xPercent: -34, ease: 'none', scrollTrigger: st });
      gsap.fromTo(sFront, { xPercent: 0 }, { xPercent: -46, ease: 'none', scrollTrigger: st });
    });

    return () => mm.revert();
  }, []);

  // 3) Dynamic section label tracking: WORK -> LAB -> ABOUT -> SKILLS -> LET'S BUILD
  useEffect(() => {
    ensureGsapRegistered();
    const triggers: ScrollTrigger[] = [];

    SECTION_META.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (!el) return;
      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top 50%',
        end: 'bottom 50%',
        onEnter: () => setActiveId(sec.id),
        onEnterBack: () => setActiveId(sec.id),
      });
      triggers.push(st);
    });

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, []);

  // 4) Hide cleanly when #site-footer takes over
  useEffect(() => {
    const footer = document.getElementById('site-footer');
    if (!footer) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInFooter(entry.isIntersecting);
        }
      },
      { rootMargin: '0px 0px -70% 0px', threshold: 0 },
    );
    io.observe(footer);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = labelRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.fromTo(
      el,
      { yPercent: 55, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.28, ease: 'expo.out', clearProps: 'transform,opacity' },
    );
  }, [activeId]);

  const current = SECTION_META.find((s) => s.id === activeId) ?? SECTION_META[0];
  // Never shift downward when SiteHeader appears — cleanly yield at top: 0 instead
  const showSticky = bannerVisible && !inFooter && !headerVisible;

  return (
    <>
      {/* Half-Screen (50vh) GPU-Composited Crashing Orange Waves Curtain */}
      <div
        ref={curtainRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '50vh',
          zIndex: 28,
          pointerEvents: 'none',
          overflow: 'hidden',
          opacity: 0,
          willChange: 'transform, opacity',
        }}
      >
        <svg
          ref={curtainBackRef}
          viewBox="0 0 2880 260"
          preserveAspectRatio="none"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '200%',
            height: '100%',
            willChange: 'transform',
          }}
        >
          <path d={WIDE_WAVE_BACK} fill="rgba(255, 90, 31, 0.30)" />
        </svg>
        <svg
          ref={curtainMidRef}
          viewBox="0 0 2880 260"
          preserveAspectRatio="none"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '200%',
            height: '92%',
            willChange: 'transform',
          }}
        >
          <path d={WIDE_WAVE_MID} fill="rgba(224, 72, 18, 0.56)" />
        </svg>
        <svg
          ref={curtainFrontRef}
          viewBox="0 0 2880 260"
          preserveAspectRatio="none"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '200%',
            height: '82%',
            willChange: 'transform',
          }}
        >
          <path d={WIDE_WAVE_FRONT} fill="#FF5A1F" />
        </svg>
      </div>

      {/* Slim Sticky Top Section Band pinned at top: 0 (zero vertical shift or gap) */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 32,
          pointerEvents: showSticky ? 'auto' : 'none',
          opacity: showSticky ? 1 : 0,
          transform: `translate3d(0, ${showSticky ? '0px' : '-10px'}, 0)`,
          transition: 'opacity 0.24s var(--ease-out-expo), transform 0.24s var(--ease-out-expo)',
          willChange: 'transform, opacity',
        }}
      >
        <div
          style={{
            backgroundColor: '#FF5A1F',
            paddingTop: '0.5rem',
            paddingBottom: '0.45rem',
          }}
        >
          <div
            className="site-wrap site-gutter"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.9rem', overflow: 'hidden' }}>
              <h2
                ref={labelRef}
                className="font-display"
                style={{
                  margin: 0,
                  fontSize: 'clamp(1.2rem, 2.2vw, 1.6rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.03em',
                  lineHeight: 1,
                  color: '#F5F5F7',
                  whiteSpace: 'nowrap',
                }}
              >
                {current.label}
              </h2>
              <span
                className="font-mono hidden md:inline"
                style={{
                  fontSize: '10px',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'rgba(245, 245, 247, 0.92)',
                }}
              >
                // {current.subtitle}
              </span>
            </div>

            <ActionButton
              text={current.ctaText}
              href={current.ctaHref}
              scrollTarget={current.scrollTarget}
              style={{
                minHeight: '36px',
                padding: '0.3rem 0.85rem',
                fontSize: '11px',
                borderColor: 'rgba(245, 245, 247, 0.45)',
                backgroundColor: 'rgba(13, 13, 15, 0.24)',
                color: '#F5F5F7',
              }}
            />
          </div>
        </div>

        {/* Continuous Scroll-Animated Multi-Layer Slanted Wave Skirt */}
        <div
          aria-hidden="true"
          style={{
            position: 'relative',
            width: '100%',
            height: '28px',
            marginTop: '-1px',
            overflow: 'hidden',
            clipPath: 'polygon(0 0, 100% 0, 100% 44%, 0 100%)',
          }}
        >
          <svg
            ref={skirtBackRef}
            viewBox="0 0 2880 260"
            preserveAspectRatio="none"
            style={{ position: 'absolute', top: 0, left: 0, width: '200%', height: '100%', willChange: 'transform' }}
          >
            <path d={WIDE_WAVE_BACK} fill="rgba(255, 90, 31, 0.32)" />
          </svg>
          <svg
            ref={skirtMidRef}
            viewBox="0 0 2880 260"
            preserveAspectRatio="none"
            style={{ position: 'absolute', top: 0, left: 0, width: '200%', height: '90%', willChange: 'transform' }}
          >
            <path d={WIDE_WAVE_MID} fill="rgba(224, 72, 18, 0.62)" />
          </svg>
          <svg
            ref={skirtFrontRef}
            viewBox="0 0 2880 260"
            preserveAspectRatio="none"
            style={{ position: 'absolute', top: 0, left: 0, width: '200%', height: '82%', willChange: 'transform' }}
          >
            <path d={WIDE_WAVE_FRONT} fill="#FF5A1F" />
          </svg>
        </div>
      </div>
    </>
  );
};
