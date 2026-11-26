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

    const halfWidth = track.scrollWidth / 2;
    if (halfWidth <= 0) return;

    let x = 0;
    let speed = -0.65;
    let isDragging = false;

    const tick = () => {
      if (!isDragging) {
        x += speed;
        if (x <= -halfWidth) x += halfWidth;
        if (x > 0) x -= halfWidth;
        gsap.set(track, { x });
      }
    };

    gsap.ticker.add(tick);

    const drag = Draggable.create(track, {
      type: 'x',
      inertia: true,
      onDragStart: () => {
        isDragging = true;
      },
      onDrag: () => {
        x = Number(gsap.getProperty(track, 'x')) || 0;
        const vx = InertiaPlugin.getVelocity(track, 'x') || 0;
        if (Math.abs(vx) > 20) {
          speed = Math.max(-2.2, Math.min(2.2, vx * 0.002));
        }
      },
      onDragEnd: () => {
        isDragging = false;
      },
    });

    return () => {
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
