'use client';

import React, { useEffect, useRef } from 'react';
import { ensureGsapRegistered, gsap } from '@/lib/gsap';
import { OWNER } from '@/data/portfolio';
import { AyjMonogram } from './AyjMonogram';

export const SiteFooter: React.FC = () => {
  const footerRef = useRef<HTMLElement | null>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    ensureGsapRegistered();
    const footer = footerRef.current;
    if (!footer) return;

    const letters = footer.querySelectorAll<SVGGElement>('[data-letter]');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(letters, { yPercent: 0 });
      return;
    }

    gsap.set(letters, { yPercent: 110 });

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !animatedRef.current) {
            animatedRef.current = true;
            gsap.to(letters, {
              yPercent: 0,
              duration: 0.6,
              stagger: 0.06,
              ease: 'power3.inOut',
            });
            io.disconnect();
          }
        }
      },
      { threshold: 0.2 },
    );

    io.observe(footer);
    return () => io.disconnect();
  }, []);

  return (
    <footer id="site-footer" ref={footerRef} className="site-footer">
      <AyjMonogram id="footer-ayj" height={58} />

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '12px 24px',
          fontFamily: 'var(--mono-font)',
          fontSize: '13px',
          fontWeight: 700,
        }}
      >
        <a href={`mailto:${OWNER.email}`} style={{ textDecoration: 'underline', textUnderlineOffset: '4px' }}>
          {OWNER.email}
        </a>
        <a href={OWNER.github} target="_blank" rel="noreferrer" style={{ textDecoration: 'underline', textUnderlineOffset: '4px' }}>
          GITHUB / {OWNER.handle}
        </a>
        <a href={OWNER.linkedin} target="_blank" rel="noreferrer" style={{ textDecoration: 'underline', textUnderlineOffset: '4px' }}>
          LINKEDIN
        </a>
      </div>

      <p
        style={{
          margin: 0,
          fontFamily: 'var(--mono-font)',
          fontSize: '12px',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          opacity: 0.85,
        }}
      >
        © 2026 {OWNER.name.toUpperCase()} · BUILT WITH {OWNER.studio}
      </p>
    </footer>
  );
};
