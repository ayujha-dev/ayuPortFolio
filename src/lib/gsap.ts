'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
import { Observer } from 'gsap/Observer';
import { Draggable } from 'gsap/Draggable';

let registered = false;

export function ensureGsapRegistered(): void {
  if (typeof window === 'undefined' || registered) return;
  gsap.registerPlugin(
    ScrollTrigger,
    SplitText,
    InertiaPlugin,
    MorphSVGPlugin,
    Observer,
    Draggable,
  );
  registered = true;
}

export { gsap, ScrollTrigger, SplitText, InertiaPlugin, MorphSVGPlugin, Observer, Draggable };
