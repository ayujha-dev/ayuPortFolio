'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/context/ThemeContext';

const VERTEX_SHADER = `
  attribute vec3 aWavePos;
  attribute vec3 aLatticePos;
  attribute vec3 aClosePos;
  attribute float aSeed;
  attribute float aSize;
  attribute float aBokeh;
  attribute float aColorDelay;
  attribute float aTwinkleMask;
  attribute float aTwinklePhase;
  attribute float aTwinkleSpeed;

  uniform float uTime;
  uniform float uScroll;
  uniform float uIsHome;
  uniform float uReducedMotion;
  uniform vec2 uPointer;
  uniform vec2 uTilt;
  uniform vec2 uResolution;
  uniform float uPixelRatio;
  uniform float uFormScale;

  varying float vSeed;
  varying float vBokeh;
  varying float vAlpha;
  varying float vPhase;
  varying float vColorMix;
  varying float vTwinkleAlpha;

  vec3 curlOffset(vec3 p, float t, float seed) {
    float s = seed * 6.2831853;
    return vec3(
      sin(p.y * 1.15 + t * 0.55 + s) * cos(p.z * 0.95 + t * 0.4),
      cos(p.x * 1.1 - t * 0.5 + s) * sin(p.z * 1.1 + t * 0.45),
      sin(p.x * 0.95 + p.y * 0.95 + t * 0.48 + s)
    );
  }

  float smoothRange(float edge0, float edge1, float x) {
    float t = clamp((x - edge0) / max(0.0001, edge1 - edge0), 0.0, 1.0);
    return t * t * (3.0 - 2.0 * t);
  }

  vec3 rotateXY(vec3 p, vec2 tilt) {
    float cy = cos(tilt.x);
    float sy = sin(tilt.x);
    float cx = cos(tilt.y);
    float sx = sin(tilt.y);
    vec3 r1 = vec3(p.x * cy + p.z * sy, p.y, -p.x * sy + p.z * cy);
    return vec3(r1.x, r1.y * cx - r1.z * sx, r1.y * sx + r1.z * cx);
  }

  void main() {
    float s = clamp(uScroll, 0.0, 1.0);
    float staggeredS = clamp((s - aSeed * 0.035) / 0.965, 0.0, 1.0);

    vec3 targetPos;
    float disperseAmt = 0.0;
    float baseAlpha = 0.88;

    // Scale emblem & wave geometry proportionally to viewport width/aspect
    vec3 heroScaled = position * uFormScale;
    vec3 waveScaled = aWavePos * vec3(max(1.0, uFormScale), 1.0, 1.0);
    vec3 latticeScaled = aLatticePos * vec3(max(1.0, uFormScale), 1.0, 1.0);
    vec3 closeScaled = aClosePos * mix(1.0, uFormScale, 0.72);

    if (uIsHome < 0.5) {
      targetPos = rotateXY(latticeScaled, uTilt * 0.25);
      disperseAmt = 0.14;
      baseAlpha = 0.38;
    } else {
      float w1 = smoothRange(0.14, 0.34, staggeredS);
      float w2 = smoothRange(0.48, 0.66, staggeredS);
      float w3 = smoothRange(0.78, 0.94, staggeredS);

      float heroDeconstruct = smoothRange(0.14, 0.25, s) * (1.0 - smoothRange(0.27, 0.40, s));
      float midFlutter = smoothRange(0.52, 0.60, s) * (1.0 - smoothRange(0.62, 0.72, s)) * 0.35;
      float endGather = smoothRange(0.78, 0.85, s) * (1.0 - smoothRange(0.87, 0.96, s)) * 0.35;
      disperseAmt = heroDeconstruct * 0.32 + midFlutter * 0.2 + endGather * 0.24;

      vec3 heroTilted = rotateXY(heroScaled, uTilt * 0.32);
      vec3 closeTilted = rotateXY(closeScaled, uTilt * 0.52);

      targetPos = mix(heroTilted, waveScaled, w1);
      targetPos = mix(targetPos, latticeScaled, w2);
      targetPos = mix(targetPos, closeTilted, w3);

      float midDim = smoothRange(0.20, 0.34, s) * (1.0 - smoothRange(0.76, 0.90, s));
      baseAlpha = mix(0.92, 0.34, midDim);
    }

    vec3 cNoise = curlOffset(targetPos, uTime, aSeed);
    vec3 pos = targetPos + cNoise * (0.025 + disperseAmt * 0.36);

    // Slightly stronger pointer repulsion + swirl in view space
    vec2 aspect = vec2(uResolution.x / max(1.0, uResolution.y), 1.0);
    vec2 pointerWorld = uPointer * vec2(2.65 * aspect.x * 0.52, 1.85);
    vec2 d = pos.xy - pointerWorld;
    float dist = length(d);
    float swirl = smoothstep(1.55, 0.0, dist);
    vec2 tangent = vec2(-d.y, d.x);
    pos.xy += (normalize(d + vec2(0.0001)) * 0.36 + tangent * 0.32) * swirl;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Selective slow twinkle (~30% of particles, frozen under reduced motion)
    float twinkleWave = uReducedMotion > 0.5
      ? 0.5
      : (0.5 + 0.5 * sin(uTime * aTwinkleSpeed + aTwinklePhase));
    float twinkleAlpha = mix(1.0, mix(0.55, 1.18, twinkleWave), aTwinkleMask);
    float twinkleSize = mix(1.0, mix(0.85, 1.15, twinkleWave), aTwinkleMask);

    // Larger responsive particle size scaling cleanly with viewport
    float screenFactor = clamp(min(uResolution.x, uResolution.y) / 900.0, 0.72, 1.45);
    float distScale = 3.5 / max(1.0, -mvPosition.z);
    gl_PointSize = clamp(aSize * screenFactor * (1.0 + aBokeh * 0.35) * distScale * twinkleSize, 2.8, 10.5) * uPixelRatio;

    // White at hero top -> staggered organic transition to Signal Orange while scrolling down
    float colorStart = 0.04 + aColorDelay * 0.14;
    float colorEnd = colorStart + 0.18;
    vColorMix = uIsHome < 0.5 ? 1.0 : smoothRange(colorStart, colorEnd, s);

    vSeed = aSeed;
    vBokeh = aBokeh;
    vAlpha = baseAlpha * clamp(0.6 + (pos.z + 1.5) * 0.25, 0.3, 1.0);
    vPhase = uTime * 0.45 + aSeed * 6.2831853 + s * 3.0;
    vTwinkleAlpha = twinkleAlpha;
  }
`;

const FRAGMENT_SHADER = `
  uniform float uIsLight;
  varying float vSeed;
  varying float vBokeh;
  varying float vAlpha;
  varying float vPhase;
  varying float vColorMix;
  varying float vTwinkleAlpha;

  void main() {
    vec2 cxy = 2.0 * gl_PointCoord - 1.0;
    float r = dot(cxy, cxy);
    if (r > 1.0) discard;

    float softness = mix(0.38, 0.08, vBokeh);
    float falloff = smoothstep(1.0, softness, r);

    // Hero Starlight Off-White palette (#F5F5F7 core + #D4D4D8 depth)
    vec3 starCore = uIsLight > 0.5 ? vec3(0.247, 0.247, 0.275) : vec3(0.961, 0.961, 0.969);
    vec3 starDepth = uIsLight > 0.5 ? vec3(0.443, 0.443, 0.478) : vec3(0.831, 0.831, 0.847);
    vec3 whiteCol = mix(starDepth, starCore, clamp(vSeed * 0.8 + 0.2, 0.0, 1.0));

    // Signal Orange ember palette (#E04812 -> #FF5A1F -> #FF9B6A + sparse #F5F5F7 sparks)
    vec3 deepEmber = vec3(0.878, 0.282, 0.071);   // #E04812
    vec3 signalOrange = vec3(1.0, 0.353, 0.122);  // #FF5A1F
    vec3 warmAmber = vec3(1.0, 0.608, 0.416);     // #FF9B6A

    float t = clamp(vSeed * 0.85 + sin(vPhase) * 0.06, 0.0, 1.0);
    vec3 emberCol = t < 0.45
      ? mix(deepEmber, signalOrange, t / 0.45)
      : mix(signalOrange, warmAmber, (t - 0.45) / 0.55);

    if (vSeed > 0.92 && uIsLight < 0.5) {
      emberCol = mix(emberCol, vec3(0.961, 0.961, 0.969), 0.72);
    }

    vec3 col = mix(whiteCol, emberCol, vColorMix);
    float alphaScale = uIsLight > 0.5 ? 0.68 : 1.0;
    float finalAlpha = clamp(vAlpha * falloff * vTwinkleAlpha * alphaScale, 0.0, 1.0);
    gl_FragColor = vec4(col, finalAlpha);
  }
`;

type Segment = { ax: number; ay: number; bx: number; by: number };

const HERO_SEGMENTS: Segment[] = [
  // '<'
  { ax: -0.95, ay: 0.62, bx: -1.72, by: 0.0 },
  { ax: -1.72, ay: 0.0, bx: -0.95, by: -0.62 },
  // '>'
  { ax: 0.95, ay: 0.62, bx: 1.72, by: 0.0 },
  { ax: 1.72, ay: 0.0, bx: 0.95, by: -0.62 },
];

const CLOSE_SEGMENTS: Segment[] = [
  // '<'
  { ax: -1.12, ay: 0.72, bx: -2.02, by: 0.0 },
  { ax: -2.02, ay: 0.0, bx: -1.12, by: -0.72 },
  // '/'
  { ax: 0.42, ay: 0.94, bx: -0.42, by: -0.94 },
  // '>'
  { ax: 1.12, ay: 0.72, bx: 2.02, by: 0.0 },
  { ax: 2.02, ay: 0.0, bx: 1.12, by: -0.72 },
];

function sampleSegmentsEvenly(
  segments: Segment[],
  index: number,
  total: number,
  spreadRadius: number,
  offsetX: number,
  offsetY: number,
): [number, number, number] {
  const segCount = segments.length;
  const segIdx = index % segCount;
  const seg = segments[segIdx];
  const perSeg = Math.max(1, Math.floor(total / segCount));
  const localIdx = Math.floor(index / segCount);
  const t = (localIdx + 0.15 + Math.random() * 0.7) / perSeg;

  const cx = seg.ax + (seg.bx - seg.ax) * Math.min(1, Math.max(0, t));
  const cy = seg.ay + (seg.by - seg.ay) * Math.min(1, Math.max(0, t));

  const angle = Math.random() * Math.PI * 2;
  const r = Math.sqrt(Math.random()) * spreadRadius;
  const z = (Math.random() - 0.5) * spreadRadius * 1.4;

  return [cx + Math.cos(angle) * r + offsetX, cy + Math.sin(angle) * r + offsetY, z];
}

function buildMorphBuffers(count: number, isMobile: boolean) {
  const heroPos = new Float32Array(count * 3);
  const wavePos = new Float32Array(count * 3);
  const latticePos = new Float32Array(count * 3);
  const closePos = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  const sizes = new Float32Array(count);
  const bokeh = new Float32Array(count);
  const colorDelay = new Float32Array(count);
  const twinkleMask = new Float32Array(count);
  const twinklePhase = new Float32Array(count);
  const twinkleSpeed = new Float32Array(count);

  const heroOffsetX = isMobile ? 0.0 : 0.72;
  const heroOffsetY = isMobile ? 0.25 : 0.06;
  const closeOffsetY = isMobile ? -0.14 : -0.16;

  for (let i = 0; i < count; i++) {
    const seed = Math.random();
    seeds[i] = seed;
    sizes[i] = 3.2 + Math.random() * 4.2;
    bokeh[i] = Math.random();
    colorDelay[i] = Math.random();
    twinkleMask[i] = Math.random() < 0.3 ? 1.0 : 0.0;
    twinklePhase[i] = Math.random() * Math.PI * 2;
    twinkleSpeed[i] = 0.45 + Math.random() * 0.7;

    if (i < count * 0.68) {
      const [hx, hy, hz] = sampleSegmentsEvenly(
        HERO_SEGMENTS,
        i,
        Math.floor(count * 0.68),
        0.1,
        heroOffsetX,
        heroOffsetY,
      );
      heroPos[i * 3] = hx;
      heroPos[i * 3 + 1] = hy;
      heroPos[i * 3 + 2] = hz;
    } else {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const rad = 0.45 + (Math.random() - 0.5) * 0.08;
      heroPos[i * 3] = rad * Math.sin(phi) * Math.cos(theta) + heroOffsetX;
      heroPos[i * 3 + 1] = rad * Math.sin(phi) * Math.sin(theta) + heroOffsetY;
      heroPos[i * 3 + 2] = rad * Math.cos(phi);
    }

    const u = (i / count) * 2 - 1;
    const wx = u * 3.4;
    const wy = Math.sin(wx * 1.45) * 0.65 + (Math.random() - 0.5) * 0.55;
    const wz = Math.cos(wx * 1.1) * 0.45 + (Math.random() - 0.5) * 0.5;
    wavePos[i * 3] = wx;
    wavePos[i * 3 + 1] = wy;
    wavePos[i * 3 + 2] = wz;

    const cols = isMobile ? 20 : 32;
    const rows = Math.ceil(count / cols);
    const gx = (i % cols) / Math.max(1, cols - 1) - 0.5;
    const gy = Math.floor(i / cols) / Math.max(1, rows - 1) - 0.5;
    latticePos[i * 3] = gx * 5.2;
    latticePos[i * 3 + 1] = gy * 2.8;
    latticePos[i * 3 + 2] = Math.sin(gx * 5.0) * Math.cos(gy * 4.0) * 0.45;

    const [cx, cy, cz] = sampleSegmentsEvenly(
      CLOSE_SEGMENTS,
      i,
      count,
      0.12,
      0,
      closeOffsetY,
    );
    closePos[i * 3] = cx;
    closePos[i * 3 + 1] = cy;
    closePos[i * 3 + 2] = cz;
  }

  return {
    heroPos,
    wavePos,
    latticePos,
    closePos,
    seeds,
    sizes,
    bokeh,
    colorDelay,
    twinkleMask,
    twinklePhase,
    twinkleSpeed,
  };
}

function computeFormScale(width: number, height: number): number {
  const aspect = width / Math.max(1, height);
  if (width <= 768) {
    return Math.min(1.05, Math.max(0.72, aspect * 1.35));
  }
  return Math.min(1.42, Math.max(0.95, aspect * 0.72));
}

export const UnifiedParticleField: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();
  const { theme } = useTheme();
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);
  const isHome = pathname === '/';

  useEffect(() => {
    const mat = materialRef.current;
    if (!mat) return;
    mat.uniforms.uIsLight.value = theme === 'light' ? 1.0 : 0.0;
    mat.uniforms.uIsHome.value = isHome ? 1.0 : 0.0;
    mat.blending = theme === 'light' ? THREE.NormalBlending : THREE.AdditiveBlending;
    mat.needsUpdate = true;
  }, [theme, isHome]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth <= 768;
    const width = window.innerWidth;
    const height = window.innerHeight;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 24);
    camera.position.z = isMobile ? 5.2 : 4.25;

    const count = isMobile ? 950 : 1850;
    const {
      heroPos,
      wavePos,
      latticePos,
      closePos,
      seeds,
      sizes,
      bokeh,
      colorDelay,
      twinkleMask,
      twinklePhase,
      twinkleSpeed,
    } = buildMorphBuffers(count, isMobile);

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(heroPos, 3));
    geometry.setAttribute('aWavePos', new THREE.BufferAttribute(wavePos, 3));
    geometry.setAttribute('aLatticePos', new THREE.BufferAttribute(latticePos, 3));
    geometry.setAttribute('aClosePos', new THREE.BufferAttribute(closePos, 3));
    geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('aBokeh', new THREE.BufferAttribute(bokeh, 1));
    geometry.setAttribute('aColorDelay', new THREE.BufferAttribute(colorDelay, 1));
    geometry.setAttribute('aTwinkleMask', new THREE.BufferAttribute(twinkleMask, 1));
    geometry.setAttribute('aTwinklePhase', new THREE.BufferAttribute(twinklePhase, 1));
    geometry.setAttribute('aTwinkleSpeed', new THREE.BufferAttribute(twinkleSpeed, 1));

    const isLight = document.documentElement.dataset.theme === 'light';

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uIsHome: { value: isHome ? 1.0 : 0.0 },
        uIsLight: { value: isLight ? 1.0 : 0.0 },
        uReducedMotion: { value: reduced ? 1.0 : 0.0 },
        uPointer: { value: new THREE.Vector2(99, 99) },
        uTilt: { value: new THREE.Vector2(0, 0) },
        uResolution: { value: new THREE.Vector2(width, height) },
        uPixelRatio: { value: dpr },
        uFormScale: { value: computeFormScale(width, height) },
      },
    });
    materialRef.current = material;

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const pointerTarget = new THREE.Vector2(99, 99);
    const pointerCurrent = new THREE.Vector2(99, 99);
    let tiltTargetX = 0;
    let tiltTargetY = 0;
    let tiltCurrX = 0;
    let tiltCurrY = 0;
    let scrollTarget = 0;
    let scrollCurrent = 0;

    const updateScrollTarget = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollTarget = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointerTarget.set(nx, ny);
      tiltTargetX = nx * 0.65;
      tiltTargetY = -ny * 0.45;
    };

    const onPointerLeave = () => {
      pointerTarget.set(99, 99);
      tiltTargetX = 0;
      tiltTargetY = 0;
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.position.z = w <= 768 ? 5.2 : 4.25;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      material.uniforms.uResolution.value.set(w, h);
      material.uniforms.uFormScale.value = computeFormScale(w, h);
    };

    updateScrollTarget();
    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('resize', onResize, { passive: true });

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime();
      updateScrollTarget();

      scrollCurrent += (scrollTarget - scrollCurrent) * 0.085;
      tiltCurrX += (tiltTargetX - tiltCurrX) * 0.08;
      tiltCurrY += (tiltTargetY - tiltCurrY) * 0.08;
      pointerCurrent.lerp(pointerTarget, 0.09);

      if (!reduced) {
        material.uniforms.uTime.value = elapsed;
        material.uniforms.uScroll.value = scrollCurrent;
        material.uniforms.uTilt.value.set(
          tiltCurrX + Math.sin(elapsed * 0.45) * 0.08,
          tiltCurrY + Math.cos(elapsed * 0.35) * 0.06,
        );
        material.uniforms.uPointer.value.copy(pointerCurrent);
      } else {
        material.uniforms.uScroll.value = scrollTarget;
      }

      renderer.render(scene, camera);
      if (!reduced) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === el) {
        el.removeChild(renderer.domElement);
      }
      materialRef.current = null;
    };
  }, [isHome]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    />
  );
};
