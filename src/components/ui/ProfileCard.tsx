'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Cpu,
  Footprints,
  Gauge,
  RotateCcw,
  RotateCw,
  Tv,
} from 'lucide-react';
import type { ProfileCardConfig, ProfileTraitIcon } from '@/data/profileCardData';
import './ProfileCard.css';

interface ProfileCardProps {
  data: ProfileCardConfig;
  onContactClick: () => void;
  className?: string;
}

const TRAIT_ICON_MAP: Record<ProfileTraitIcon, React.ReactNode> = {
  footprints: <Footprints size={13} strokeWidth={2} aria-hidden="true" />,
  book: <BookOpen size={13} strokeWidth={2} aria-hidden="true" />,
  tv: <Tv size={13} strokeWidth={2} aria-hidden="true" />,
  cpu: <Cpu size={13} strokeWidth={2} aria-hidden="true" />,
  gauge: <Gauge size={13} strokeWidth={2} aria-hidden="true" />,
};

export const ProfileCard: React.FC<ProfileCardProps> = ({
  data,
  onContactClick,
  className = '',
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const avatarWrapRef = useRef<HTMLDivElement | null>(null);

  // Spring-driven pointer tilt state kept off React render loop
  const targetRef = useRef({ rx: 0, ry: 0, px: 50, py: 50, hovering: 0 });
  const currentRef = useRef({ rx: 0, ry: 0, vx: 0, vy: 0, px: 50, py: 50 });
  const rafRef = useRef<number | null>(null);
  const reducedMotionRef = useRef(false);

  const applyVars = useCallback(() => {
    const el = cardRef.current;
    if (!el) return;
    const c = currentRef.current;
    el.style.setProperty('--pc-rotate-x', `${c.rx.toFixed(2)}deg`);
    el.style.setProperty('--pc-rotate-y', `${c.ry.toFixed(2)}deg`);
    el.style.setProperty('--pc-pointer-x', `${c.px.toFixed(1)}%`);
    el.style.setProperty('--pc-pointer-y', `${c.py.toFixed(1)}%`);
    el.style.setProperty('--pc-hovering', String(targetRef.current.hovering));
  }, []);

  const stepSpring = useCallback(() => {
    const t = targetRef.current;
    const c = currentRef.current;
    const stiffness = 0.14;
    const damping = 0.76;

    c.vx = (c.vx + (t.rx - c.rx) * stiffness) * damping;
    c.vy = (c.vy + (t.ry - c.ry) * stiffness) * damping;
    c.rx += c.vx;
    c.ry += c.vy;
    c.px += (t.px - c.px) * 0.2;
    c.py += (t.py - c.py) * 0.2;

    applyVars();

    const settled =
      Math.abs(t.rx - c.rx) < 0.03 &&
      Math.abs(t.ry - c.ry) < 0.03 &&
      Math.abs(c.vx) < 0.03 &&
      Math.abs(c.vy) < 0.03 &&
      Math.abs(t.px - c.px) < 0.15 &&
      Math.abs(t.py - c.py) < 0.15;

    if (!settled) {
      rafRef.current = window.requestAnimationFrame(stepSpring);
    } else {
      rafRef.current = null;
    }
  }, [applyVars]);

  const scheduleSpring = useCallback(() => {
    if (reducedMotionRef.current || rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(stepSpring);
  }, [stepSpring]);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const ny = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));

    const maxTilt = 10;
    targetRef.current.rx = (0.5 - ny) * maxTilt * 2;
    targetRef.current.ry = (nx - 0.5) * maxTilt * 2;
    targetRef.current.px = nx * 100;
    targetRef.current.py = ny * 100;
    targetRef.current.hovering = 1;

    if (avatarWrapRef.current) {
      const aRect = avatarWrapRef.current.getBoundingClientRect();
      const ax = e.clientX - aRect.left;
      const ay = e.clientY - aRect.top;
      el.style.setProperty('--pc-avatar-x', `${ax.toFixed(1)}px`);
      el.style.setProperty('--pc-avatar-y', `${ay.toFixed(1)}px`);
    }

    if (reducedMotionRef.current) {
      el.style.setProperty('--pc-hovering', '1');
    } else {
      scheduleSpring();
    }
  };

  const handlePointerLeave = () => {
    targetRef.current.rx = 0;
    targetRef.current.ry = 0;
    targetRef.current.px = 50;
    targetRef.current.py = 50;
    targetRef.current.hovering = 0;
    if (cardRef.current) {
      cardRef.current.style.setProperty('--pc-hovering', '0');
    }
    scheduleSpring();
  };

  const toggleFlip = useCallback(() => {
    setIsFlipped((prev) => !prev);
  }, []);

  const handleCardKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleFlip();
    }
  };

  const handleContact = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    onContactClick();
  };

  const handleFlipButton = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    toggleFlip();
  };

  return (
    <div
      ref={cardRef}
      role="button"
      tabIndex={0}
      aria-expanded={isFlipped}
      aria-label={
        isFlipped
          ? 'Profile card back: Who I Am Beyond the Terminal. Press Enter to flip back.'
          : `${data.name} profile card. Press Enter or click to flip to Beyond Terminal.`
      }
      className={`profile-card ${isFlipped ? 'is-flipped' : ''} ${className}`.trim()}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={toggleFlip}
      onKeyDown={handleCardKeyDown}
    >
      <div className="profile-card__tilt-shell">
        <div className="profile-card__flipper">
          {/* FRONT FACE */}
          <div className="profile-card__face profile-card__face--front" aria-hidden={isFlipped}>
            <div className="profile-card__grain" aria-hidden="true" />
            <div className="profile-card__holo" aria-hidden="true" />
            <div className="profile-card__holo-glow" aria-hidden="true" />
            <div className="profile-card__glare" aria-hidden="true" />
            <div className="profile-card__sweep" aria-hidden="true" />

            <div className="profile-card__content">
              <div className="profile-card__top-row">
                <span className="profile-card__status-pill">
                  <span className="profile-card__status-dot" aria-hidden="true" />
                  <span>{data.status}</span>
                </span>
                <span className="profile-card__handle">@{data.handle}</span>
              </div>

              <div ref={avatarWrapRef} className="profile-card__avatar-wrap">
                <img
                  src={data.avatarUrl}
                  alt={`${data.name} portrait`}
                  className="profile-card__avatar profile-card__avatar--bw"
                  loading="eager"
                />
                <img
                  src={data.avatarUrl}
                  alt=""
                  aria-hidden="true"
                  className="profile-card__avatar profile-card__avatar--color"
                  loading="eager"
                />
                <div className="profile-card__avatar-vignette" aria-hidden="true" />
                <span className="profile-card__avatar-hint" aria-hidden="true">
                  HOVER TO REVEAL COLOR
                </span>
              </div>

              <div className="profile-card__identity">
                <h2 className="profile-card__name">{data.name}</h2>
                <p className="profile-card__title">{data.title}</p>
              </div>
            </div>

            <div className="profile-card__footer">
              <button
                type="button"
                className="profile-card__contact"
                onClick={handleContact}
                tabIndex={isFlipped ? -1 : 0}
              >
                <span>{data.contactText}</span>
                <ArrowUpRight size={13} strokeWidth={2.2} aria-hidden="true" />
              </button>

              <button
                type="button"
                className="profile-card__flip-btn"
                onClick={handleFlipButton}
                tabIndex={isFlipped ? -1 : 0}
                aria-label="Flip card to Who Am I Beyond Terminal"
              >
                <span>Beyond Terminal</span>
                <RotateCw size={12} strokeWidth={2.2} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* BACK FACE: WHO AM I BEYOND TERMINAL */}
          <div className="profile-card__face profile-card__face--back" aria-hidden={!isFlipped}>
            <div className="profile-card__grain" aria-hidden="true" />
            <div className="profile-card__holo" aria-hidden="true" />
            <div className="profile-card__holo-glow" aria-hidden="true" />
            <div className="profile-card__glare" aria-hidden="true" />

            <div className="profile-card__content">
              <div className="profile-card__top-row">
                <span className="profile-card__back-badge">{data.backBadge}</span>
                <span className="profile-card__handle">{data.footerStudio}</span>
              </div>

              <h2 className="profile-card__back-headline">{data.backHeadline}</h2>
              <p className="profile-card__back-bio">{data.backBio}</p>

              <ul className="profile-card__traits">
                {data.traits.map((trait) => (
                  <li key={trait.label} className="profile-card__trait">
                    <span className="profile-card__trait-icon" aria-hidden="true">
                      {TRAIT_ICON_MAP[trait.icon]}
                    </span>
                    <span>{trait.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="profile-card__footer">
              <span className="profile-card__back-origin" title={data.footerOrigin}>
                {data.footerOrigin}
              </span>

              <button
                type="button"
                className="profile-card__flip-btn"
                onClick={handleFlipButton}
                tabIndex={isFlipped ? 0 : -1}
                aria-label="Flip back to front of profile card"
              >
                <RotateCcw size={12} strokeWidth={2.2} aria-hidden="true" />
                <span>Back to Card</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
