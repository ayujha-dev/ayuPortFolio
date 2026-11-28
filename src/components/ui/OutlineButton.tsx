'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { ensureGsapRegistered, gsap } from '@/lib/gsap';

interface OutlineButtonProps {
  children: React.ReactNode;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: (e: React.MouseEvent) => void;
  className?: string;
  ariaLabel?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

export const OutlineButton: React.FC<OutlineButtonProps> = ({
  children,
  href,
  target,
  rel,
  onClick,
  className = '',
  ariaLabel,
  type = 'button',
  disabled = false,
}) => {
  const uid = useId();
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const [activeRing, setActiveRing] = useState(false);
  const [perimeter, setPerimeter] = useState(420);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        setPerimeter(Math.ceil((r.width + r.height) * 2));
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || disabled) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    ensureGsapRegistered();
    const ctx = gsap.context(() => {
      const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });

      const onMove = (e: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
        const relY = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
        xTo(relX * 10);
        yTo(relY * 8);
      };

      const onLeave = () => {
        xTo(0);
        yTo(0);
      };

      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerleave', onLeave);
      return () => {
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerleave', onLeave);
      };
    }, el);

    return () => ctx.revert();
  }, [disabled]);

  const inner = (
    <>
      <svg className="outline-btn-svg" aria-hidden="true">
        <rect
          key={uid}
          x="1"
          y="1"
          width="calc(100% - 2px)"
          height="calc(100% - 2px)"
          rx="22"
          ry="22"
          className="outline-btn-rect"
          strokeDasharray={perimeter}
          strokeDashoffset={activeRing ? 0 : 14}
        />
      </svg>
      <span style={{ position: 'relative', zIndex: 1, display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        data-cursor="VIEW"
        className={`outline-btn interactive-surface ${className}`.trim()}
        onMouseEnter={() => setActiveRing(true)}
        onMouseLeave={() => setActiveRing(false)}
        onFocus={() => setActiveRing(true)}
        onBlur={() => setActiveRing(false)}
        onClick={onClick}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`outline-btn interactive-surface ${className}`.trim()}
      onMouseEnter={() => setActiveRing(true)}
      onMouseLeave={() => setActiveRing(false)}
      onFocus={() => setActiveRing(true)}
      onBlur={() => setActiveRing(false)}
      onClick={onClick}
    >
      {inner}
    </button>
  );
};
