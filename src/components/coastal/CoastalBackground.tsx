'use client';

import React, { useEffect, useRef, useState } from 'react';
import { formatHour24, useCircadian } from '@/context/CircadianContext';
import './CoastalBackground.css';

interface Keyframe {
  hour: number;
  label: string;
  colors: Record<string, string>;
  scalars: {
    sunOpacity: number;
    moonOpacity: number;
    starOpacity: number;
    hazeOpacity: number;
    glintOpacity: number;
  };
}

const CIRCADIAN_KEYFRAMES: Keyframe[] = [
  {
    hour: 0.0,
    label: 'Moonlit Night',
    colors: {
      'sky-zenith': '#050b18', 'sky-mid': '#0c1c38', 'sky-horizon': '#1a3354',
      'haze-color': '#1e3a5c', 'celestial-core': '#fffdf0', 'celestial-glow': '#b7d5ff', 'celestial-halo': '#6d9be0',
      'cloud-hi': '#395273', 'cloud-mid': '#20334d', 'cloud-shadow': '#0e192b', 'cloud-far': '#233956',
      'ocean-horizon': '#07162b', 'ocean-deep': '#0b223d', 'ocean-mid': '#103252', 'ocean-shallow': '#1a4a63', 'ocean-crest': '#3b6e82',
      'glint-color': '#dcebff', 'foam-bright': '#b9d3e8', 'foam-soft': '#6f92b0',
      'sand-dry': '#49474e', 'sand-mid': '#3a3942', 'sand-shadow': '#242630', 'sand-wet': '#1c2330', 'sand-sheen': '#7097c4',
      'palm-trunk-dark': '#0c0f16', 'palm-trunk-mid': '#151a24', 'palm-trunk-hi': '#2a384d',
      'palm-frond-dark': '#071018', 'palm-frond-mid': '#0e1e29', 'palm-frond-hi': '#274459',
      'palm-far-dark': '#122130', 'palm-far-mid': '#1b3042', 'palm-far-hi': '#2e4b63',
      'fg-frond-dark': '#04080e', 'fg-frond-mid': '#09121b', 'fg-frond-rim': '#3e6080',
      'grass-dark': '#0c181f', 'grass-hi': '#1e3540', 'bird-color': '#7b94b3', 'mote-color': '#c9e0ff',
    },
    scalars: { sunOpacity: 0, moonOpacity: 0.96, starOpacity: 0.95, hazeOpacity: 0.34, glintOpacity: 0.62 },
  },
  {
    hour: 4.75,
    label: 'Pre-Dawn',
    colors: {
      'sky-zenith': '#131836', 'sky-mid': '#2c2f59', 'sky-horizon': '#6e4d6c',
      'haze-color': '#94657c', 'celestial-core': '#ffe8c7', 'celestial-glow': '#f5a584', 'celestial-halo': '#c96e7d',
      'cloud-hi': '#b57d8a', 'cloud-mid': '#634c6b', 'cloud-shadow': '#2a2742', 'cloud-far': '#7a5b78',
      'ocean-horizon': '#1f2747', 'ocean-deep': '#223457', 'ocean-mid': '#2a496b', 'ocean-shallow': '#3b6b7d', 'ocean-crest': '#69909c',
      'glint-color': '#f7c7b5', 'foam-bright': '#e0cfd9', 'foam-soft': '#9f8fa6',
      'sand-dry': '#7a666b', 'sand-mid': '#635159', 'sand-shadow': '#433845', 'sand-wet': '#3b3545', 'sand-sheen': '#ba8ea8',
      'palm-trunk-dark': '#191521', 'palm-trunk-mid': '#2a2333', 'palm-trunk-hi': '#544154',
      'palm-frond-dark': '#111b24', 'palm-frond-mid': '#1e3038', 'palm-frond-hi': '#48595e',
      'palm-far-dark': '#262f42', 'palm-far-mid': '#394459', 'palm-far-hi': '#5f6578',
      'fg-frond-dark': '#0b1017', 'fg-frond-mid': '#141f29', 'fg-frond-rim': '#7d5b70',
      'grass-dark': '#1a2626', 'grass-hi': '#394a47', 'bird-color': '#38354f', 'mote-color': '#ffdcc9',
    },
    scalars: { sunOpacity: 0.15, moonOpacity: 0.42, starOpacity: 0.48, hazeOpacity: 0.56, glintOpacity: 0.52 },
  },
  {
    hour: 6.15,
    label: 'Rose Dawn',
    colors: {
      'sky-zenith': '#2f579c', 'sky-mid': '#8c7fb5', 'sky-horizon': '#ffc29e',
      'haze-color': '#ffd5b8', 'celestial-core': '#fff8e0', 'celestial-glow': '#ffb87a', 'celestial-halo': '#ff8f6b',
      'cloud-hi': '#ffe6d1', 'cloud-mid': '#f5b8a4', 'cloud-shadow': '#7e6e96', 'cloud-far': '#f7ccb8',
      'ocean-horizon': '#425f8c', 'ocean-deep': '#2f648c', 'ocean-mid': '#35809c', 'ocean-shallow': '#58adab', 'ocean-crest': '#9fd1c7',
      'glint-color': '#ffdfba', 'foam-bright': '#fff3eb', 'foam-soft': '#e8cbc4',
      'sand-dry': '#d6ae92', 'sand-mid': '#be9279', 'sand-shadow': '#916b5b', 'sand-wet': '#7d605d', 'sand-sheen': '#ffcfb8',
      'palm-trunk-dark': '#362524', 'palm-trunk-mid': '#543a34', 'palm-trunk-hi': '#996c59',
      'palm-frond-dark': '#1c332d', 'palm-frond-mid': '#2f5746', 'palm-frond-hi': '#788f5e',
      'palm-far-dark': '#3f575e', 'palm-far-mid': '#5c7575', 'palm-far-hi': '#969e8c',
      'fg-frond-dark': '#111e1d', 'fg-frond-mid': '#1f3830', 'fg-frond-rim': '#d99b78',
      'grass-dark': '#2d4530', 'grass-hi': '#6e7c4d', 'bird-color': '#444c69', 'mote-color': '#ffe9cf',
    },
    scalars: { sunOpacity: 0.96, moonOpacity: 0, starOpacity: 0.02, hazeOpacity: 0.65, glintOpacity: 0.88 },
  },
  {
    hour: 8.75,
    label: 'Breezy Morning',
    colors: {
      'sky-zenith': '#2579d1', 'sky-mid': '#6db8f0', 'sky-horizon': '#d6f0fa',
      'haze-color': '#e6f6fc', 'celestial-core': '#fffef2', 'celestial-glow': '#ffe8a6', 'celestial-halo': '#ffd578',
      'cloud-hi': '#ffffff', 'cloud-mid': '#f2f7fc', 'cloud-shadow': '#a9c2db', 'cloud-far': '#e1f0fa',
      'ocean-horizon': '#1f6ea8', 'ocean-deep': '#1b78ad', 'ocean-mid': '#219bb5', 'ocean-shallow': '#54ccc4', 'ocean-crest': '#99e6db',
      'glint-color': '#fffbe3', 'foam-bright': '#ffffff', 'foam-soft': '#def5f4',
      'sand-dry': '#f0dfc0', 'sand-mid': '#e0c59b', 'sand-shadow': '#bfa075', 'sand-wet': '#9c805d', 'sand-sheen': '#c7eaf7',
      'palm-trunk-dark': '#4d3c2e', 'palm-trunk-mid': '#6e5540', 'palm-trunk-hi': '#a38160',
      'palm-frond-dark': '#1e4d33', 'palm-frond-mid': '#347549', 'palm-frond-hi': '#69ab5e',
      'palm-far-dark': '#3d6e5e', 'palm-far-mid': '#568c74', 'palm-far-hi': '#84b592',
      'fg-frond-dark': '#112e20', 'fg-frond-mid': '#1f4a32', 'fg-frond-rim': '#8ac274',
      'grass-dark': '#3d6138', 'grass-hi': '#759c52', 'bird-color': '#345975', 'mote-color': '#fffbe0',
    },
    scalars: { sunOpacity: 1, moonOpacity: 0, starOpacity: 0, hazeOpacity: 0.48, glintOpacity: 0.85 },
  },
  {
    hour: 12.75,
    label: 'Sunlit Midday',
    colors: {
      'sky-zenith': '#1563c4', 'sky-mid': '#4fa2e8', 'sky-horizon': '#bfe4f7',
      'haze-color': '#d9f0fa', 'celestial-core': '#ffffff', 'celestial-glow': '#fff1bd', 'celestial-halo': '#ffdf8c',
      'cloud-hi': '#ffffff', 'cloud-mid': '#edf4fa', 'cloud-shadow': '#93b0cf', 'cloud-far': '#d2e8f7',
      'ocean-horizon': '#11528c', 'ocean-deep': '#0f6199', 'ocean-mid': '#1487ab', 'ocean-shallow': '#3ec4c0', 'ocean-crest': '#82e0d6',
      'glint-color': '#ffffff', 'foam-bright': '#ffffff', 'foam-soft': '#d4f2f2',
      'sand-dry': '#f2e1be', 'sand-mid': '#e3c796', 'sand-shadow': '#c4a06c', 'sand-wet': '#997c54', 'sand-sheen': '#b0e2f7',
      'palm-trunk-dark': '#473728', 'palm-trunk-mid': '#694f3a', 'palm-trunk-hi': '#9c7856',
      'palm-frond-dark': '#174229', 'palm-frond-mid': '#2b6b3e', 'palm-frond-hi': '#5fa152',
      'palm-far-dark': '#326152', 'palm-far-mid': '#497d68', 'palm-far-hi': '#76a885',
      'fg-frond-dark': '#0d2619', 'fg-frond-mid': '#184029', 'fg-frond-rim': '#7cb865',
      'grass-dark': '#365930', 'grass-hi': '#6c9447', 'bird-color': '#264863', 'mote-color': '#fffce8',
    },
    scalars: { sunOpacity: 1, moonOpacity: 0, starOpacity: 0, hazeOpacity: 0.42, glintOpacity: 0.9 },
  },
  {
    hour: 16.25,
    label: 'Warm Afternoon',
    colors: {
      'sky-zenith': '#1f5fb3', 'sky-mid': '#66a0d9', 'sky-horizon': '#f0dbb8',
      'haze-color': '#fae8c8', 'celestial-core': '#fff9e0', 'celestial-glow': '#ffd480', 'celestial-halo': '#ffb759',
      'cloud-hi': '#fffaf0', 'cloud-mid': '#f5e8d5', 'cloud-shadow': '#9ca9c4', 'cloud-far': '#eddcc7',
      'ocean-horizon': '#1a5687', 'ocean-deep': '#1b6691', 'ocean-mid': '#22859c', 'ocean-shallow': '#4cb5ad', 'ocean-crest': '#96d4c4',
      'glint-color': '#fff0c4', 'foam-bright': '#fffcf5', 'foam-soft': '#e6e8df',
      'sand-dry': '#edd2a4', 'sand-mid': '#dab680', 'sand-shadow': '#b58d5a', 'sand-wet': '#8f6d49', 'sand-sheen': '#f2dcba',
      'palm-trunk-dark': '#423022', 'palm-trunk-mid': '#634832', 'palm-trunk-hi': '#9c724d',
      'palm-frond-dark': '#193d25', 'palm-frond-mid': '#2f6338', 'palm-frond-hi': '#709948',
      'palm-far-dark': '#3a5c4c', 'palm-far-mid': '#54785f', 'palm-far-hi': '#8ca378',
      'fg-frond-dark': '#0f2416', 'fg-frond-mid': '#1c3b23', 'fg-frond-rim': '#9eb55c',
      'grass-dark': '#39522b', 'grass-hi': '#7a9144', 'bird-color': '#344b63', 'mote-color': '#ffeec4',
    },
    scalars: { sunOpacity: 1, moonOpacity: 0, starOpacity: 0, hazeOpacity: 0.54, glintOpacity: 0.92 },
  },
  {
    hour: 18.25,
    label: 'Golden Hour',
    colors: {
      'sky-zenith': '#253b7a', 'sky-mid': '#8c577d', 'sky-horizon': '#ff9e61',
      'haze-color': '#ffb578', 'celestial-core': '#fff4d1', 'celestial-glow': '#ff9b4a', 'celestial-halo': '#ff6238',
      'cloud-hi': '#ffd9a8', 'cloud-mid': '#eb8e78', 'cloud-shadow': '#59436e', 'cloud-far': '#f5a57d',
      'ocean-horizon': '#3d3f6b', 'ocean-deep': '#2f476e', 'ocean-mid': '#3b617a', 'ocean-shallow': '#6e7f82', 'ocean-crest': '#c99c85',
      'glint-color': '#ffcf87', 'foam-bright': '#ffe8d4', 'foam-soft': '#d49f92',
      'sand-dry': '#cf946d', 'sand-mid': '#b37656', 'sand-shadow': '#7d4f40', 'sand-wet': '#694545', 'sand-sheen': '#ffad7a',
      'palm-trunk-dark': '#261717', 'palm-trunk-mid': '#3d2522', 'palm-trunk-hi': '#8a4f38',
      'palm-frond-dark': '#14211b', 'palm-frond-mid': '#263b2a', 'palm-frond-hi': '#85693c',
      'palm-far-dark': '#383b4a', 'palm-far-mid': '#57505c', 'palm-far-hi': '#997365',
      'fg-frond-dark': '#0d1212', 'fg-frond-mid': '#1a261e', 'fg-frond-rim': '#e88a4d',
      'grass-dark': '#242e1e', 'grass-hi': '#756638', 'bird-color': '#382b40', 'mote-color': '#ffd296',
    },
    scalars: { sunOpacity: 0.98, moonOpacity: 0, starOpacity: 0.04, hazeOpacity: 0.72, glintOpacity: 0.95 },
  },
  {
    hour: 19.65,
    label: 'Blue Hour',
    colors: {
      'sky-zenith': '#101a3d', 'sky-mid': '#2c366b', 'sky-horizon': '#8c5473',
      'haze-color': '#7d4f6e', 'celestial-core': '#ffdcb8', 'celestial-glow': '#d4776c', 'celestial-halo': '#9c4d66',
      'cloud-hi': '#8c6582', 'cloud-mid': '#4c3e66', 'cloud-shadow': '#202140', 'cloud-far': '#61496e',
      'ocean-horizon': '#182447', 'ocean-deep': '#172d52', 'ocean-mid': '#1f4266', 'ocean-shallow': '#2f5c75', 'ocean-crest': '#5c7a8f',
      'glint-color': '#d4c3de', 'foam-bright': '#c8cde0', 'foam-soft': '#7d88a8',
      'sand-dry': '#6b5d69', 'sand-mid': '#544957', 'sand-shadow': '#373242', 'sand-wet': '#2d2e42', 'sand-sheen': '#8f7aa6',
      'palm-trunk-dark': '#14131f', 'palm-trunk-mid': '#222133', 'palm-trunk-hi': '#423e59',
      'palm-frond-dark': '#0d1621', 'palm-frond-mid': '#172736', 'palm-frond-hi': '#394d61',
      'palm-far-dark': '#1d283d', 'palm-far-mid': '#2b3952', 'palm-far-hi': '#4a5773',
      'fg-frond-dark': '#080c14', 'fg-frond-mid': '#101824', 'fg-frond-rim': '#695575',
      'grass-dark': '#142126', 'grass-hi': '#2d4047', 'bird-color': '#4e5878', 'mote-color': '#e0d6ff',
    },
    scalars: { sunOpacity: 0.08, moonOpacity: 0.65, starOpacity: 0.56, hazeOpacity: 0.45, glintOpacity: 0.6 },
  },
  {
    hour: 21.5,
    label: 'Starlit Night',
    colors: {
      'sky-zenith': '#060d1c', 'sky-mid': '#0e203d', 'sky-horizon': '#1d385c',
      'haze-color': '#213f63', 'celestial-core': '#fffdf0', 'celestial-glow': '#bdd8ff', 'celestial-halo': '#739fe0',
      'cloud-hi': '#3b5678', 'cloud-mid': '#223652', 'cloud-shadow': '#101b2e', 'cloud-far': '#263d5c',
      'ocean-horizon': '#08182e', 'ocean-deep': '#0c2440', 'ocean-mid': '#123657', 'ocean-shallow': '#1d4e69', 'ocean-crest': '#407387',
      'glint-color': '#e0eeff', 'foam-bright': '#bfd7eb', 'foam-soft': '#7496b5',
      'sand-dry': '#4d4b52', 'sand-mid': '#3d3c45', 'sand-shadow': '#272933', 'sand-wet': '#1f2633', 'sand-sheen': '#759cc9',
      'palm-trunk-dark': '#0d1017', 'palm-trunk-mid': '#171c26', 'palm-trunk-hi': '#2c3b52',
      'palm-frond-dark': '#08121a', 'palm-frond-mid': '#10212e', 'palm-frond-hi': '#2a485e',
      'palm-far-dark': '#132333', 'palm-far-mid': '#1d3345', 'palm-far-hi': '#315069',
      'fg-frond-dark': '#04090f', 'fg-frond-mid': '#0a141f', 'fg-frond-rim': '#426585',
      'grass-dark': '#0d1a21', 'grass-hi': '#213945', 'bird-color': '#8099b8', 'mote-color': '#cfe4ff',
    },
    scalars: { sunOpacity: 0, moonOpacity: 0.96, starOpacity: 0.94, hazeOpacity: 0.35, glintOpacity: 0.65 },
  },
];
CIRCADIAN_KEYFRAMES.push({ ...CIRCADIAN_KEYFRAMES[0], hour: 24.0 });

const SVG_NS = 'http://www.w3.org/2000/svg';
const HARMONIC_RATIOS = [1.0, 1.6180339, 2.7182818, 3.1415926];
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smoothstep = (t: number) => t * t * (3 - 2 * t);
const rand = (min: number, max: number) => min + Math.random() * (max - min);

function el(tag: string, attrs: Record<string, string> = {}, parent: Element | null = null) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, v);
  }
  if (parent) parent.appendChild(node);
  return node;
}

function cubicPoint(p0: { x: number; y: number }, p1: { x: number; y: number }, p2: { x: number; y: number }, p3: { x: number; y: number }, t: number) {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;
  return {
    x: uuu * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + ttt * p3.x,
    y: uuu * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + ttt * p3.y,
  };
}

function cubicTangent(p0: { x: number; y: number }, p1: { x: number; y: number }, p2: { x: number; y: number }, p3: { x: number; y: number }, t: number) {
  const u = 1 - t;
  return {
    x: 3 * u * u * (p1.x - p0.x) + 6 * u * t * (p2.x - p1.x) + 3 * t * t * (p3.x - p2.x),
    y: 3 * u * u * (p1.y - p0.y) + 6 * u * t * (p2.y - p1.y) + 3 * t * t * (p3.y - p2.y),
  };
}

function mixHex(hexA: string, hexB: string, t: number) {
  const a = parseInt(hexA.slice(1), 16);
  const b = parseInt(hexB.slice(1), 16);
  const r = Math.round(lerp((a >> 16) & 255, (b >> 16) & 255, t));
  const g = Math.round(lerp((a >> 8) & 255, (b >> 8) & 255, t));
  const bl = Math.round(lerp(a & 255, b & 255, t));
  return `rgb(${r}, ${g}, ${bl})`;
}

function shorelineYAt(x: number) {
  const t = clamp((x + 180) / 2280, 0, 1);
  return 782 + Math.sin(t * Math.PI * 0.92) * 18 - t * 88;
}

function buildWaveCurve(baseY: number, tiltRight: number, amp1: number, amp2: number, freq1: number, freq2: number, phase1: number, phase2: number, segments = 18) {
  const pts: Array<{ x: number; y: number }> = [];
  for (let i = 0; i <= segments; i++) {
    const u = i / segments;
    const x = -180 + u * 2280;
    const y = baseY - u * tiltRight + Math.sin(u * Math.PI * freq1 + phase1) * amp1 + Math.sin(u * Math.PI * freq2 + phase2) * amp2;
    pts.push({ x, y });
  }
  let d = `M${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const mx = (pts[i].x + pts[i + 1].x) * 0.5;
    const my = (pts[i].y + pts[i + 1].y) * 0.5;
    d += ` Q${pts[i].x.toFixed(1)},${pts[i].y.toFixed(1)} ${mx.toFixed(1)},${my.toFixed(1)}`;
  }
  const last = pts[pts.length - 1];
  return `${d} L${last.x.toFixed(1)},${last.y.toFixed(1)}`;
}

function toSmoothPath(pts: Array<{ x: number; y: number }>) {
  let d = `M${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const mx = (pts[i].x + pts[i + 1].x) * 0.5;
    const my = (pts[i].y + pts[i + 1].y) * 0.5;
    d += ` Q${pts[i].x.toFixed(1)},${pts[i].y.toFixed(1)} ${mx.toFixed(1)},${my.toFixed(1)}`;
  }
  const last = pts[pts.length - 1];
  return `${d} L${last.x.toFixed(1)},${last.y.toFixed(1)}`;
}

export const CoastalBackground: React.FC = () => {
  const { hour, liveMode, phaseLabel, setManualHour, resetToLive, cyclingActive } = useCircadian();
  const [expanded, setExpanded] = useState(false);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const scrollBarRef = useRef<HTMLDivElement | null>(null);
  const cyclingActiveRef = useRef(cyclingActive);
  const hourRef = useRef(hour);
  const celestialXRef = useRef(960);

  useEffect(() => {
    cyclingActiveRef.current = cyclingActive;
  }, [cyclingActive]);

  // Apply circadian tokens onto .coastal-bg-root (never global :root)
  useEffect(() => {
    hourRef.current = hour;
    const root = rootRef.current;
    const svg = svgRef.current;
    if (!root || !svg) return;

    const h = ((hour % 24) + 24) % 24;
    let k0 = CIRCADIAN_KEYFRAMES[0];
    let k1 = CIRCADIAN_KEYFRAMES[1];
    for (let i = 0; i < CIRCADIAN_KEYFRAMES.length - 1; i++) {
      if (h >= CIRCADIAN_KEYFRAMES[i].hour && h <= CIRCADIAN_KEYFRAMES[i + 1].hour) {
        k0 = CIRCADIAN_KEYFRAMES[i];
        k1 = CIRCADIAN_KEYFRAMES[i + 1];
        break;
      }
    }

    const span = Math.max(0.001, k1.hour - k0.hour);
    const t = smoothstep(clamp((h - k0.hour) / span, 0, 1));

    for (const key of Object.keys(k0.colors)) {
      root.style.setProperty(`--${key}`, mixHex(k0.colors[key], k1.colors[key], t));
    }

    const sunOpacity = lerp(k0.scalars.sunOpacity, k1.scalars.sunOpacity, t);
    const moonOpacity = lerp(k0.scalars.moonOpacity, k1.scalars.moonOpacity, t);
    const starOpacity = lerp(k0.scalars.starOpacity, k1.scalars.starOpacity, t);
    const hazeOpacity = lerp(k0.scalars.hazeOpacity, k1.scalars.hazeOpacity, t);
    const glintOpacity = lerp(k0.scalars.glintOpacity, k1.scalars.glintOpacity, t);

    root.style.setProperty('--sun-opacity', sunOpacity.toFixed(3));
    root.style.setProperty('--moon-opacity', moonOpacity.toFixed(3));
    root.style.setProperty('--star-opacity', starOpacity.toFixed(3));
    root.style.setProperty('--haze-opacity', hazeOpacity.toFixed(3));
    root.style.setProperty('--glint-opacity', glintOpacity.toFixed(3));

    const sunNorm = clamp((h - 5.4) / (18.9 - 5.4), 0, 1);
    const sunX = lerp(430, 1490, sunNorm);
    const sunY = 532 - Math.sin(sunNorm * Math.PI) * 355;
    svg.querySelector('#coast-sun-group')?.setAttribute('transform', `translate(${sunX.toFixed(1)} ${sunY.toFixed(1)})`);

    const moonHours = h >= 18.5 ? h - 18.5 : h + 5.5;
    const moonNorm = clamp(moonHours / 11.2, 0, 1);
    const moonX = lerp(520, 1410, moonNorm);
    const moonY = 475 - Math.sin(moonNorm * Math.PI) * 290;
    svg.querySelector('#coast-moon-group')?.setAttribute('transform', `translate(${moonX.toFixed(1)} ${moonY.toFixed(1)})`);

    celestialXRef.current = sunOpacity >= moonOpacity ? sunX : moonX;
  }, [hour]);

  // Subtle hairline scroll-progress indicator
  useEffect(() => {
    const updateScroll = () => {
      if (!scrollBarRef.current) return;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = clamp(window.scrollY / max, 0, 1);
      scrollBarRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  // Main procedural SVG builder + physics RAF loop (paused while cyclingActive === true)
  useEffect(() => {
    const root = rootRef.current;
    const svgEl = svgRef.current;
    if (!root || !svgEl) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const starGroup = svgEl.querySelector('#coast-starfield')!;
    const farLayer = svgEl.querySelector('#coast-clouds-far')!;
    const midLayer = svgEl.querySelector('#coast-clouds-mid')!;
    const glintGroup = svgEl.querySelector('#coast-glint-sparkles')!;
    const sprayGroup = svgEl.querySelector('#coast-sea-spray')!;
    const grassGroup = svgEl.querySelector('#coast-dune-grass')!;
    const palmsLayer = svgEl.querySelector('#coast-palms-mid')!;
    const fgLayer = svgEl.querySelector('#coast-fg-frame')!;
    const birdsGroup = svgEl.querySelector('#coast-seabirds')!;
    const motesGroup = svgEl.querySelector('#coast-air-motes')!;

    // Clear procedural groups cleanly on mount
    [starGroup, farLayer, midLayer, glintGroup, sprayGroup, grassGroup, palmsLayer, fgLayer, birdsGroup, motesGroup].forEach(
      (g) => {
        g.innerHTML = '';
      },
    );

    const stars: Array<{ node: Element; baseOp: number; phase: number; freq: number }> = [];
    for (let i = 0; i < 68; i++) {
      const node = el('circle', {
        cx: rand(40, 1880).toFixed(1),
        cy: rand(20, 445).toFixed(1),
        r: rand(0.7, 2.0).toFixed(2),
        fill: '#f5f9ff',
        opacity: rand(0.35, 0.95).toFixed(2),
      }, starGroup);
      stars.push({ node, baseOp: rand(0.35, 0.92), phase: rand(0, Math.PI * 2), freq: rand(0.6, 2.1) });
    }

    const clouds: Array<{ node: Element; crownNode?: Element; x: number; y: number; scale: number; speed: number; bobAmp: number; phase: number; minX: number; maxX: number }> = [];
    [
      { x: 180, y: 210, scale: 1.0, speed: 3.4, path: 'M-160,12 C-90,-14 15,-20 110,-6 C185,4 260,-10 340,4 C250,18 145,16 42,20 C-45,22 -115,24 -160,12 Z' },
      { x: 1120, y: 175, scale: 1.15, speed: 2.8, path: 'M-190,10 C-105,-22 10,-24 128,-8 C215,4 290,-8 365,6 C265,24 135,20 15,24 C-75,26 -140,22 -190,10 Z' },
      { x: 640, y: 418, scale: 1.05, speed: 4.2, path: 'M-230,36 C-215,12 -168,-4 -120,6 C-92,-24 -25,-34 28,-12 C62,-32 135,-28 168,2 C205,-4 245,12 260,36 Z' },
      { x: 1580, y: 428, scale: 0.96, speed: 3.9, path: 'M-210,34 C-190,10 -145,-2 -98,8 C-62,-22 -8,-28 40,-6 C84,-24 148,-16 180,10 C214,8 242,20 250,34 Z' },
    ].forEach((c, idx) => {
      const g = el('g', { class: 'cloud-unit' }, farLayer);
      el('path', { d: c.path, fill: 'url(#coast-grad-cloud-far)' }, g);
      clouds.push({ node: g, x: c.x, y: c.y, scale: c.scale, speed: c.speed, bobAmp: 2.2, phase: idx * 1.9, minX: -420, maxX: 2340 });
    });

    [
      {
        x: 340, y: 292, scale: 1.05, speed: 7.4,
        body: 'M-245,56 C-258,34 -235,8 -196,6 C-185,-28 -135,-50 -86,-34 C-60,-84 18,-98 78,-58 C118,-78 182,-54 196,-10 C235,-6 268,22 256,56 C188,66 -175,68 -245,56 Z',
        crown: 'M-192,4 C-178,-26 -130,-48 -84,-32 C-58,-80 16,-94 75,-56 C115,-74 176,-52 192,-10 C145,-28 104,-20 70,-12 C28,-38 -36,-32 -78,-6 C-118,-18 -164,-10 -192,4 Z',
        under: 'M-238,54 C-180,32 -108,42 -36,34 C38,26 112,44 184,34 C218,30 242,40 252,55 C170,68 -168,68 -238,54 Z',
      },
      {
        x: 1090, y: 238, scale: 0.94, speed: 9.2,
        body: 'M-215,48 C-224,26 -202,4 -165,2 C-146,-36 -86,-54 -36,-28 C-4,-74 74,-78 118,-36 C158,-44 204,-18 212,16 C236,22 246,40 232,50 C148,60 -138,60 -215,48 Z',
        crown: 'M-162,0 C-142,-34 -84,-50 -36,-26 C-4,-70 72,-74 114,-34 C150,-42 194,-18 206,12 C158,-8 112,0 80,-4 C38,-32 -16,-24 -44,-4 C-86,-16 -132,-12 -162,0 Z',
        under: 'M-206,46 C-144,28 -78,36 -14,30 C52,24 128,38 186,32 C208,30 224,38 228,49 C145,60 -130,60 -206,46 Z',
      },
      {
        x: 1690, y: 318, scale: 1.12, speed: 6.4,
        body: 'M-260,58 C-272,34 -244,6 -202,4 C-180,-38 -118,-56 -64,-34 C-32,-88 46,-96 104,-52 C148,-66 210,-42 222,4 C256,10 278,32 266,58 C178,70 -174,72 -260,58 Z',
        crown: 'M-198,2 C-176,-34 -116,-52 -64,-32 C-32,-84 44,-92 100,-50 C142,-62 200,-40 216,2 C164,-18 118,-10 86,-10 C42,-40 -20,-34 -62,-6 C-112,-18 -164,-12 -198,2 Z',
        under: 'M-252,56 C-178,34 -102,44 -22,36 C56,28 134,44 202,36 C234,32 254,44 262,57 C175,70 -172,70 -252,56 Z',
      },
      {
        x: 740, y: 365, scale: 0.72, speed: 10.6,
        body: 'M-180,40 C-186,20 -164,2 -130,4 C-108,-28 -52,-38 -12,-16 C22,-48 86,-46 118,-12 C152,-14 182,8 184,38 C110,48 -112,48 -180,40 Z',
        crown: 'M-126,2 C-104,-26 -50,-36 -12,-14 C22,-44 82,-42 114,-10 C82,-18 46,-14 18,-6 C-20,-18 -86,-12 -126,2 Z',
        under: 'M-172,38 C-112,24 -44,30 22,26 C88,22 142,30 180,38 C110,48 -108,48 -172,38 Z',
      },
    ].forEach((c, idx) => {
      const g = el('g', { class: 'cloud-unit' }, midLayer);
      el('path', { d: c.body, fill: 'url(#coast-grad-cloud-body)' }, g);
      const crownNode = el('path', { d: c.crown, fill: 'url(#coast-grad-cloud-crown)' }, g);
      el('path', { d: c.under, fill: 'url(#coast-grad-cloud-under)' }, g);
      clouds.push({ node: g, crownNode, x: c.x, y: c.y, scale: c.scale, speed: c.speed, bobAmp: 4.5, phase: idx * 2.3 + 0.7, minX: -400, maxX: 2320 });
    });

    const glints: Array<{ node: Element; baseX: number; rx: number; phase: number; freq: number; driftAmp: number }> = [];
    for (let i = 0; i < 34; i++) {
      const depth = Math.pow(i / 33, 1.18);
      const y = lerp(548, 742, depth);
      const spread = lerp(34, 210, depth);
      const baseX = rand(-spread, spread);
      const rx = lerp(6, 26, depth) * rand(0.65, 1.35);
      const ry = lerp(1.1, 3.0, depth);
      const node = el('ellipse', { cx: baseX.toFixed(1), cy: y.toFixed(1), rx: rx.toFixed(1), ry: ry.toFixed(1), fill: 'var(--glint-color)', opacity: '0.5' }, glintGroup);
      glints.push({ node, baseX, rx, phase: rand(0, Math.PI * 2), freq: rand(1.1, 3.4), driftAmp: lerp(4, 16, depth) });
    }

    const sprayParticles = Array.from({ length: 18 }, () => ({
      node: el('circle', { cx: '0', cy: '0', r: rand(1.6, 3.6).toFixed(1), fill: 'var(--foam-bright)', opacity: '0' }, sprayGroup),
      active: false, x: 0, y: 0, vx: 0, vy: 0, life: 0, maxLife: 1,
    }));

    function spawnSeaSpray(centerX: number, count = 10, energy = 1.0) {
      let spawned = 0;
      for (const p of sprayParticles) {
        if (!p.active && spawned < count) {
          p.active = true;
          p.x = clamp(centerX + rand(-260, 260), 60, 1860);
          p.y = shorelineYAt(p.x) - rand(6, 22);
          p.vx = rand(-52, 52) * energy;
          p.vy = -rand(68, 155) * energy;
          p.life = 0;
          p.maxLife = rand(0.55, 1.15);
          spawned++;
        }
      }
    }

    const grassBlades: Array<{ node: Element; bx: number; by: number; h: number; baseLean: number; phase: number; flex: number }> = [];
    [
      { x: 168, y: 942, count: 9, scale: 0.95 },
      { x: 265, y: 912, count: 7, scale: 0.78 },
      { x: 1335, y: 928, count: 8, scale: 0.85 },
      { x: 1510, y: 918, count: 11, scale: 1.05 },
      { x: 1695, y: 892, count: 10, scale: 0.98 },
      { x: 1810, y: 956, count: 9, scale: 1.15 },
    ].forEach((tuft) => {
      for (let i = 0; i < tuft.count; i++) {
        const spread = (i / (tuft.count - 1) - 0.5) * 34 * tuft.scale;
        const bx = tuft.x + spread;
        const by = tuft.y + Math.abs(spread) * 0.14 + rand(-4, 4);
        const h = rand(38, 86) * tuft.scale;
        const lean = (i / (tuft.count - 1) - 0.5) * 44 * tuft.scale + rand(-10, 10);
        const path = el('path', {
          fill: 'none',
          stroke: i % 2 === 0 ? 'var(--grass-dark)' : 'var(--grass-hi)',
          'stroke-width': (rand(2.0, 3.6) * tuft.scale).toFixed(1),
          'stroke-linecap': 'round',
        }, grassGroup);
        grassBlades.push({ node: path, bx, by, h, baseLean: lean, phase: rand(0, Math.PI * 2), flex: rand(0.85, 1.35) });
      }
    });

    function createCompoundFrond(opts: {
      length: number; arch: number; droop: number; dir: number; leaflets: number; leafletLen: number; gravityHang: number;
      colors: { dark: string; mid: string; hi: string }; cssClass?: string;
    }) {
      const { length, arch, droop, dir, leaflets, leafletLen, gravityHang, colors, cssClass = 'palm-frond' } = opts;
      const g = el('g', { class: cssClass });
      const p0 = { x: 0, y: 0 };
      const p1 = { x: dir * length * 0.34, y: arch };
      const p2 = { x: dir * length * 0.72, y: arch * 0.32 + droop * 0.36 };
      const p3 = { x: dir * length, y: droop };
      let darkD = '';
      let midD = '';
      let hiD = '';

      for (let i = 1; i <= leaflets; i++) {
        const u = i / (leaflets + 0.6);
        const pt = cubicPoint(p0, p1, p2, p3, u);
        const tan = cubicTangent(p0, p1, p2, p3, u);
        const tanLen = Math.hypot(tan.x, tan.y) || 1;
        const tx = tan.x / tanLen;
        const ty = tan.y / tanLen;
        let nx = -ty * dir;
        let ny = tx * dir;
        if (ny < 0) { nx = -nx; ny = -ny; }
        const env = Math.sin(Math.pow(u, 0.72) * Math.PI);
        const jitter = 0.88 + ((i * 37) % 10) * 0.025;
        const bladeL = leafletLen * (0.24 + 0.84 * env) * jitter;
        const bladeW = Math.max(2.6, bladeL * 0.108);

        const buildBlade = (sideSign: number, angleBias: number, droopBias: number) => {
          const dx = tx * (0.48 + angleBias) + nx * sideSign * 0.56 + dir * 0.14;
          const dy = ty * 0.35 + ny * (0.58 + gravityHang * 0.55) + droopBias;
          const dLen = Math.hypot(dx, dy) || 1;
          const ux = dx / dLen;
          const uy = dy / dLen;
          const px = -uy;
          const py = ux;
          const midX = pt.x + ux * bladeL * 0.52;
          const midY = pt.y + uy * bladeL * 0.52 - 3.5;
          const tipX = pt.x + ux * bladeL;
          const tipY = pt.y + uy * bladeL + bladeL * 0.18;
          return `M${(pt.x + px * bladeW * 0.48).toFixed(1)},${(pt.y + py * bladeW * 0.48).toFixed(1)} Q${(midX + px * bladeW).toFixed(1)},${(midY + py * bladeW).toFixed(1)} ${tipX.toFixed(1)},${tipY.toFixed(1)} Q${(midX - px * bladeW * 0.42).toFixed(1)},${(midY - py * bladeW * 0.42).toFixed(1)} ${(pt.x - px * bladeW * 0.48).toFixed(1)},${(pt.y - py * bladeW * 0.48).toFixed(1)} Z `;
        };

        darkD += buildBlade(0.85, -0.05, 0.28);
        midD += buildBlade(0.45, 0.1, 0.08);
        if (i % 2 === 0 || u > 0.25) hiD += buildBlade(-0.55, 0.16, -0.18);
      }

      el('path', { d: darkD, fill: colors.dark }, g);
      el('path', { d: midD, fill: colors.mid }, g);
      el('path', { d: hiD, fill: colors.hi, opacity: '0.9' }, g);
      el('path', {
        d: `M${p0.x},${p0.y} C${p1.x.toFixed(1)},${p1.y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)} ${p3.x.toFixed(1)},${p3.y.toFixed(1)}`,
        fill: 'none',
        stroke: colors.hi,
        'stroke-width': Math.max(2.2, length * 0.015).toFixed(1),
        'stroke-linecap': 'round',
        opacity: '0.82',
      }, g);
      return g;
    }

    interface PalmTreeState {
      trunkNode: Element;
      crownNode: Element;
      crownBaseX: number;
      crownBaseY: number;
      worldCrownX: number;
      worldCrownY: number;
      trunkAngle: number;
      trunkVel: number;
      crownLag: number;
      crownLagVel: number;
      windScale: number;
      fronds: Array<{
        node: Element; baseAngle: number; angle: number; vel: number;
        stiffness: number; damping: number; sensitivity: number; phase: number; worldX: number; worldY: number;
      }>;
    }

    const palmTrees: PalmTreeState[] = [];
    [
      {
        id: 'palm-far-left', base: { x: 320, y: 828 }, ctrl1: { x: 332, y: 715 }, ctrl2: { x: 368, y: 615 }, crown: { x: 404, y: 540 },
        baseW: 24, topW: 8.5, segments: 18, trunkFill: 'url(#coast-grad-trunk-far)',
        frondColors: { dark: 'var(--palm-far-dark)', mid: 'var(--palm-far-mid)', hi: 'var(--palm-far-hi)' },
        frondScale: 0.62, frondCount: 9, windScale: 0.72,
      },
      {
        id: 'palm-right-tall', base: { x: 1580, y: 874 }, ctrl1: { x: 1550, y: 705 }, ctrl2: { x: 1558, y: 515 }, crown: { x: 1608, y: 372 },
        baseW: 42, topW: 13.5, segments: 24, trunkFill: 'url(#coast-grad-trunk-main)',
        frondColors: { dark: 'var(--palm-frond-dark)', mid: 'var(--palm-frond-mid)', hi: 'var(--palm-frond-hi)' },
        frondScale: 1.02, frondCount: 10, windScale: 0.95,
      },
      {
        id: 'palm-hero-lean', base: { x: 1425, y: 908 }, ctrl1: { x: 1375, y: 740 }, ctrl2: { x: 1320, y: 580 }, crown: { x: 1246, y: 468 },
        baseW: 48, topW: 15, segments: 24, trunkFill: 'url(#coast-grad-trunk-main)',
        frondColors: { dark: 'var(--palm-frond-dark)', mid: 'var(--palm-frond-mid)', hi: 'var(--palm-frond-hi)' },
        frondScale: 1.14, frondCount: 11, windScale: 1.1,
      },
    ].forEach((spec) => {
      const rootGroup = el('g', { id: spec.id, transform: `translate(${spec.base.x} ${spec.base.y})` }, palmsLayer);
      const trunkGroup = el('g', { class: 'palm-trunk' }, rootGroup);
      const p0 = { x: 0, y: 0 };
      const p1 = { x: spec.ctrl1.x - spec.base.x, y: spec.ctrl1.y - spec.base.y };
      const p2 = { x: spec.ctrl2.x - spec.base.x, y: spec.ctrl2.y - spec.base.y };
      const p3 = { x: spec.crown.x - spec.base.x, y: spec.crown.y - spec.base.y };

      const leftPts: string[] = [];
      const rightPts: string[] = [];
      const ringPaths: string[] = [];

      for (let i = 0; i <= spec.segments; i++) {
        const t = i / spec.segments;
        const pt = cubicPoint(p0, p1, p2, p3, t);
        const tan = cubicTangent(p0, p1, p2, p3, t);
        const len = Math.hypot(tan.x, tan.y) || 1;
        const nx = -tan.y / len;
        const ny = tan.x / len;
        const flare = Math.pow(1 - t, 5) * spec.baseW * 0.42;
        const notch = i > 0 && i < spec.segments ? (i % 2 === 0 ? 1.07 : 0.95) : 1.0;
        const halfW = (lerp(spec.baseW, spec.topW, Math.pow(t, 0.78)) + flare) * 0.5 * notch;
        const lx = pt.x - nx * halfW;
        const ly = pt.y - ny * halfW;
        const rx = pt.x + nx * halfW;
        const ry = pt.y + ny * halfW;
        leftPts.push(`${lx.toFixed(1)},${ly.toFixed(1)}`);
        rightPts.unshift(`${rx.toFixed(1)},${ry.toFixed(1)}`);
        if (i > 1 && i < spec.segments && i % 2 === 0) {
          ringPaths.push(`M${lx.toFixed(1)},${ly.toFixed(1)} Q${pt.x.toFixed(1)},${(pt.y + 3.5).toFixed(1)} ${rx.toFixed(1)},${ry.toFixed(1)}`);
        }
      }

      el('path', { d: `M${leftPts.join(' L')} L${rightPts.join(' L')} Z`, fill: spec.trunkFill }, trunkGroup);
      el('path', { d: ringPaths.join(' '), fill: 'none', stroke: 'var(--palm-trunk-dark)', 'stroke-width': '1.6', opacity: '0.42' }, trunkGroup);

      const crownGroup = el('g', { class: 'palm-crown', transform: `translate(${p3.x.toFixed(1)} ${p3.y.toFixed(1)})` }, trunkGroup);
      const cs = spec.frondScale;
      [
        { x: -11 * cs, y: 12 * cs, r: 9.5 * cs },
        { x: 9 * cs, y: 14 * cs, r: 9 * cs },
        { x: 0, y: 20 * cs, r: 10 * cs },
        { x: -3 * cs, y: 8 * cs, r: 8 * cs },
      ].forEach((c) => {
        el('circle', { cx: c.x.toFixed(1), cy: c.y.toFixed(1), r: c.r.toFixed(1), fill: 'var(--palm-trunk-dark)' }, crownGroup);
      });

      const frondConfigs = [
        { baseRot: -158, len: 235, arch: -45, droop: 62, leaflets: 18, lLen: 66 },
        { baseRot: -132, len: 265, arch: -52, droop: 44, leaflets: 20, lLen: 74 },
        { baseRot: -98, len: 225, arch: -48, droop: 28, leaflets: 18, lLen: 68 },
        { baseRot: -62, len: 252, arch: -50, droop: 40, leaflets: 20, lLen: 72 },
        { baseRot: -28, len: 278, arch: -62, droop: 65, leaflets: 22, lLen: 78 },
        { baseRot: 8, len: 262, arch: -52, droop: 74, leaflets: 20, lLen: 74 },
        { baseRot: 34, len: 215, arch: -24, droop: 68, leaflets: 17, lLen: 64 },
        { baseRot: -178, len: 245, arch: -36, droop: 68, leaflets: 19, lLen: 70 },
        { baseRot: -118, len: 198, arch: -55, droop: 18, leaflets: 16, lLen: 60 },
        { baseRot: -44, len: 210, arch: -54, droop: 26, leaflets: 17, lLen: 64 },
        { baseRot: -146, len: 218, arch: -32, droop: 52, leaflets: 17, lLen: 62 },
      ].slice(0, spec.frondCount);

      const frondList: PalmTreeState['fronds'] = [];
      frondConfigs.forEach((fc, idx) => {
        const frondWrap = el('g', { class: 'palm-frond' }, crownGroup);
        const isLeftward = fc.baseRot < -90 || fc.baseRot > 90;
        frondWrap.appendChild(
          createCompoundFrond({
            length: fc.len * cs,
            arch: fc.arch * cs,
            droop: fc.droop * cs,
            dir: isLeftward ? -1 : 1,
            leaflets: fc.leaflets,
            leafletLen: fc.lLen * cs,
            gravityHang: 0.72,
            colors: spec.frondColors,
          }),
        );
        const rad = (fc.baseRot * Math.PI) / 180;
        frondList.push({
          node: frondWrap,
          baseAngle: isLeftward ? fc.baseRot + 180 : fc.baseRot,
          angle: 0,
          vel: 0,
          stiffness: 22.0 * rand(0.78, 1.32),
          damping: 4.1 * rand(0.84, 1.18),
          sensitivity: rand(0.75, 1.35) * (isLeftward ? -1 : 1),
          phase: idx * 1.37 + rand(0, 1.5),
          worldX: spec.crown.x + Math.cos(rad) * fc.len * cs * 0.75,
          worldY: spec.crown.y + Math.sin(rad) * fc.len * cs * 0.75,
        });
      });

      palmTrees.push({
        trunkNode: trunkGroup,
        crownNode: crownGroup,
        crownBaseX: p3.x,
        crownBaseY: p3.y,
        worldCrownX: spec.crown.x,
        worldCrownY: spec.crown.y,
        trunkAngle: 0,
        trunkVel: 0,
        crownLag: 0,
        crownLagVel: 0,
        windScale: spec.windScale,
        fronds: frondList,
      });
    });

    const fgFronds: Array<{ node: Element; baseAngle: number; angle: number; vel: number; stiffness: number; damping: number; phase: number; worldX: number; worldY: number; windSign: number }> = [];
    [
      { anchorX: -75, anchorY: 120, baseAngle: 18, length: 630, arch: -105, droop: 148, dir: 1, leaflets: 26, lLen: 158, worldX: 250, worldY: 220, windSign: 1 },
      { anchorX: -85, anchorY: 315, baseAngle: 6, length: 440, arch: -62, droop: 98, dir: 1, leaflets: 20, lLen: 118, worldX: 165, worldY: 340, windSign: 1 },
      { anchorX: 1995, anchorY: 165, baseAngle: -16, length: 650, arch: -110, droop: 155, dir: -1, leaflets: 26, lLen: 162, worldX: 1660, worldY: 255, windSign: -1 },
      { anchorX: 1995, anchorY: 945, baseAngle: 24, length: 430, arch: -58, droop: 52, dir: -1, leaflets: 19, lLen: 112, worldX: 1740, worldY: 880, windSign: -1 },
    ].forEach((s, idx) => {
      const anchor = el('g', { transform: `translate(${s.anchorX} ${s.anchorY})` }, fgLayer);
      const pivot = el('g', { class: 'fg-frond' }, anchor);
      pivot.appendChild(
        createCompoundFrond({
          length: s.length,
          arch: s.arch,
          droop: s.droop,
          dir: s.dir,
          leaflets: s.leaflets,
          leafletLen: s.lLen,
          gravityHang: 0.85,
          colors: { dark: 'var(--fg-frond-dark)', mid: 'var(--fg-frond-mid)', hi: 'var(--fg-frond-rim)' },
          cssClass: 'fg-frond-geometry',
        }),
      );
      fgFronds.push({
        node: pivot,
        baseAngle: s.baseAngle,
        angle: 0,
        vel: 0,
        stiffness: 18.0 * rand(0.85, 1.2),
        damping: 3.5 * rand(0.88, 1.15),
        phase: idx * 2.1,
        worldX: s.worldX,
        worldY: s.worldY,
        windSign: s.windSign,
      });
    });

    const seabirds = Array.from({ length: 3 }, () => {
      const g = el('g', { class: 'seabird', opacity: '0' }, birdsGroup);
      const leftWing = el('path', { fill: 'none', stroke: 'var(--bird-color)', 'stroke-width': '2.4', 'stroke-linecap': 'round' }, g);
      const rightWing = el('path', { fill: 'none', stroke: 'var(--bird-color)', 'stroke-width': '2.4', 'stroke-linecap': 'round' }, g);
      return { node: g, leftWing, rightWing, active: false, x: -100, y: 200, vx: 50, vy: 0, scale: 1, phase: rand(0, Math.PI * 2), flapTimer: 0 };
    });

    const launchSeabirdFlock = () => {
      const fromLeft = Math.random() > 0.4;
      const baseY = rand(155, 345);
      const count = Math.random() > 0.35 ? 2 : 3;
      for (let i = 0; i < count; i++) {
        const b = seabirds[i];
        if (b.active) continue;
        b.active = true;
        b.x = fromLeft ? -70 - i * rand(45, 85) : 1990 + i * rand(45, 85);
        b.y = baseY + i * rand(-26, 30);
        b.vx = (fromLeft ? 1 : -1) * rand(44, 66);
        b.vy = rand(-3.5, 3.5);
        b.scale = rand(0.62, 0.96);
        b.phase = rand(0, Math.PI * 2);
        b.flapTimer = rand(0, 6);
      }
    };

    const airMotes = Array.from({ length: 16 }, () => ({
      node: el('circle', { r: rand(1.1, 2.5).toFixed(1), fill: 'var(--mote-color)', opacity: '0.3' }, motesGroup),
      x: rand(0, 1920),
      y: rand(460, 980),
      vx: rand(6, 18),
      vy: rand(-4, 2),
      phase: rand(0, Math.PI * 2),
      baseOp: rand(0.14, 0.42),
    }));

    const windState = {
      activeGusts: [] as Array<{ startX: number; dir: number; speed: number; strength: number; elapsed: number; riseTime: number; decayTime: number; width: number }>,
      nextGustIn: rand(2.5, 5.5),
    };

    const triggerWindGust = (originX: number | null = null, strength: number | null = null) => {
      const dir = originX !== null ? (originX < 960 ? 1 : -1) : Math.random() > 0.35 ? -1 : 1;
      const startX = originX !== null ? originX : dir === 1 ? -200 : 2120;
      windState.activeGusts.push({
        startX,
        dir,
        speed: rand(520, 760),
        strength: strength ?? rand(0.75, 1.55),
        elapsed: 0,
        riseTime: rand(0.55, 0.95),
        decayTime: rand(2.4, 4.2),
        width: rand(480, 720),
      });
    };

    const sampleWindAt = (x: number, t: number) => {
      const [r1, r2, r3] = HARMONIC_RATIOS;
      const base =
        0.26 +
        Math.sin(t * 0.55 * r1 + x * 0.0018) * 0.24 +
        Math.sin(t * 0.55 * r2 - x * 0.0011) * 0.14 +
        Math.sin(t * 0.55 * r3 + x * 0.0024) * 0.08;
      let gustSum = 0;
      for (const g of windState.activeGusts) {
        const frontX = g.startX + g.dir * g.speed * g.elapsed;
        const dist = Math.abs(x - frontX);
        const spatialEnv = Math.exp(-(dist * dist) / (2 * g.width * g.width));
        const timeEnv =
          g.elapsed < g.riseTime
            ? smoothstep(g.elapsed / g.riseTime)
            : Math.exp(-((g.elapsed - g.riseTime) / g.decayTime) * 2.4);
        gustSum += g.dir * g.strength * spatialEnv * timeEnv;
      }
      return base + gustSum;
    };

    const waveEngine = {
      crashing: false,
      crashProgress: 0,
      crashDuration: 5.4,
      crashEnergy: 1.0,
      crashCenterX: 960,
      sprayFired: false,
      nextCrashIn: rand(3.0, 6.5),
      wetSheenLevel: 0.22,
    };

    const triggerWaveCrash = (centerX = rand(520, 1420), energy = rand(0.95, 1.38)) => {
      waveEngine.crashing = true;
      waveEngine.crashProgress = 0;
      waveEngine.crashDuration = rand(4.8, 6.4);
      waveEngine.crashEnergy = energy;
      waveEngine.crashCenterX = centerX;
      waveEngine.sprayFired = false;
    };

    const swell1El = svgEl.querySelector('#coast-swell-1')!;
    const swell1CrestEl = svgEl.querySelector('#coast-swell-crest-1')!;
    const swell2El = svgEl.querySelector('#coast-swell-2')!;
    const swell2CrestEl = svgEl.querySelector('#coast-swell-crest-2')!;
    const swell3El = svgEl.querySelector('#coast-swell-3')!;
    const swell3CrestEl = svgEl.querySelector('#coast-swell-crest-3')!;
    const waveTongueEl = svgEl.querySelector('#coast-wave-tongue')!;
    const waveCurlShadowEl = svgEl.querySelector('#coast-wave-curl-shadow')!;
    const waveCurlLipEl = svgEl.querySelector('#coast-wave-curl-lip')!;
    const foamMainEl = svgEl.querySelector('#coast-foam-main')!;
    const foamLaceEl = svgEl.querySelector('#coast-foam-lace')!;
    const wetSandSheenEl = svgEl.querySelector('#coast-wet-sheen')!;

    const updateOceanAndShorebreak = (t: number, dt: number) => {
      const [r1, r2, r3] = HARMONIC_RATIOS;
      const s1Top = buildWaveCurve(604 + Math.sin(t * 0.62) * 5.5, 22, 7.5, 3.8, 4.2, 7.5, t * 0.85, -t * 0.52 * r2);
      swell1El.setAttribute('d', `${s1Top} L2100,820 L-180,820 Z`);
      swell1CrestEl.setAttribute('d', s1Top);

      const s2Top = buildWaveCurve(658 + Math.sin(t * 0.74 * r2 + 1.1) * 7.0, 44, 9.5, 4.8, 3.8, 8.2, -t * 0.96, t * 0.65 * r1);
      swell2El.setAttribute('d', `${s2Top} L2100,850 L-180,850 Z`);
      swell2CrestEl.setAttribute('d', s2Top);

      const s3Top = buildWaveCurve(716 + Math.sin(t * 0.88 + 2.4) * 8.2, 68, 10.5, 5.2, 4.6, 9.5, t * 1.12, -t * 0.78 * r3);
      swell3El.setAttribute('d', `${s3Top} L2100,880 L-180,880 Z`);
      swell3CrestEl.setAttribute('d', s3Top);

      if (!waveEngine.crashing) {
        waveEngine.nextCrashIn -= dt;
        if (waveEngine.nextCrashIn <= 0) {
          triggerWaveCrash();
          waveEngine.nextCrashIn = rand(6.5, 13.5);
        }
      } else {
        waveEngine.crashProgress += dt / waveEngine.crashDuration;
        if (waveEngine.crashProgress >= 1) {
          waveEngine.crashing = false;
          waveEngine.crashProgress = 0;
        }
      }

      const lapWave = Math.sin(t * 1.15) * 0.5 + 0.5;
      const lapAdvance = lapWave * 22;
      let crashSwash = 0;
      let curlIntensity = 0;
      let foamOpacity = 0.62 + lapWave * 0.24;
      let laceLag = 14;

      if (waveEngine.crashing) {
        const p = waveEngine.crashProgress;
        const E = waveEngine.crashEnergy;
        if (p < 0.22) {
          const k = smoothstep(p / 0.22);
          curlIntensity = k * E;
          crashSwash = -12 * Math.sin(k * Math.PI);
        } else if (p < 0.48) {
          const k = (p - 0.22) / 0.26;
          const surge = 1 - Math.pow(1 - k, 2.6);
          curlIntensity = (1 - k) * E;
          crashSwash = surge * 74 * E;
          foamOpacity = lerp(0.95, 1.0, surge);
          if (!waveEngine.sprayFired && k > 0.08) {
            waveEngine.sprayFired = true;
            spawnSeaSpray(waveEngine.crashCenterX, Math.round(11 * E), E);
          }
          waveEngine.wetSheenLevel = Math.max(waveEngine.wetSheenLevel, 0.28 + surge * 0.68);
        } else {
          const recede = smoothstep((p - 0.48) / 0.52);
          crashSwash = (1 - recede) * 74 * E;
          foamOpacity = lerp(0.96, 0.48, recede);
          laceLag = 14 + recede * 28;
        }
      }

      waveEngine.wetSheenLevel = Math.max(0.16, waveEngine.wetSheenLevel - dt * 0.11);
      wetSandSheenEl.setAttribute('opacity', waveEngine.wetSheenLevel.toFixed(3));

      const totalAdvance = lapAdvance + crashSwash;
      const tonguePts: Array<{ x: number; y: number }> = [];
      const foamTopPts: Array<{ x: number; y: number }> = [];
      const foamBotPts: Array<{ x: number; y: number }> = [];
      const lacePts: Array<{ x: number; y: number }> = [];
      const curlPts: Array<{ x: number; y: number }> = [];

      for (let i = 0; i <= 28; i++) {
        const u = i / 28;
        const x = -180 + u * 2280;
        const baseShoreY = shorelineYAt(x);
        const distCenter = (x - waveEngine.crashCenterX) / 560;
        const localBoost = waveEngine.crashing ? Math.exp(-distCenter * distCenter) * 0.48 + 0.52 : 1.0;
        const scallop =
          Math.sin(u * Math.PI * 7.5 + t * 0.9) * 11 +
          Math.sin(u * Math.PI * 15.2 - t * 1.45) * 5.2 +
          Math.cos(u * Math.PI * 23.0 + t * 0.6) * 2.5;
        const swashY = baseShoreY + totalAdvance * localBoost + scallop;
        const foamThickness = 11 + (crashSwash * 0.28 + lapWave * 6) * localBoost + Math.sin(u * Math.PI * 19 + t * 1.8) * 3.8;
        tonguePts.push({ x, y: swashY - foamThickness * 0.45 });
        foamTopPts.push({ x, y: swashY - foamThickness });
        foamBotPts.push({ x, y: swashY });
        lacePts.push({ x, y: swashY - foamThickness - laceLag + Math.sin(u * Math.PI * 13 - t * 1.2) * 4 });
        curlPts.push({ x, y: baseShoreY - 22 - curlIntensity * 14 * localBoost + Math.sin(u * Math.PI * 5.2 + t * 0.7) * 6 });
      }

      waveTongueEl.setAttribute('d', `${toSmoothPath(tonguePts)} L2100,665 L-180,665 Z`);
      const foamTopStr = toSmoothPath(foamTopPts);
      const foamBotStr = toSmoothPath([...foamBotPts].reverse()).replace(/^M/, ' L');
      foamMainEl.setAttribute('d', `${foamTopStr}${foamBotStr} Z`);
      foamMainEl.setAttribute('opacity', clamp(foamOpacity, 0.35, 0.98).toFixed(3));
      foamLaceEl.setAttribute('d', toSmoothPath(lacePts));
      foamLaceEl.setAttribute('opacity', clamp(foamOpacity * 0.65, 0.15, 0.72).toFixed(3));

      if (curlIntensity > 0.02) {
        const curlTop = toSmoothPath(curlPts);
        const curlBot = [...curlPts].reverse().map((p) => ({ x: p.x, y: p.y + 6 + curlIntensity * 14 }));
        const curlShadowBot = [...curlPts].reverse().map((p) => ({ x: p.x, y: p.y + 14 + curlIntensity * 22 }));
        waveCurlLipEl.setAttribute('d', `${curlTop}${toSmoothPath(curlBot).replace(/^M/, ' L')} Z`);
        waveCurlLipEl.setAttribute('opacity', (curlIntensity * 0.88).toFixed(3));
        waveCurlShadowEl.setAttribute('d', `${curlTop}${toSmoothPath(curlShadowBot).replace(/^M/, ' L')} Z`);
        waveCurlShadowEl.setAttribute('opacity', (curlIntensity * 0.3).toFixed(3));
      } else {
        waveCurlLipEl.setAttribute('opacity', '0');
        waveCurlShadowEl.setAttribute('opacity', '0');
      }

      for (const p of sprayParticles) {
        if (!p.active) continue;
        p.life += dt;
        if (p.life >= p.maxLife) {
          p.active = false;
          p.node.setAttribute('opacity', '0');
          continue;
        }
        p.vy += 260 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.node.setAttribute('cx', p.x.toFixed(1));
        p.node.setAttribute('cy', p.y.toFixed(1));
        p.node.setAttribute('opacity', (Math.sin((p.life / p.maxLife) * Math.PI) * 0.88).toFixed(3));
      }
    };

    const pointer = { active: false, targetX: 0, targetY: 0, x: 0, y: 0, vx: 0, vy: 0, svgX: 960, svgY: 540, svgVx: 0, svgVy: 0, lastMoveTime: 0 };

    const clientToSvg = (clientX: number, clientY: number) => {
      const rect = svgEl.getBoundingClientRect();
      const scale = Math.max(rect.width / 1920, rect.height / 1080);
      const offsetX = (rect.width - 1920 * scale) * 0.5;
      const offsetY = (rect.height - 1080 * scale) * 0.5;
      return { x: (clientX - rect.left - offsetX) / scale, y: (clientY - rect.top - offsetY) / scale };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (cyclingActiveRef.current) return;
      const w = Math.max(window.innerWidth, 1);
      const h = Math.max(window.innerHeight, 1);
      pointer.active = true;
      pointer.lastMoveTime = performance.now();
      pointer.targetX = clamp((e.clientX / w) * 2 - 1, -1, 1);
      pointer.targetY = clamp((e.clientY / h) * 2 - 1, -1, 1);
      const pt = clientToSvg(e.clientX, e.clientY);
      pointer.svgVx = clamp(pt.x - pointer.svgX, -140, 140);
      pointer.svgVy = clamp(pt.y - pointer.svgY, -140, 140);
      pointer.svgX = pt.x;
      pointer.svgY = pt.y;

      if (!reducedMotion && Math.hypot(pointer.svgVx, pointer.svgVy) > 2.5) {
        for (const tree of palmTrees) {
          const distCrown = Math.hypot(pt.x - tree.worldCrownX, pt.y - tree.worldCrownY);
          if (distCrown < 340) {
            tree.trunkVel += pointer.svgVx * (1 - distCrown / 340) * 0.016;
            for (const f of tree.fronds) {
              const d = Math.hypot(pt.x - f.worldX, pt.y - f.worldY);
              if (d < 220) {
                f.vel = clamp(f.vel + (pointer.svgVx * 0.14 + pointer.svgVy * 0.06) * (1 - d / 220) * f.sensitivity, -95, 95);
              }
            }
          }
        }
        for (const fg of fgFronds) {
          const d = Math.hypot(pt.x - fg.worldX, pt.y - fg.worldY);
          if (d < 360) {
            fg.vel = clamp(fg.vel + (pointer.svgVx * 0.16 + pointer.svgVy * 0.12) * (1 - d / 360) * fg.windSign, -85, 85);
          }
        }
      }
    };

    const onEmptyBackgroundClick = (e: MouseEvent) => {
      if (reducedMotion || cyclingActiveRef.current) return;
      const target = e.target as Element | null;
      if (target?.closest('a, button, input, select, textarea, [role="button"], .interactive-surface, .coastal-time-hud')) return;
      const pt = clientToSvg(e.clientX, e.clientY);
      if (pt.y >= 530 && pt.y <= 885) {
        triggerWaveCrash(clamp(pt.x, 220, 1700), rand(1.18, 1.52));
      } else {
        triggerWindGust(pt.x, rand(1.15, 1.85));
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('click', onEmptyBackgroundClick);

    const layers = {
      sky: svgEl.querySelector('#coast-layer-sky')!,
      cloudsFar: farLayer,
      cloudsMid: midLayer,
      oceanDeep: svgEl.querySelector('#coast-layer-ocean-deep')!,
      oceanSwells: svgEl.querySelector('#coast-layer-ocean-swells')!,
      beach: svgEl.querySelector('#coast-layer-beach')!,
      shorebreak: svgEl.querySelector('#coast-layer-shorebreak')!,
      palmsMid: palmsLayer,
      ambientLife: svgEl.querySelector('#coast-layer-ambient')!,
      foreground: fgLayer,
    };
    const waterGlintGroup = svgEl.querySelector('#coast-water-glint')!;
    const sunRays = svgEl.querySelector('#coast-sun-rays');

    updateOceanAndShorebreak(0, 0.016);

    let lastTime = performance.now();
    let elapsed = 0;
    let nextBirdIn = rand(4.0, 9.0);
    let rafId = 0;

    const renderFrame = (now: number) => {
      rafId = requestAnimationFrame(renderFrame);
      if (cyclingActiveRef.current || document.hidden) {
        lastTime = now;
        return;
      }

      const dt = Math.min((now - lastTime) * 0.001, 0.05);
      lastTime = now;

      if (reducedMotion) {
        waterGlintGroup.setAttribute('transform', `translate(${celestialXRef.current.toFixed(1)} 0)`);
        return;
      }

      elapsed += dt;
      const t = elapsed;

      const isIdle = !pointer.active || now - pointer.lastMoveTime > 4500;
      const goalX = isIdle ? Math.sin(t * 0.24) * 0.14 : pointer.targetX;
      const goalY = isIdle ? Math.cos(t * 0.19) * 0.09 : pointer.targetY;
      pointer.vx += ((goalX - pointer.x) * 28 - pointer.vx * 8.5) * dt;
      pointer.vy += ((goalY - pointer.y) * 28 - pointer.vy * 8.5) * dt;
      pointer.x += pointer.vx * dt;
      pointer.y += pointer.vy * dt;

      const px = pointer.x;
      const py = pointer.y;
      layers.sky.setAttribute('transform', `translate(${(-px * 10).toFixed(2)} ${(-py * 6).toFixed(2)})`);
      layers.cloudsFar.setAttribute('transform', `translate(${(-px * 22).toFixed(2)} ${(-py * 12).toFixed(2)})`);
      layers.cloudsMid.setAttribute('transform', `translate(${(-px * 46).toFixed(2)} ${(-py * 25).toFixed(2)})`);
      layers.oceanDeep.setAttribute('transform', `translate(${(-px * 20).toFixed(2)} ${(-py * 9).toFixed(2)})`);
      layers.oceanSwells.setAttribute('transform', `translate(${(-px * 36).toFixed(2)} ${(-py * 17).toFixed(2)})`);
      layers.beach.setAttribute('transform', `translate(${(-px * 52).toFixed(2)} ${(-py * 23).toFixed(2)})`);
      layers.shorebreak.setAttribute('transform', `translate(${(-px * 52).toFixed(2)} ${(-py * 23).toFixed(2)})`);
      layers.palmsMid.setAttribute('transform', `translate(${(-px * 68).toFixed(2)} ${(-py * 35).toFixed(2)})`);
      layers.ambientLife.setAttribute('transform', `translate(${(-px * 48).toFixed(2)} ${(-py * 24).toFixed(2)})`);
      layers.foreground.setAttribute(
        'transform',
        `translate(${(-px * 132).toFixed(2)} ${(-py * 82).toFixed(2)}) rotate(${(px * 0.55).toFixed(3)} 960 540)`,
      );

      const starOp = parseFloat(root.style.getPropertyValue('--star-opacity')) || 0;
      if (starOp > 0.02) {
        for (const s of stars) {
          s.node.setAttribute('opacity', (s.baseOp * (0.58 + 0.42 * Math.sin(t * s.freq + s.phase))).toFixed(3));
        }
      }
      if (sunRays) {
        sunRays.setAttribute('opacity', (0.24 + 0.14 * Math.sin(t * 0.45) + 0.06 * Math.sin(t * 0.45 * 1.618)).toFixed(3));
      }

      for (const c of clouds) {
        c.x += c.speed * dt;
        if (c.x > c.maxX) c.x = c.minX;
        const bobY = c.y + Math.sin(t * 0.32 + c.phase) * c.bobAmp;
        const breathScale = c.scale * (1 + Math.sin(t * 0.22 + c.phase * 1.3) * 0.012);
        c.node.setAttribute('transform', `translate(${c.x.toFixed(1)} ${bobY.toFixed(1)}) scale(${breathScale.toFixed(4)})`);
        if (c.crownNode) c.crownNode.setAttribute('opacity', (0.82 + 0.16 * Math.sin(t * 0.4 + c.phase)).toFixed(3));
      }

      waterGlintGroup.setAttribute('transform', `translate(${(celestialXRef.current + px * 58).toFixed(1)} 0)`);
      for (const g of glints) {
        const shimmer = 0.5 + 0.5 * Math.sin(t * g.freq + g.phase) * Math.cos(t * g.freq * 0.618 + g.phase * 0.7);
        g.node.setAttribute('cx', (g.baseX + Math.sin(t * 0.9 + g.phase) * g.driftAmp).toFixed(1));
        g.node.setAttribute('rx', (g.rx * (0.68 + 0.52 * shimmer)).toFixed(1));
        g.node.setAttribute('opacity', (0.16 + 0.82 * shimmer).toFixed(3));
      }

      updateOceanAndShorebreak(t, dt);

      windState.nextGustIn -= dt;
      if (windState.nextGustIn <= 0) {
        triggerWindGust();
        windState.nextGustIn = rand(5.0, 12.0);
      }
      for (let i = windState.activeGusts.length - 1; i >= 0; i--) {
        const g = windState.activeGusts[i];
        g.elapsed += dt;
        if (g.elapsed > g.riseTime + g.decayTime * 2.6) windState.activeGusts.splice(i, 1);
      }

      for (const tree of palmTrees) {
        const localWind = sampleWindAt(tree.worldCrownX, t) * tree.windScale;
        tree.trunkVel += ((localWind * 2.4 - tree.trunkAngle) * 11.5 - tree.trunkVel * 3.1) * dt;
        tree.trunkAngle += tree.trunkVel * dt;
        tree.trunkNode.setAttribute('transform', `rotate(${tree.trunkAngle.toFixed(3)})`);

        tree.crownLagVel += ((localWind * 1.9 - tree.crownLag) * 16 - tree.crownLagVel * 3.8) * dt;
        tree.crownLag += tree.crownLagVel * dt;
        tree.crownNode.setAttribute(
          'transform',
          `translate(${tree.crownBaseX.toFixed(1)} ${tree.crownBaseY.toFixed(1)}) rotate(${tree.crownLag.toFixed(3)})`,
        );

        for (const f of tree.fronds) {
          const flutter = Math.sin(t * 2.9 + f.phase) * 0.45 + Math.sin(t * 4.7 * 1.618 + f.phase) * 0.25;
          const targetFrond = (localWind * 5.8 + flutter * (0.6 + Math.abs(localWind) * 1.3)) * f.sensitivity;
          f.vel += ((targetFrond - f.angle) * f.stiffness - f.vel * f.damping) * dt;
          f.angle += f.vel * dt;
          f.node.setAttribute('transform', `rotate(${(f.baseAngle + f.angle).toFixed(3)})`);
        }
      }

      for (const fg of fgFronds) {
        const localWind = sampleWindAt(fg.worldX, t);
        const microFlutter = Math.sin(t * 2.2 + fg.phase) * 0.65 + Math.sin(t * 3.55 + fg.phase * 1.618) * 0.35;
        const target = (localWind * 4.2 + microFlutter) * fg.windSign;
        fg.vel += ((target - fg.angle) * fg.stiffness - fg.vel * fg.damping) * dt;
        fg.angle += fg.vel * dt;
        fg.node.setAttribute('transform', `rotate(${(fg.baseAngle + fg.angle).toFixed(3)})`);
      }

      for (const blade of grassBlades) {
        const w = sampleWindAt(blade.bx, t);
        const sway = (w * 26 + Math.sin(t * 3.4 + blade.phase) * 5.5) * blade.flex;
        const tipX = blade.bx + blade.baseLean + sway;
        const tipY = blade.by - blade.h + Math.abs(sway) * 0.14;
        const ctrlX = blade.bx + blade.baseLean * 0.42 + sway * 0.35;
        const ctrlY = blade.by - blade.h * 0.58;
        blade.node.setAttribute(
          'd',
          `M${blade.bx.toFixed(1)},${blade.by.toFixed(1)} Q${ctrlX.toFixed(1)},${ctrlY.toFixed(1)} ${tipX.toFixed(1)},${tipY.toFixed(1)}`,
        );
      }

      nextBirdIn -= dt;
      if (nextBirdIn <= 0) {
        launchSeabirdFlock();
        nextBirdIn = rand(12.0, 20.0);
      }
      for (const b of seabirds) {
        if (!b.active) continue;
        b.x += b.vx * dt;
        b.flapTimer += dt;
        const cycle = (b.flapTimer + b.phase) % 5.2;
        const flapEnv = cycle < 1.6 ? Math.sin((cycle / 1.6) * Math.PI) : 0.12;
        const wingBeat = Math.sin(t * 7.8 + b.phase) * 9.5 * flapEnv;
        b.y += (b.vy + Math.sin(t * 1.4 + b.phase) * 0.35) * dt;
        b.leftWing.setAttribute('d', `M0,0 Q-9,${(-6 + wingBeat * 0.7).toFixed(1)} -20,${(2 + wingBeat).toFixed(1)}`);
        b.rightWing.setAttribute('d', `M0,0 Q9,${(-6 + wingBeat * 0.7).toFixed(1)} 20,${(2 + wingBeat).toFixed(1)}`);
        b.node.setAttribute(
          'transform',
          `translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) scale(${(b.scale * (b.vx >= 0 ? 1 : -1)).toFixed(3)} ${b.scale.toFixed(3)}) rotate(${(Math.sin(t * 0.8 + b.phase) * 6).toFixed(1)})`,
        );
        b.node.setAttribute('opacity', (clamp(Math.min(b.x + 40, 1960 - b.x) / 140, 0, 1) * 0.68).toFixed(3));
        if (b.x < -160 || b.x > 2080) {
          b.active = false;
          b.node.setAttribute('opacity', '0');
        }
      }

      for (const m of airMotes) {
        const w = sampleWindAt(m.x, t);
        m.x += (m.vx + w * 24) * dt;
        m.y += (m.vy + Math.sin(t * 1.2 + m.phase) * 6) * dt;
        if (m.x > 1960) m.x = -40;
        if (m.x < -40) m.x = 1960;
        if (m.y < 430) m.y = 980;
        if (m.y > 1020) m.y = 460;
        m.node.setAttribute('cx', m.x.toFixed(1));
        m.node.setAttribute('cy', m.y.toFixed(1));
        m.node.setAttribute('opacity', (m.baseOp * (0.45 + 0.55 * Math.sin(t * 1.8 + m.phase))).toFixed(3));
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('click', onEmptyBackgroundClick);
    };
  }, []);

  return (
    <>
      <div ref={rootRef} className="coastal-bg-root" aria-hidden="true">
        <svg
          ref={svgRef}
          id="coast-svg"
          viewBox="0 0 1920 1080"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="coast-grad-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--sky-zenith)" />
              <stop offset="56%" stopColor="var(--sky-mid)" />
              <stop offset="100%" stopColor="var(--sky-horizon)" />
            </linearGradient>
            <linearGradient id="coast-grad-horizon-haze" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--haze-color)" stopOpacity="0" />
              <stop offset="55%" stopColor="var(--haze-color)" stopOpacity="0.58" />
              <stop offset="100%" stopColor="var(--haze-color)" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="coast-grad-sun-halo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--celestial-core)" stopOpacity="0.95" />
              <stop offset="16%" stopColor="var(--celestial-glow)" stopOpacity="0.65" />
              <stop offset="45%" stopColor="var(--celestial-halo)" stopOpacity="0.22" />
              <stop offset="100%" stopColor="var(--celestial-halo)" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="coast-grad-moon-halo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f3f7ff" stopOpacity="0.92" />
              <stop offset="20%" stopColor="#c9defa" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#8ab0e6" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#8ab0e6" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="coast-grad-light-ray" x1="0.5" y1="0" x2="0.5" y2="1">
              <stop offset="0%" stopColor="var(--celestial-glow)" stopOpacity="0.26" />
              <stop offset="100%" stopColor="var(--celestial-glow)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="coast-grad-cloud-body" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--cloud-hi)" />
              <stop offset="58%" stopColor="var(--cloud-mid)" />
              <stop offset="100%" stopColor="var(--cloud-shadow)" />
            </linearGradient>
            <linearGradient id="coast-grad-cloud-crown" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--cloud-hi)" stopOpacity="0.95" />
              <stop offset="100%" stopColor="var(--cloud-mid)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="coast-grad-cloud-under" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--cloud-shadow)" stopOpacity="0.12" />
              <stop offset="100%" stopColor="var(--cloud-shadow)" stopOpacity="0.72" />
            </linearGradient>
            <linearGradient id="coast-grad-cloud-far" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--cloud-far)" stopOpacity="0.78" />
              <stop offset="100%" stopColor="var(--haze-color)" stopOpacity="0.18" />
            </linearGradient>
            <linearGradient id="coast-grad-ocean-deep" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--ocean-horizon)" />
              <stop offset="38%" stopColor="var(--ocean-deep)" />
              <stop offset="100%" stopColor="var(--ocean-mid)" />
            </linearGradient>
            <linearGradient id="coast-grad-swell-1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--ocean-deep)" stopOpacity="0.88" />
              <stop offset="45%" stopColor="var(--ocean-mid)" stopOpacity="0.92" />
              <stop offset="100%" stopColor="var(--ocean-shallow)" stopOpacity="0.85" />
            </linearGradient>
            <linearGradient id="coast-grad-swell-2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--ocean-mid)" stopOpacity="0.82" />
              <stop offset="40%" stopColor="var(--ocean-shallow)" stopOpacity="0.9" />
              <stop offset="100%" stopColor="var(--ocean-crest)" stopOpacity="0.72" />
            </linearGradient>
            <linearGradient id="coast-grad-swell-3" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--ocean-shallow)" stopOpacity="0.78" />
              <stop offset="65%" stopColor="var(--ocean-crest)" stopOpacity="0.76" />
              <stop offset="100%" stopColor="var(--foam-soft)" stopOpacity="0.35" />
            </linearGradient>
            <linearGradient id="coast-grad-glint-column" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--glint-color)" stopOpacity="0.58" />
              <stop offset="50%" stopColor="var(--glint-color)" stopOpacity="0.22" />
              <stop offset="100%" stopColor="var(--glint-color)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="coast-grad-wave-tongue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--ocean-shallow)" stopOpacity="0.92" />
              <stop offset="65%" stopColor="var(--ocean-crest)" stopOpacity="0.76" />
              <stop offset="100%" stopColor="var(--foam-soft)" stopOpacity="0.65" />
            </linearGradient>
            <linearGradient id="coast-grad-foam-wash" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--foam-soft)" stopOpacity="0.32" />
              <stop offset="65%" stopColor="var(--foam-bright)" stopOpacity="0.86" />
              <stop offset="100%" stopColor="var(--foam-bright)" stopOpacity="0.98" />
            </linearGradient>
            <linearGradient id="coast-grad-sand-dry" x1="0.25" y1="0" x2="0.65" y2="1">
              <stop offset="0%" stopColor="var(--sand-mid)" />
              <stop offset="32%" stopColor="var(--sand-dry)" />
              <stop offset="78%" stopColor="var(--sand-mid)" />
              <stop offset="100%" stopColor="var(--sand-shadow)" />
            </linearGradient>
            <linearGradient id="coast-grad-sand-wet" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--sand-wet)" stopOpacity="0.88" />
              <stop offset="62%" stopColor="var(--sand-wet)" stopOpacity="0.52" />
              <stop offset="100%" stopColor="var(--sand-wet)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="coast-grad-wet-sheen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--sand-sheen)" stopOpacity="0.68" />
              <stop offset="45%" stopColor="var(--celestial-glow)" stopOpacity="0.28" />
              <stop offset="100%" stopColor="var(--sand-sheen)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="coast-grad-palm-shadow" x1="0" y1="0" x2="1" y2="0.3">
              <stop offset="0%" stopColor="#1b140d" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#1b140d" stopOpacity="0" />
            </linearGradient>
            <pattern id="coast-sand-grain" width="120" height="120" patternUnits="userSpaceOnUse">
              <circle cx="11" cy="18" r="1.1" fill="#6b4e2e" opacity="0.11" />
              <circle cx="34" cy="9" r="0.8" fill="#ffffff" opacity="0.16" />
              <circle cx="52" cy="27" r="1.2" fill="#5e4326" opacity="0.09" />
              <circle cx="83" cy="14" r="0.9" fill="#ffffff" opacity="0.15" />
              <circle cx="106" cy="31" r="1.0" fill="#6b4e2e" opacity="0.1" />
              <circle cx="22" cy="49" r="0.9" fill="#ffffff" opacity="0.14" />
              <circle cx="47" cy="63" r="1.3" fill="#5e4326" opacity="0.09" />
              <circle cx="95" cy="58" r="1.1" fill="#ffffff" opacity="0.14" />
              <circle cx="16" cy="86" r="1.2" fill="#5e4326" opacity="0.1" />
              <circle cx="88" cy="103" r="1.2" fill="#5e4326" opacity="0.09" />
            </pattern>
            <linearGradient id="coast-grad-trunk-main" x1="0" y1="0" x2="1" y2="0.1">
              <stop offset="0%" stopColor="var(--palm-trunk-hi)" />
              <stop offset="44%" stopColor="var(--palm-trunk-mid)" />
              <stop offset="100%" stopColor="var(--palm-trunk-dark)" />
            </linearGradient>
            <linearGradient id="coast-grad-trunk-far" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--palm-trunk-hi)" stopOpacity="0.72" />
              <stop offset="100%" stopColor="var(--palm-trunk-dark)" stopOpacity="0.72" />
            </linearGradient>
            <clipPath id="coast-clip-ocean-band">
              <rect x="-200" y="538" width="2320" height="580" />
            </clipPath>
          </defs>

          <g id="coast-layer-sky" className="parallax-layer">
            <rect x="-180" y="-120" width="2280" height="740" fill="url(#coast-grad-sky)" />
            <g id="coast-starfield" opacity="var(--star-opacity)" />
            <g id="coast-sun-group" opacity="var(--sun-opacity)">
              <circle cx="0" cy="0" r="390" fill="url(#coast-grad-sun-halo)" />
              <g id="coast-sun-rays" opacity="0.34">
                <polygon points="-28,0 28,0 135,540 -135,540" fill="url(#coast-grad-light-ray)" transform="rotate(-22)" />
                <polygon points="-20,0 20,0 92,520 -92,520" fill="url(#coast-grad-light-ray)" transform="rotate(8)" />
                <polygon points="-24,0 24,0 118,560 -118,560" fill="url(#coast-grad-light-ray)" transform="rotate(31)" />
              </g>
              <circle cx="0" cy="0" r="68" fill="var(--celestial-glow)" opacity="0.45" />
              <circle cx="0" cy="0" r="44" fill="var(--celestial-core)" />
            </g>
            <g id="coast-moon-group" opacity="var(--moon-opacity)">
              <circle cx="0" cy="0" r="240" fill="url(#coast-grad-moon-halo)" />
              <circle cx="0" cy="0" r="34" fill="#f4f8ff" />
              <path d="M-12,-14 C-4,-19 8,-14 11,-4 C14,6 6,16 -4,15 C-14,14 -18,4 -14,-5 Z" fill="#cbd9ee" opacity="0.32" />
              <circle cx="11" cy="10" r="8" fill="#c2d2ea" opacity="0.26" />
            </g>
            <rect x="-180" y="420" width="2280" height="190" fill="url(#coast-grad-horizon-haze)" opacity="var(--haze-opacity)" />
          </g>

          <g id="coast-clouds-far" className="parallax-layer" />
          <g id="coast-clouds-mid" className="parallax-layer" />

          <g id="coast-layer-ocean-deep" className="parallax-layer" clipPath="url(#coast-clip-ocean-band)">
            <rect x="-180" y="540" width="2280" height="310" fill="url(#coast-grad-ocean-deep)" />
            <rect x="-180" y="538" width="2280" height="22" fill="var(--haze-color)" opacity="0.34" />
            <g id="coast-water-glint" opacity="var(--glint-opacity)">
              <polygon points="-48,542 48,542 230,785 -230,785" fill="url(#coast-grad-glint-column)" />
              <g id="coast-glint-sparkles" />
            </g>
          </g>

          <g id="coast-layer-ocean-swells" className="parallax-layer">
            <path id="coast-swell-1" fill="url(#coast-grad-swell-1)" />
            <path id="coast-swell-crest-1" fill="none" stroke="var(--foam-soft)" strokeWidth="2" strokeLinecap="round" opacity="0.35" />
            <path id="coast-swell-2" fill="url(#coast-grad-swell-2)" />
            <path id="coast-swell-crest-2" fill="none" stroke="var(--foam-bright)" strokeWidth="2.4" strokeLinecap="round" opacity="0.45" />
            <path id="coast-swell-3" fill="url(#coast-grad-swell-3)" />
            <path id="coast-swell-crest-3" fill="none" stroke="var(--foam-bright)" strokeWidth="2.8" strokeLinecap="round" opacity="0.56" />
          </g>

          <g id="coast-layer-beach" className="parallax-layer">
            <path d="M-180,782 C260,806 690,796 1120,762 C1460,735 1740,712 2100,695 L2100,1220 L-180,1220 Z" fill="url(#coast-grad-sand-dry)" />
            <path d="M-160,925 C340,958 840,910 1320,860 C1620,828 1860,810 2100,805 L2100,1220 L-180,1220 Z" fill="var(--sand-mid)" opacity="0.36" />
            <path d="M-180,782 C260,806 690,796 1120,762 C1460,735 1740,712 2100,695 L2100,1220 L-180,1220 Z" fill="url(#coast-sand-grain)" />
            <path d="M-180,774 C260,798 690,788 1120,754 C1460,727 1740,705 2100,688 L2100,772 C1740,792 1450,816 1110,844 C680,878 240,890 -180,862 Z" fill="url(#coast-grad-sand-wet)" />
            <path id="coast-wet-sheen" d="M-180,776 C260,800 690,790 1120,756 C1460,729 1740,707 2100,690 L2100,796 C1740,818 1450,842 1110,870 C680,906 240,918 -180,890 Z" fill="url(#coast-grad-wet-sheen)" opacity="0.18" />
            <g>
              <ellipse cx="1430" cy="908" rx="145" ry="22" fill="url(#coast-grad-palm-shadow)" transform="rotate(-5 1430 908)" />
              <ellipse cx="1585" cy="872" rx="130" ry="18" fill="url(#coast-grad-palm-shadow)" transform="rotate(-7 1585 872)" />
              <ellipse cx="322" cy="828" rx="82" ry="12" fill="url(#coast-grad-palm-shadow)" transform="rotate(3 322 828)" />
            </g>
            <g id="coast-dune-grass" />
          </g>

          <g id="coast-layer-shorebreak" className="parallax-layer">
            <path id="coast-wave-tongue" fill="url(#coast-grad-wave-tongue)" opacity="0.88" />
            <path id="coast-wave-curl-shadow" fill="var(--ocean-deep)" opacity="0.22" />
            <path id="coast-wave-curl-lip" fill="var(--foam-bright)" opacity="0.85" />
            <path id="coast-foam-main" fill="url(#coast-grad-foam-wash)" opacity="0.92" />
            <path id="coast-foam-lace" fill="none" stroke="var(--foam-bright)" strokeWidth="3.2" strokeLinecap="round" strokeDasharray="18 14 7 19 26 11" opacity="0.58" />
            <g id="coast-sea-spray" />
          </g>

          <g id="coast-palms-mid" className="parallax-layer" />
          <g id="coast-layer-ambient" className="parallax-layer">
            <g id="coast-seabirds" />
            <g id="coast-air-motes" />
          </g>
          <g id="coast-fg-frame" className="parallax-layer" />
        </svg>
      </div>

      <div className={`coastal-time-hud${expanded ? ' expanded' : ''}${liveMode ? '' : ' manual'}`}>
        <div className="coastal-time-row">
          <button
            type="button"
            className="coastal-time-toggle"
            title="Live IRL time — click to preview 24h cycle"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
          >
            <span className="coastal-live-dot" aria-hidden="true" />
            <span className="coastal-time-readout">{formatHour24(hour)}</span>
            <span className="coastal-phase-label">{phaseLabel}</span>
          </button>

          <div className="coastal-scrubber-wrap">
            <input
              type="range"
              className="coastal-time-slider"
              min={0}
              max={23.98}
              step={0.05}
              value={Number(hour.toFixed(2))}
              onChange={(e) => setManualHour(parseFloat(e.target.value))}
              aria-label="Preview time of day"
            />
            <button type="button" className="coastal-live-btn" onClick={resetToLive}>
              Live
            </button>
          </div>
        </div>

        <div className="coastal-scroll-hairline" aria-hidden="true">
          <div ref={scrollBarRef} className="coastal-scroll-hairline-fill" />
        </div>
      </div>
    </>
  );
};
