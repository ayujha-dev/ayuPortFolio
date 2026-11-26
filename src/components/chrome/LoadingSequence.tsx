'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ensureGsapRegistered, gsap } from '@/lib/gsap';
import { AyjMonogram } from './AyjMonogram';

export const LoadingSequence: React.FC = () => {
  const [done, setDone] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    ensureGsapRegistered();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDone(true);
      return;
    }

    const root = rootRef.current;
    if (!root) return;

    const letters = root.querySelectorAll<SVGGElement>('[data-letter]');
    gsap.set(letters, { yPercent: 110 });

    const tl = gsap.timeline({
      onComplete: () => setDone(true),
    });

    tl.to(letters, {
      yPercent: 0,
      duration: 0.6,
      stagger: 0.06,
      ease: 'power3.inOut',
    })
      .to({}, { duration: 0.14 })
      .to(root, {
        yPercent: -100,
        duration: 0.55,
        ease: 'power3.inOut',
      });

    return () => {
      tl.kill();
    };
  }, []);

  if (done) return null;

  return (
    <div ref={rootRef} className="preloader-curtain" aria-hidden="true">
      <AyjMonogram id="preloader-ayj" height={64} />
    </div>
  );
};
