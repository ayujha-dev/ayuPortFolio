'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { MediaAsset } from '@/data/portfolio';

const MAX_ACTIVE_WEBGL = 4;
const activeInstances = new Set<symbol>();

const VERTEX_SHADER = `
  varying vec2 vUv;
  uniform vec4 uResolution;

  void main() {
    vUv = (uv - 0.5) * uResolution.zw + 0.5;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  uniform sampler2D uTexture;
  uniform sampler2D uDataTexture;
  uniform float uStrength;
  uniform float uReveal;
  varying vec2 vUv;

  void main() {
    vec2 centeredUv = clamp(vUv, 0.002, 0.998);
    vec4 offset = texture2D(uDataTexture, centeredUv);
    vec2 flow = offset.rg * uStrength * 0.075 * uReveal;

    vec2 rUv = clamp(centeredUv - flow * 1.12, 0.002, 0.998);
    vec2 gUv = clamp(centeredUv - flow, 0.002, 0.998);
    vec2 bUv = clamp(centeredUv - flow * 0.88, 0.002, 0.998);

    float r = texture2D(uTexture, rUv).r;
    float g = texture2D(uTexture, gUv).g;
    float b = texture2D(uTexture, bUv).b;
    float a = texture2D(uTexture, gUv).a;

    gl_FragColor = vec4(r, g, b, a);
  }
`;

export interface PixelDistortionImageProps {
  media: MediaAsset;
  alt?: string;
  className?: string;
  priority?: boolean;
  active?: boolean;
  gridSize?: number;
  strength?: number;
  mouseRadius?: number;
  burstKey?: string | number;
}

export const PixelDistortionImage: React.FC<PixelDistortionImageProps> = ({
  media,
  alt,
  className = '',
  priority = false,
  active = true,
  gridSize = 12,
  strength = 0.1,
  mouseRadius = 0.3,
  burstKey,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const burstRef = useRef<{ trigger: (power?: number) => void } | null>(null);
  const [webglReady, setWebglReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const label = alt ?? media.alt;
  const posterSrc = media.type === 'video' ? media.poster : media.src;

  useEffect(() => {
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useEffect(() => {
    if (burstKey !== undefined && burstRef.current) {
      burstRef.current.trigger(0.8);
    }
  }, [burstKey]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || media.type !== 'video') return;
    if (active && !reducedMotion) {
      video.play().catch(() => {
        /* autoplay blocked fallback handled gracefully by poster */
      });
    } else {
      video.pause();
    }
  }, [active, media.type, reducedMotion]);

  useEffect(() => {
    if (reducedMotion || !active) return;
    const container = containerRef.current;
    if (!container) return;

    const instanceId = Symbol('pixel-distortion');
    let isVisible = false;
    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.OrthographicCamera | null = null;
    let mesh: THREE.Mesh | null = null;
    let geometry: THREE.PlaneGeometry | null = null;
    let material: THREE.ShaderMaterial | null = null;
    let mediaTexture: THREE.Texture | null = null;
    let dataTexture: THREE.DataTexture | null = null;
    let canvasEl: HTMLCanvasElement | null = null;
    let rafId = 0;
    let texWidth = media.width ?? 1200;
    let texHeight = media.height ?? 800;

    const dataArray = new Float32Array(gridSize * gridSize * 4);
    let relaxation = 0.88;
    const pointer = { x: 0.5, y: 0.5, prevX: 0.5, prevY: 0.5, vx: 0, vy: 0 };

    const updateResolutionUniform = () => {
      if (!material || !container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      const containerAspect = w / h;
      const imageAspect = texWidth / Math.max(texHeight, 1);
      let scaleX = 1;
      let scaleY = 1;
      if (containerAspect > imageAspect) {
        scaleY = imageAspect / containerAspect;
      } else {
        scaleX = containerAspect / imageAspect;
      }
      material.uniforms.uResolution.value.set(w, h, scaleX, scaleY);
    };

    const entranceBurst = (power = 0.24) => {
      relaxation = 0.84;
      for (let i = 0; i < gridSize * gridSize; i++) {
        const idx = i * 4;
        dataArray[idx] = (Math.random() - 0.5) * power;
        dataArray[idx + 1] = (Math.random() - 0.5) * power;
      }
      window.setTimeout(() => {
        relaxation = 0.88;
      }, 240);
    };

    burstRef.current = { trigger: entranceBurst };

    let sessionDisposed = false;
    let videoCleanup: (() => void) | null = null;

    const cleanupGL = () => {
      sessionDisposed = true;
      if (videoCleanup) {
        videoCleanup();
        videoCleanup = null;
      }
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      burstRef.current = null;
      activeInstances.delete(instanceId);
      setWebglReady(false);

      if (mediaTexture) {
        mediaTexture.dispose();
        mediaTexture = null;
      }
      if (dataTexture) {
        dataTexture.dispose();
        dataTexture = null;
      }
      if (material) {
        material.dispose();
        material = null;
      }
      if (geometry) {
        geometry.dispose();
        geometry = null;
      }
      if (renderer) {
        renderer.forceContextLoss?.();
        renderer.dispose();
        renderer = null;
      }
      if (canvasEl && canvasEl.parentNode === container) {
        container.removeChild(canvasEl);
      }
      canvasEl = null;
      scene = null;
      camera = null;
      mesh = null;
    };

    const initGL = () => {
      if (renderer || activeInstances.size >= MAX_ACTIVE_WEBGL) return;
      sessionDisposed = false;
      const width = Math.max(container.clientWidth, 1);
      const height = Math.max(container.clientHeight, 1);

      try {
        renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
        });
      } catch {
        return;
      }

      activeInstances.add(instanceId);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      canvasEl = renderer.domElement;
      canvasEl.style.position = 'absolute';
      canvasEl.style.inset = '0';
      canvasEl.style.width = '100%';
      canvasEl.style.height = '100%';
      canvasEl.style.display = 'block';
      container.appendChild(canvasEl);

      scene = new THREE.Scene();
      camera = new THREE.OrthographicCamera(-0.5, 0.5, 0.5, -0.5, 0.01, 10);
      camera.position.z = 1;

      dataTexture = new THREE.DataTexture(dataArray, gridSize, gridSize, THREE.RGBAFormat, THREE.FloatType);
      dataTexture.magFilter = THREE.LinearFilter;
      dataTexture.minFilter = THREE.LinearFilter;
      dataTexture.needsUpdate = true;

      if (media.type === 'video' && videoRef.current) {
        const videoEl = videoRef.current;
        const syncVideoMeta = () => {
          if (sessionDisposed) return;
          if (videoEl.videoWidth > 0 && videoEl.videoHeight > 0) {
            texWidth = videoEl.videoWidth;
            texHeight = videoEl.videoHeight;
            updateResolutionUniform();
          }
          if (videoEl.readyState >= 2) {
            setWebglReady(true);
          }
        };
        const vTex = new THREE.VideoTexture(videoEl);
        vTex.colorSpace = THREE.SRGBColorSpace;
        vTex.minFilter = THREE.LinearFilter;
        vTex.magFilter = THREE.LinearFilter;
        mediaTexture = vTex;

        videoEl.addEventListener('loadedmetadata', syncVideoMeta);
        videoEl.addEventListener('loadeddata', syncVideoMeta);
        videoCleanup = () => {
          videoEl.removeEventListener('loadedmetadata', syncVideoMeta);
          videoEl.removeEventListener('loadeddata', syncVideoMeta);
        };
        syncVideoMeta();
      } else {
        const loader = new THREE.TextureLoader();
        mediaTexture = loader.load(posterSrc, (loaded) => {
          if (sessionDisposed) {
            loaded.dispose();
            return;
          }
          loaded.colorSpace = THREE.SRGBColorSpace;
          const img = loaded.image as { width?: number; height?: number } | undefined;
          if (img?.width && img?.height) {
            texWidth = img.width;
            texHeight = img.height;
          }
          updateResolutionUniform();
          setWebglReady(true);
        });
        mediaTexture.colorSpace = THREE.SRGBColorSpace;
      }

      geometry = new THREE.PlaneGeometry(1, 1, 1, 1);
      material = new THREE.ShaderMaterial({
        uniforms: {
          uTexture: { value: mediaTexture },
          uDataTexture: { value: dataTexture },
          uResolution: { value: new THREE.Vector4(width, height, 1, 1) },
          uStrength: { value: strength },
          uReveal: { value: 1 },
        },
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        transparent: true,
      });

      updateResolutionUniform();
      mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      entranceBurst(0.24);

      const renderFrame = () => {
        if (!renderer || !scene || !camera || !dataTexture) return;
        rafId = requestAnimationFrame(renderFrame);
        if (!isVisible) return;

        for (let i = 0; i < dataArray.length; i += 4) {
          dataArray[i] *= relaxation;
          dataArray[i + 1] *= relaxation;
          if (Math.abs(dataArray[i]) < 0.001) dataArray[i] = 0;
          if (Math.abs(dataArray[i + 1]) < 0.001) dataArray[i + 1] = 0;
        }

        const maxGridDist = gridSize * mouseRadius;
        if (Math.abs(pointer.vx) > 0.0005 || Math.abs(pointer.vy) > 0.0005) {
          const cx = pointer.x * gridSize;
          const cy = (1 - pointer.y) * gridSize;
          for (let row = 0; row < gridSize; row++) {
            for (let col = 0; col < gridSize; col++) {
              const dist = Math.hypot(col - cx, row - cy);
              if (dist < maxGridDist) {
                const idx = (row * gridSize + col) * 4;
                const falloff = Math.pow(1 - dist / maxGridDist, 2);
                dataArray[idx] += pointer.vx * 18 * falloff;
                dataArray[idx + 1] += pointer.vy * 18 * falloff;
              }
            }
          }
          pointer.vx *= 0.85;
          pointer.vy *= 0.85;
        }

        dataTexture.needsUpdate = true;
        renderer.render(scene, camera);
      };

      rafId = requestAnimationFrame(renderFrame);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      pointer.vx = Math.max(-0.08, Math.min(0.08, nx - pointer.prevX));
      pointer.vy = Math.max(-0.08, Math.min(0.08, ny - pointer.prevY));
      pointer.prevX = nx;
      pointer.prevY = ny;
      pointer.x = nx;
      pointer.y = ny;
    };

    const handleResize = () => {
      if (!renderer || !container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      renderer.setSize(w, h);
      updateResolutionUniform();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isVisible = entry.isIntersecting;
          if (isVisible) {
            initGL();
          } else {
            cleanupGL();
          }
        }
      },
      { rootMargin: '120px' },
    );

    observer.observe(container);
    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);

    return () => {
      observer.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      cleanupGL();
    };
  }, [active, gridSize, media.height, media.type, media.width, mouseRadius, posterSrc, reducedMotion, strength]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}
    >
      {media.type === 'video' ? (
        <video
          ref={videoRef}
          src={media.src}
          poster={media.poster}
          muted
          loop
          playsInline
          autoPlay={active && !reducedMotion}
          preload="metadata"
          aria-label={label}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: webglReady ? 0 : 1,
            transition: 'opacity 220ms ease',
            pointerEvents: 'none',
          }}
        />
      ) : (
        <img
          src={media.src}
          alt={label}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: webglReady ? 0 : 1,
            transition: 'opacity 220ms ease',
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  );
};
