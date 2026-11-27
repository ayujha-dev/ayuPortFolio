'use client';

import React, { useEffect, useRef } from 'react';
import { ensureGsapRegistered, gsap, Draggable, InertiaPlugin } from '@/lib/gsap';
import { GlowSpotlightText } from '@/components/ui/GlowSpotlightText';

export interface AwardsTickerProps {
  items: string[];
}

export const AwardsTicker: React.FC<AwardsTickerProps> = ({ items }) => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    ensureGsapRegistered();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const track = trackRef.current;
    const wrapper = wrapperRef.current;
    if (!track || !wrapper) return;

    let disposed = false;
    let halfWidth = track.scrollWidth / 2;
    let x = 0;
    let speed = -0.65;
    let isDragging = false;

    const wrapX = (val: number) => {
      if (halfWidth <= 0) return val;
      let next = val % halfWidth;
      if (next > 0) next -= halfWidth;
      return next;
    };

    const drag = Draggable.create(track, {
      type: 'x',
      inertia: true,
      onDragStart: () => {
        isDragging = true;
      },
      onDrag: () => {
        x = wrapX(Number(gsap.getProperty(track, 'x')) || 0);
        const vx = InertiaPlugin.getVelocity(track, 'x') || 0;
        if (Math.abs(vx) > 20) {
          speed = Math.max(-2.2, Math.min(2.2, vx * 0.002));
        }
      },
      onThrowUpdate: () => {
        x = wrapX(Number(gsap.getProperty(track, 'x')) || 0);
      },
      onDragEnd: () => {
        if (!drag[0]?.isThrowing) isDragging = false;
      },
      onThrowComplete: () => {
        isDragging = false;
      },
    });

    const tick = () => {
      if (!isDragging && !drag[0]?.isThrowing && halfWidth > 0) {
        x = wrapX(x + speed);
        gsap.set(track, { x });
      }
    };

    gsap.ticker.add(tick);

    const refreshWidth = () => {
      if (!disposed) halfWidth = track.scrollWidth / 2;
    };
    const ro = new ResizeObserver(refreshWidth);
    ro.observe(track);
    document.fonts?.ready.then(refreshWidth);

    return () => {
      disposed = true;
      ro.disconnect();
      gsap.ticker.remove(tick);
      drag.forEach((d) => d.kill());
    };
  }, [items]);

  const doubled = [...items, ...items];

  return (
    <div ref={wrapperRef} className="awards-ticker" aria-label="Technical stack marquee">
      <div ref={trackRef} className="awards-ticker-track">
        {doubled.map((item, idx) => (
          <span key={`${item}-${idx}`} className="awards-ticker-item">
            <GlowSpotlightText>{item}</GlowSpotlightText>
          </span>
        ))}
      </div>
    </div>
  );
};
