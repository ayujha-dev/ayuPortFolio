'use client';

import React, { useEffect, useRef } from 'react';
import { useTheme } from '@/context/ThemeContext';
import { ensureGsapRegistered, gsap, ScrollTrigger } from '@/lib/gsap';

export const GoldTogglePill: React.FC = () => {
  const { isGold, toggleTheme, markToggleOrigin } = useTheme();
  const btnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    ensureGsapRegistered();
    const btn = btnRef.current;
    const footer = document.getElementById('site-footer');
    if (!btn || !footer) return;

    const updatePosition = () => {
      const rect = footer.getBoundingClientRect();
      const liftY = Math.max(0, window.innerHeight - rect.top - 2);
      gsap.set(btn, { y: -liftY });
    };

    const st = ScrollTrigger.create({
      trigger: footer,
      start: 'top bottom',
      end: 'bottom bottom',
      refreshPriority: -2,
      onUpdate: updatePosition,
      onRefresh: updatePosition,
    });

    updatePosition();

    return () => {
      st.kill();
    };
  }, []);

  const handleClick = () => {
    if (btnRef.current) {
      const r = btnRef.current.getBoundingClientRect();
      markToggleOrigin(r.left + r.width * 0.5, r.top + r.height * 0.5);
    }
    toggleTheme();
  };

  return (
    <button
      ref={btnRef}
      type="button"
      className="gold-toggle-pill"
      aria-pressed={isGold}
      aria-label={isGold ? 'Switch back to Light Blue Normal theme' : 'Enable Obsidian Gold theme'}
      onClick={handleClick}
    >
      <span className="gold-toggle-label">GOLD</span>
      <span className="gold-toggle-track" aria-hidden="true">
        <span className="gold-toggle-thumb" />
      </span>
    </button>
  );
};
