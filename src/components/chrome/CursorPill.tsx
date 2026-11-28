'use client';

import { useEffect, useRef, useState } from 'react';
import { ensureGsapRegistered, gsap } from '@/lib/gsap';

export function CursorPill() {
  const pillRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>('');
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setEnabled(finePointer.matches && !reduced.matches);
    sync();
    finePointer.addEventListener('change', sync);
    reduced.addEventListener('change', sync);
    return () => {
      finePointer.removeEventListener('change', sync);
      reduced.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    const pill = pillRef.current;
    if (!enabled || !pill) return;

    ensureGsapRegistered();
    let xTo: ((v: number) => void) | null = null;
    let yTo: ((v: number) => void) | null = null;

    const ctx = gsap.context(() => {
      gsap.set(pill, { xPercent: -50, yPercent: -135 });
      xTo = gsap.quickTo(pill, 'x', { duration: 0.18, ease: 'power3.out' });
      yTo = gsap.quickTo(pill, 'y', { duration: 0.18, ease: 'power3.out' });
    }, pill);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      xTo?.(e.clientX);
      yTo?.(e.clientY);

      const target = e.target as Element | null;
      const cursorEl = target?.closest('[data-cursor]');
      const explicit = cursorEl?.getAttribute('data-cursor');
      if (explicit) {
        setLabel(explicit);
        return;
      }
      if (target?.closest('a[href]')) {
        setLabel('VIEW');
        return;
      }
      setLabel('');
    };

    const onLeave = () => setLabel('');

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onLeave, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      ctx.revert();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onLeave);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={pillRef}
      className={`cursor-pill ${label ? 'is-visible' : ''}`}
      aria-hidden="true"
    >
      {label}
    </div>
  );
}
