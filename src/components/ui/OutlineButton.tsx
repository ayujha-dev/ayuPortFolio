'use client';

import React, { useEffect, useId, useRef, useState } from 'react';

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
        className={`outline-btn ${className}`.trim()}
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
      className={`outline-btn ${className}`.trim()}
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
