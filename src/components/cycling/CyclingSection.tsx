'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCircadian } from '@/context/CircadianContext';
import './CyclingSection.css';

gsap.registerPlugin(ScrollTrigger);

const SVG_NS = 'http://www.w3.org/2000/svg';

const SCROLL_DAMPING = 5.5;
const MAX_CYCLIST_SPEED = 480;
const WHEELBASE = 114;
const WHEEL_RADIUS = 33;
const CRANK_LENGTH = 17;
const GEAR_RATIO = 2.25;
const THIGH_LENGTH = 44;
const SHIN_LENGTH = 43;
const UPPER_ARM_LENGTH = 26;
const FOREARM_LENGTH = 25;

const APPLE_DROP_MIN_MS = 14000;
const APPLE_DROP_MAX_MS = 28000;
const APPLE_TREE_COOLDOWN_MS = 35000;
const APPLE_REST_DURATION_MS = { min: 22000, max: 40000 };
const MAX_GROUND_APPLES = 3;
const APPLE_GRAVITY = 680;
const PARALLAX_STRENGTH = { x: 24, y: 12 };

const clamp = (v: number, min: number, max: number) => (v < min ? min : v > max ? max : v);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const randRange = (min: number, max: number) => min + Math.random() * (max - min);
const randInt = (min: number, max: number) => Math.floor(randRange(min, max + 1));

interface TimeKeyframe {
  h: number;
  colors: Record<string, string>;
  hudBg: string;
  hudBorder: string;
}

const MIDNIGHT_COLORS: Record<string, string> = {
  '--sky-zenith': '#0D172B',
  '--sky-mid': '#192B47',
  '--sky-horizon': '#2A4060',
  '--sun-core': '#FFF3D1',
  '--sun-halo': '#F5C487',
  '--cloud-highlight': '#7D95B5',
  '--cloud-body': '#526A8A',
  '--cloud-underside': '#314561',
  '--hill-far-top': '#2E435A',
  '--hill-far-bottom': '#24364A',
  '--hill-far-trees': '#26384B',
  '--hill-mid-top': '#2D4841',
  '--hill-mid-bottom': '#223A36',
  '--hill-mid-shadow': '#1B2E2C',
  '--turf-track-top': '#30503E',
  '--turf-track-mid': '#243F34',
  '--turf-track-deep': '#1B312A',
  '--turf-foreground-dark': '#0F1D18',
  '--turf-foreground-mid': '#162822',
  '--track-curb-light': '#6B737E',
  '--track-curb-dark': '#4C535E',
  '--track-asphalt': '#313944',
  '--track-asphalt-sheen': '#3D4754',
  '--track-dash': '#9DA6B0',
  '--bench-wood-light': '#6B5240',
  '--bench-wood-mid': '#564132',
  '--bench-wood-dark': '#3F2F25',
  '--tree-bark-dark': '#261E1D',
  '--tree-bark-mid': '#342927',
  '--tree-bark-hi': '#463835',
  '--foliage-deep': '#172E28',
  '--foliage-mid': '#214034',
  '--foliage-light': '#305442',
  '--foliage-sun': '#446A54',
  '--apple-red': '#8C3230',
  '--apple-shade': '#5E1E1D',
  '--apple-hi': '#C97B76',
  '--hud-text': '#E7EEF7',
  '--hud-accent': '#E79B34',
};

const TIME_KEYFRAMES: TimeKeyframe[] = [
  {
    h: 0.0,
    colors: MIDNIGHT_COLORS,
    hudBg: 'rgba(20, 32, 50, 0.72)',
    hudBorder: 'rgba(180, 206, 238, 0.22)',
  },
  {
    h: 5.2,
    colors: {
      '--sky-zenith': '#243458',
      '--sky-mid': '#615B7E',
      '--sky-horizon': '#D69984',
      '--sun-core': '#FFEBD0',
      '--sun-halo': '#F4B68A',
      '--cloud-highlight': '#F8D4C2',
      '--cloud-body': '#CE9EA0',
      '--cloud-underside': '#7B6F8A',
      '--hill-far-top': '#646D82',
      '--hill-far-bottom': '#4E586E',
      '--hill-far-trees': '#525C72',
      '--hill-mid-top': '#57725E',
      '--hill-mid-bottom': '#435C4C',
      '--hill-mid-shadow': '#354C40',
      '--turf-track-top': '#5B7C54',
      '--turf-track-mid': '#486744',
      '--turf-track-deep': '#365136',
      '--turf-foreground-dark': '#1B2D1F',
      '--turf-foreground-mid': '#273F2A',
      '--track-curb-light': '#B5ABA0',
      '--track-curb-dark': '#8D847C',
      '--track-asphalt': '#545861',
      '--track-asphalt-sheen': '#676B75',
      '--track-dash': '#DDD5C9',
      '--bench-wood-light': '#9A6F4E',
      '--bench-wood-mid': '#815B3E',
      '--bench-wood-dark': '#61412B',
      '--tree-bark-dark': '#402E27',
      '--tree-bark-mid': '#543D33',
      '--tree-bark-hi': '#6D5245',
      '--foliage-deep': '#2A4C38',
      '--foliage-mid': '#3D6846',
      '--foliage-light': '#5A8954',
      '--foliage-sun': '#80A865',
      '--apple-red': '#BA3D34',
      '--apple-shade': '#862520',
      '--apple-hi': '#F29D8F',
      '--hud-text': '#F4ECE6',
      '--hud-accent': '#E58A54',
    },
    hudBg: 'rgba(42, 46, 68, 0.72)',
    hudBorder: 'rgba(244, 214, 198, 0.22)',
  },
  {
    h: 6.7,
    colors: {
      '--sky-zenith': '#5B89BA',
      '--sky-mid': '#B4C1D6',
      '--sky-horizon': '#F9D6B0',
      '--sun-core': '#FFF8E3',
      '--sun-halo': '#FFD59E',
      '--cloud-highlight': '#FFF7EA',
      '--cloud-body': '#F8E3D0',
      '--cloud-underside': '#CBBFCE',
      '--hill-far-top': '#8FA3B2',
      '--hill-far-bottom': '#768D9E',
      '--hill-far-trees': '#7A90A0',
      '--hill-mid-top': '#8FB47B',
      '--hill-mid-bottom': '#6F9762',
      '--hill-mid-shadow': '#5B8253',
      '--turf-track-top': '#85AE65',
      '--turf-track-mid': '#6B9552',
      '--turf-track-deep': '#517A41',
      '--turf-foreground-dark': '#284226',
      '--turf-foreground-mid': '#395A33',
      '--track-curb-light': '#E0D6C5',
      '--track-curb-dark': '#B6AC9A',
      '--track-asphalt': '#6A6F76',
      '--track-asphalt-sheen': '#7D8188',
      '--track-dash': '#F5EDE0',
      '--bench-wood-light': '#C48A55',
      '--bench-wood-mid': '#A9713F',
      '--bench-wood-dark': '#835128',
      '--tree-bark-dark': '#583D2F',
      '--tree-bark-mid': '#70503E',
      '--tree-bark-hi': '#8C6751',
      '--foliage-deep': '#39663E',
      '--foliage-mid': '#52854B',
      '--foliage-light': '#7AAE5C',
      '--foliage-sun': '#A7CA6B',
      '--apple-red': '#D44437',
      '--apple-shade': '#9D2A21',
      '--apple-hi': '#FFB5A5',
      '--hud-text': '#2F3834',
      '--hud-accent': '#C44938',
    },
    hudBg: 'rgba(252, 246, 236, 0.78)',
    hudBorder: 'rgba(90, 82, 68, 0.16)',
  },
  {
    h: 9.0,
    colors: {
      '--sky-zenith': '#5E9CD5',
      '--sky-mid': '#9FD2EE',
      '--sky-horizon': '#EDF5F2',
      '--sun-core': '#FFFFFF',
      '--sun-halo': '#FFFCE3',
      '--cloud-highlight': '#FFFFFF',
      '--cloud-body': '#F2F7FA',
      '--cloud-underside': '#C9DBE8',
      '--hill-far-top': '#8DB4C2',
      '--hill-far-bottom': '#739BA9',
      '--hill-far-trees': '#6F96A4',
      '--hill-mid-top': '#8EC082',
      '--hill-mid-bottom': '#6BA364',
      '--hill-mid-shadow': '#578E53',
      '--turf-track-top': '#7DB66B',
      '--turf-track-mid': '#639E56',
      '--turf-track-deep': '#4A8042',
      '--turf-foreground-dark': '#244427',
      '--turf-foreground-mid': '#355D34',
      '--track-curb-light': '#E2DDD0',
      '--track-curb-dark': '#B8B2A2',
      '--track-asphalt': '#6C747B',
      '--track-asphalt-sheen': '#7E878E',
      '--track-dash': '#F6F3E8',
      '--bench-wood-light': '#C68E57',
      '--bench-wood-mid': '#AC7440',
      '--bench-wood-dark': '#845229',
      '--tree-bark-dark': '#5A3F30',
      '--tree-bark-mid': '#73523F',
      '--tree-bark-hi': '#8E6952',
      '--foliage-deep': '#2F6540',
      '--foliage-mid': '#488850',
      '--foliage-light': '#72B362',
      '--foliage-sun': '#9FD076',
      '--apple-red': '#D64135',
      '--apple-shade': '#9F2820',
      '--apple-hi': '#FFB6A6',
      '--hud-text': '#2A3634',
      '--hud-accent': '#C44938',
    },
    hudBg: 'rgba(250, 252, 250, 0.78)',
    hudBorder: 'rgba(72, 92, 86, 0.16)',
  },
  {
    h: 13.5,
    colors: {
      '--sky-zenith': '#6EA5CE',
      '--sky-mid': '#A8CCE2',
      '--sky-horizon': '#F6E6C9',
      '--sun-core': '#FFF9E6',
      '--sun-halo': '#FFF0C6',
      '--cloud-highlight': '#FFFDF7',
      '--cloud-body': '#F5EFE4',
      '--cloud-underside': '#D6DFEA',
      '--hill-far-top': '#98B6B4',
      '--hill-far-bottom': '#7E9F9E',
      '--hill-far-trees': '#7E9D9A',
      '--hill-mid-top': '#9EC07C',
      '--hill-mid-bottom': '#7AA161',
      '--hill-mid-shadow': '#678E53',
      '--turf-track-top': '#8DB565',
      '--turf-track-mid': '#749D52',
      '--turf-track-deep': '#587F41',
      '--turf-foreground-dark': '#2C4828',
      '--turf-foreground-mid': '#3E6034',
      '--track-curb-light': '#DFD8C6',
      '--track-curb-dark': '#B5AC97',
      '--track-asphalt': '#6D7378',
      '--track-asphalt-sheen': '#7D8489',
      '--track-dash': '#F4EEDB',
      '--bench-wood-light': '#C68D55',
      '--bench-wood-mid': '#AD733F',
      '--bench-wood-dark': '#855228',
      '--tree-bark-dark': '#5C4030',
      '--tree-bark-mid': '#74523E',
      '--tree-bark-hi': '#8E6951',
      '--foliage-deep': '#3D6B40',
      '--foliage-mid': '#568A4A',
      '--foliage-light': '#7EB15A',
      '--foliage-sun': '#A4CC67',
      '--apple-red': '#D44235',
      '--apple-shade': '#9E2920',
      '--apple-hi': '#FFB3A3',
      '--hud-text': '#2F3834',
      '--hud-accent': '#C44938',
    },
    hudBg: 'rgba(252, 248, 239, 0.78)',
    hudBorder: 'rgba(90, 82, 68, 0.16)',
  },
  {
    h: 17.6,
    colors: {
      '--sky-zenith': '#53739D',
      '--sky-mid': '#C79B94',
      '--sky-horizon': '#F8BE82',
      '--sun-core': '#FFF1C7',
      '--sun-halo': '#FFB973',
      '--cloud-highlight': '#FFF0D4',
      '--cloud-body': '#F5D5B4',
      '--cloud-underside': '#C4A5A8',
      '--hill-far-top': '#8D92A0',
      '--hill-far-bottom': '#747888',
      '--hill-far-trees': '#737685',
      '--hill-mid-top': '#9BA962',
      '--hill-mid-bottom': '#77884A',
      '--hill-mid-shadow': '#60713B',
      '--turf-track-top': '#8AA250',
      '--turf-track-mid': '#6E853E',
      '--turf-track-deep': '#516930',
      '--turf-foreground-dark': '#26361E',
      '--turf-foreground-mid': '#394F2A',
      '--track-curb-light': '#DECDB6',
      '--track-curb-dark': '#B19F88',
      '--track-asphalt': '#69666D',
      '--track-asphalt-sheen': '#7E787F',
      '--track-dash': '#F5E4C8',
      '--bench-wood-light': '#CC8A4D',
      '--bench-wood-mid': '#B06E38',
      '--bench-wood-dark': '#854D22',
      '--tree-bark-dark': '#593A2A',
      '--tree-bark-mid': '#734C37',
      '--tree-bark-hi': '#916349',
      '--foliage-deep': '#3C5932',
      '--foliage-mid': '#58773B',
      '--foliage-light': '#8A9F49',
      '--foliage-sun': '#C4C259',
      '--apple-red': '#D64532',
      '--apple-shade': '#9A271B',
      '--apple-hi': '#FFC09F',
      '--hud-text': '#342E28',
      '--hud-accent': '#C44938',
    },
    hudBg: 'rgba(252, 241, 228, 0.78)',
    hudBorder: 'rgba(112, 82, 58, 0.18)',
  },
  {
    h: 19.3,
    colors: {
      '--sky-zenith': '#253257',
      '--sky-mid': '#5B567A',
      '--sky-horizon': '#CA8274',
      '--sun-core': '#FFE1BC',
      '--sun-halo': '#E89268',
      '--cloud-highlight': '#E8B6A8',
      '--cloud-body': '#A6808B',
      '--cloud-underside': '#5F5674',
      '--hill-far-top': '#545B75',
      '--hill-far-bottom': '#404861',
      '--hill-far-trees': '#444C65',
      '--hill-mid-top': '#4A6254',
      '--hill-mid-bottom': '#374E44',
      '--hill-mid-shadow': '#2B3E37',
      '--turf-track-top': '#4B684A',
      '--turf-track-mid': '#3B553D',
      '--turf-track-deep': '#2C4231',
      '--turf-foreground-dark': '#16251C',
      '--turf-foreground-mid': '#213527',
      '--track-curb-light': '#99928E',
      '--track-curb-dark': '#736E6C',
      '--track-asphalt': '#484D57',
      '--track-asphalt-sheen': '#5A606B',
      '--track-dash': '#C6C1BA',
      '--bench-wood-light': '#896146',
      '--bench-wood-mid': '#704E37',
      '--bench-wood-dark': '#533827',
      '--tree-bark-dark': '#362723',
      '--tree-bark-mid': '#47342E',
      '--tree-bark-hi': '#5D463E',
      '--foliage-deep': '#234032',
      '--foliage-mid': '#32563F',
      '--foliage-light': '#49714C',
      '--foliage-sun': '#688A5A',
      '--apple-red': '#A63731',
      '--apple-shade': '#74211E',
      '--apple-hi': '#DF8E82',
      '--hud-text': '#F1EAE6',
      '--hud-accent': '#E79B34',
    },
    hudBg: 'rgba(34, 38, 58, 0.74)',
    hudBorder: 'rgba(232, 206, 198, 0.22)',
  },
  {
    h: 21.0,
    colors: {
      '--sky-zenith': '#0F1A30',
      '--sky-mid': '#1C304E',
      '--sky-horizon': '#2E4668',
      '--sun-core': '#FFF3D1',
      '--sun-halo': '#F5C487',
      '--cloud-highlight': '#8098B8',
      '--cloud-body': '#556D8E',
      '--cloud-underside': '#344864',
      '--hill-far-top': '#30465E',
      '--hill-far-bottom': '#26384C',
      '--hill-far-trees': '#283A4E',
      '--hill-mid-top': '#2F4B43',
      '--hill-mid-bottom': '#233C38',
      '--hill-mid-shadow': '#1C302E',
      '--turf-track-top': '#325340',
      '--turf-track-mid': '#264236',
      '--turf-track-deep': '#1C332C',
      '--turf-foreground-dark': '#101E19',
      '--turf-foreground-mid': '#172A23',
      '--track-curb-light': '#6E7782',
      '--track-curb-dark': '#4E5661',
      '--track-asphalt': '#333C47',
      '--track-asphalt-sheen': '#404A58',
      '--track-dash': '#A2ACB6',
      '--bench-wood-light': '#6D5442',
      '--bench-wood-mid': '#584334',
      '--bench-wood-dark': '#413127',
      '--tree-bark-dark': '#28201E',
      '--tree-bark-mid': '#362B29',
      '--tree-bark-hi': '#493B38',
      '--foliage-deep': '#18302A',
      '--foliage-mid': '#234236',
      '--foliage-light': '#325745',
      '--foliage-sun': '#476E58',
      '--apple-red': '#8E3331',
      '--apple-shade': '#601F1E',
      '--apple-hi': '#CC7E78',
      '--hud-text': '#E7EEF7',
      '--hud-accent': '#E79B34',
    },
    hudBg: 'rgba(20, 32, 50, 0.72)',
    hudBorder: 'rgba(180, 206, 238, 0.22)',
  },
  {
    h: 24.0,
    colors: MIDNIGHT_COLORS,
    hudBg: 'rgba(20, 32, 50, 0.72)',
    hudBorder: 'rgba(180, 206, 238, 0.22)',
  },
];

const TREE_TEMPLATES = [
  {
    pivotX: 0,
    pivotY: -116,
    shadowRx: 92,
    trunk:
      'M -20 6 C -11 -16, -12 -54, -14 -92 C -15 -108, -28 -126, -46 -144 L -37 -150 C -20 -134, -10 -120, -4 -105 C 2 -124, 6 -138, 12 -156 L 23 -152 C 16 -132, 12 -118, 10 -104 C 22 -118, 36 -130, 50 -142 L 56 -134 C 38 -118, 22 -102, 13 -84 C 12 -48, 14 -16, 24 6 C 12 2, -10 2, -20 6 Z',
    canopyDeep:
      'M -98 -134 C -116 -172, -92 -224, -46 -228 C -28 -262, 32 -266, 58 -230 C 102 -226, 122 -176, 98 -134 C 82 -106, 38 -94, 4 -104 C -36 -92, -82 -104, -98 -134 Z',
    canopyMid:
      'M -90 -148 C -106 -184, -76 -234, -32 -232 C -14 -268, 42 -266, 64 -228 C 102 -218, 110 -168, 84 -138 C 64 -116, 24 -112, -2 -120 C -34 -110, -76 -118, -90 -148 Z',
    canopyLight:
      'M -76 -168 C -86 -202, -52 -236, -16 -230 C 2 -258, 44 -252, 54 -220 C 32 -208, 10 -206, -8 -196 C -30 -184, -56 -178, -76 -168 Z',
    canopySun:
      'M -58 -192 C -54 -218, -26 -234, -2 -222 C 14 -242, 38 -236, 42 -216 C 22 -214, -18 -204, -58 -192 Z',
    appleZone: { cx: 0, cy: -176, rx: 74, ry: 50 },
  },
  {
    pivotX: 0,
    pivotY: -120,
    shadowRx: 80,
    trunk:
      'M -17 6 C -9 -22, -6 -62, -10 -106 C -14 -122, -28 -136, -40 -150 L -32 -156 C -18 -142, -8 -130, -2 -116 C 4 -134, 16 -148, 30 -160 L 38 -152 C 24 -138, 14 -122, 10 -102 C 8 -60, 12 -22, 20 6 C 8 2, -6 2, -17 6 Z',
    canopyDeep:
      'M -82 -144 C -96 -184, -68 -232, -26 -236 C -10 -272, 42 -268, 60 -230 C 96 -216, 100 -164, 72 -136 C 50 -114, 14 -106, -12 -116 C -42 -108, -70 -118, -82 -144 Z',
    canopyMid:
      'M -74 -158 C -86 -194, -56 -238, -14 -236 C 4 -268, 48 -260, 62 -224 C 90 -210, 88 -164, 62 -142 C 40 -124, 8 -122, -14 -128 C -42 -122, -64 -132, -74 -158 Z',
    canopyLight:
      'M -60 -178 C -66 -212, -34 -240, -2 -232 C 14 -254, 44 -246, 50 -218 C 30 -208, 6 -202, -16 -194 C -36 -188, -48 -184, -60 -178 Z',
    canopySun:
      'M -42 -200 C -38 -222, -14 -234, 6 -224 C 20 -240, 38 -232, 40 -214 C 18 -212, -14 -206, -42 -200 Z',
    appleZone: { cx: 2, cy: -182, rx: 60, ry: 52 },
  },
  {
    pivotX: 0,
    pivotY: -108,
    shadowRx: 94,
    trunk:
      'M -19 6 C -10 -18, -8 -48, -12 -82 C -24 -102, -42 -118, -56 -130 L -48 -138 C -32 -124, -18 -110, -6 -94 C 2 -112, 8 -128, 12 -146 L 22 -142 C 18 -124, 14 -108, 12 -94 C 28 -108, 44 -120, 58 -130 L 64 -122 C 46 -108, 28 -92, 14 -76 C 12 -46, 14 -16, 22 6 C 8 2, -8 2, -19 6 Z',
    canopyDeep:
      'M -104 -126 C -118 -164, -84 -212, -38 -210 C -14 -244, 42 -242, 66 -208 C 110 -202, 122 -152, 92 -122 C 68 -98, 28 -92, -4 -100 C -40 -90, -86 -98, -104 -126 Z',
    canopyMid:
      'M -94 -138 C -104 -176, -68 -216, -24 -212 C 0 -244, 48 -238, 68 -204 C 102 -194, 108 -150, 80 -128 C 56 -110, 20 -106, -8 -112 C -42 -104, -80 -114, -94 -138 Z',
    canopyLight:
      'M -78 -156 C -82 -190, -46 -216, -10 -208 C 10 -234, 48 -226, 58 -196 C 32 -188, 6 -184, -18 -178 C -42 -172, -62 -164, -78 -156 Z',
    canopySun:
      'M -56 -178 C -50 -200, -22 -212, 4 -202 C 20 -218, 42 -212, 44 -192 C 20 -190, -20 -184, -56 -178 Z',
    appleZone: { cx: 0, cy: -162, rx: 78, ry: 44 },
  },
  {
    pivotX: 4,
    pivotY: -122,
    shadowRx: 98,
    trunk:
      'M -22 7 C -12 -18, -11 -56, -15 -98 C -26 -118, -42 -136, -58 -152 L -48 -160 C -30 -142, -16 -126, -6 -108 C 0 -130, 4 -148, 8 -168 L 20 -164 C 16 -142, 13 -126, 12 -110 C 26 -124, 42 -138, 56 -150 L 63 -141 C 45 -124, 26 -106, 14 -88 C 12 -50, 15 -18, 25 7 C 11 2, -10 2, -22 7 Z',
    canopyDeep:
      'M -108 -140 C -128 -182, -96 -238, -44 -240 C -22 -278, 38 -280, 68 -240 C 114 -232, 130 -178, 102 -138 C 82 -108, 36 -98, 2 -108 C -38 -96, -88 -108, -108 -140 Z',
    canopyMid:
      'M -98 -154 C -114 -194, -80 -244, -30 -242 C -10 -278, 46 -274, 70 -236 C 108 -224, 114 -172, 88 -144 C 66 -120, 26 -116, -2 -124 C -38 -114, -82 -124, -98 -154 Z',
    canopyLight:
      'M -82 -176 C -92 -214, -54 -248, -14 -240 C 6 -270, 50 -262, 60 -226 C 36 -216, 12 -212, -10 -202 C -34 -192, -60 -184, -82 -176 Z',
    canopySun:
      'M -62 -202 C -56 -228, -26 -244, 0 -232 C 18 -254, 44 -246, 46 -222 C 24 -220, -18 -212, -62 -202 Z',
    appleZone: { cx: 2, cy: -186, rx: 80, ry: 54 },
  },
];

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function lerpHex(hexA: string, hexB: string, t: number): string {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const r = Math.round(lerp(a[0], b[0], t));
  const g = Math.round(lerp(a[1], b[1], t));
  const bl = Math.round(lerp(a[2], b[2], t));
  return `rgb(${r}, ${g}, ${bl})`;
}

function pointsToCubicBezier(
  pts: Array<{ x: number; y: number }>,
  tension = 0.22,
  closeBottomY: number | null = null
) {
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  const n = pts.length - 1;
  for (let i = 0; i < n; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(n, i + 2)];

    let cp1x = p1.x + (p2.x - p0.x) * tension;
    const cp1y = p1.y + (p2.y - p0.y) * tension;
    let cp2x = p2.x - (p3.x - p1.x) * tension;
    const cp2y = p2.y - (p3.y - p1.y) * tension;

    cp1x = clamp(cp1x, p1.x + 15, p2.x - 15);
    cp2x = clamp(cp2x, p1.x + 15, p2.x - 15);

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  if (closeBottomY !== null) {
    d += ` L ${pts[n].x.toFixed(1)} ${closeBottomY} L ${pts[0].x.toFixed(1)} ${closeBottomY} Z`;
  }
  return d;
}

function generateTrackWaypoints() {
  let pts: Array<{ x: number; y: number }> = [];
  let attempts = 0;
  while (attempts < 12) {
    attempts++;
    pts = [];
    let x = -820;
    let y = randRange(705, 768);
    let trend = Math.random() > 0.5 ? -1 : 1;
    pts.push({ x, y });

    while (x < 2520) {
      const stepX = randRange(225, 375);
      x += stepX;

      const roll = Math.random();
      let deltaY: number;
      if (roll < 0.22) {
        deltaY = randRange(-20, 20);
      } else if (roll < 0.45) {
        deltaY = trend * randRange(22, 58);
      } else {
        trend = -trend;
        deltaY = trend * randRange(42, 118);
      }

      const maxDelta = stepX * 0.255;
      let nextY = y + clamp(deltaY, -maxDelta, maxDelta);
      if (nextY < 652) {
        nextY = 652 + randRange(6, 26);
        trend = 1;
      } else if (nextY > 812) {
        nextY = 812 - randRange(6, 26);
        trend = -1;
      }
      y = nextY;
      pts.push({ x, y });
    }

    const endY = clamp(y + randRange(-26, 26), 670, 790);
    pts.push({ x: 2740, y: endY });

    const ys = pts.map((p) => p.y);
    if (Math.max(...ys) - Math.min(...ys) >= 88) break;
  }
  return pts;
}

function solveTwoBoneIK(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  L1: number,
  L2: number,
  bendDirection: number
) {
  const dx = bx - ax;
  const dy = by - ay;
  const dist = clamp(Math.hypot(dx, dy), Math.abs(L1 - L2) + 0.08, L1 + L2 - 0.08);
  const baseAngle = Math.atan2(dy, dx);
  const cosA = clamp((L1 * L1 + dist * dist - L2 * L2) / (2 * L1 * dist), -1, 1);
  const jointAngle = baseAngle + bendDirection * Math.acos(cosA);
  return {
    jx: ax + Math.cos(jointAngle) * L1,
    jy: ay + Math.sin(jointAngle) * L1,
  };
}

interface AppleSlot {
  el: SVGGElement;
  localX: number;
  localY: number;
  state: 'on-tree' | 'shaking' | 'empty' | 'regrowing';
  regrowAt: number;
  regrowStart: number;
}

interface TreeState {
  id: string;
  index: number;
  el: SVGGElement;
  canopyEl: SVGGElement;
  x: number;
  groundY: number;
  slope: number;
  scale: number;
  flipX: number;
  pivotX: number;
  pivotY: number;
  currentSwayDeg: number;
  lastDropTime: number;
  rustleTimer: number;
  rustleDuration: number;
  rustleAmp: number;
  pendingDropApple: AppleSlot | null;
  pendingDropDelay: number;
  apples: AppleSlot[];
}

interface FallingApple {
  tree: TreeState;
  container: SVGGElement;
  shadowEl: SVGEllipseElement;
  fruitEl: SVGGElement;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  omega: number;
  scale: number;
  groundY: number;
  slope: number;
  bounces: number;
  phase: 'falling' | 'rolling' | 'resting' | 'fading';
  restUntil: number;
  fadeStart: number;
}

export function CyclingSection() {
  const { hour, setCyclingActive } = useCircadian();
  const rootRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const speedRef = useRef<HTMLSpanElement>(null);

  const hourRef = useRef(hour);
  const rawScrollProgressRef = useRef(0);
  const isActiveRef = useRef(false);
  const applyAtmosphereTimeRef = useRef<((h: number) => void) | null>(null);

  const [hintDismissed, setHintDismissed] = useState(false);

  // Sync CircadianContext hour into CyclingSection atmosphere
  useEffect(() => {
    hourRef.current = hour;
    applyAtmosphereTimeRef.current?.(hour);
  }, [hour]);

  useEffect(() => {
    const rootEl = rootRef.current;
    const svgEl = svgRef.current;
    if (!rootEl || !svgEl) return;

    const q = <T extends Element>(id: string) => svgEl.querySelector<T>(`#${id}`);

    const sceneCamera = q<SVGGElement>('cyc-scene-camera');
    const celestialSun = q<SVGGElement>('cyc-celestial-sun');
    const celestialMoon = q<SVGGElement>('cyc-celestial-moon');
    const nightStarsGroup = q<SVGGElement>('cyc-night-stars');
    const headlightBeam = q<SVGPathElement>('cyc-bike-headlight-beam');
    const taillightGlow = q<SVGCircleElement>('cyc-bike-taillight-glow');

    const trackSpline = q<SVGPathElement>('cyc-cycling-track-spline');
    const benchesGroup = q<SVGGElement>('cyc-benches-group');
    const treesContainer = q<SVGGElement>('cyc-trees-container');
    const fallenApplesLayer = q<SVGGElement>('cyc-fallen-apples-layer');
    const shoulderGrassGroup = q<SVGGElement>('cyc-track-shoulder-grass');
    const fgBladesGroup = q<SVGGElement>('cyc-foreground-blades');

    const layerSky = q<SVGGElement>('cyc-layer-sky');
    const layerClouds = q<SVGGElement>('cyc-layer-clouds-small');
    const layerHillsFar = q<SVGGElement>('cyc-layer-hills-far');
    const layerHillsMid = q<SVGGElement>('cyc-layer-hills-mid');
    const layerTrackPlane = q<SVGGElement>('cyc-layer-track-plane');
    const layerFgGrass = q<SVGGElement>('cyc-layer-foreground-grass');

    const cyclistRig = q<SVGGElement>('cyc-cyclist-rig');
    const cyclistShadow = q<SVGGElement>('cyc-cyclist-ground-shadow');
    const bikeSprungMass = q<SVGGElement>('cyc-bike-sprung-mass');
    const wheelRear = q<SVGGElement>('cyc-wheel-rear');
    const wheelFront = q<SVGGElement>('cyc-wheel-front');
    const crankset = q<SVGGElement>('cyc-crankset');
    const riderUpperBody = q<SVGGElement>('cyc-rider-upper-body');

    const legNearThigh = q<SVGLineElement>('cyc-leg-near-thigh');
    const legNearShin = q<SVGLineElement>('cyc-leg-near-shin');
    const legFarThigh = q<SVGLineElement>('cyc-leg-far-thigh');
    const legFarShin = q<SVGLineElement>('cyc-leg-far-shin');
    const crankNear = q<SVGLineElement>('cyc-crank-near');
    const crankFar = q<SVGLineElement>('cyc-crank-far');
    const pedalNear = q<SVGGElement>('cyc-pedal-near');
    const pedalFar = q<SVGGElement>('cyc-pedal-far');
    const shoeNear = q<SVGGElement>('cyc-shoe-near');
    const shoeFar = q<SVGGElement>('cyc-shoe-far');

    const armNearUpper = q<SVGLineElement>('cyc-arm-near-upper');
    const armNearFore = q<SVGLineElement>('cyc-arm-near-fore');
    const armFarUpper = q<SVGLineElement>('cyc-arm-far-upper');
    const armFarFore = q<SVGLineElement>('cyc-arm-far-fore');
    const handNear = q<SVGCircleElement>('cyc-hand-near');

    const scarfBack = q<SVGPathElement>('cyc-scarf-tail-back');
    const scarfMain = q<SVGPathElement>('cyc-scarf-tail-main');
    const scarfStripe = q<SVGPathElement>('cyc-scarf-tail-stripe');

    if (
      !sceneCamera ||
      !celestialSun ||
      !celestialMoon ||
      !nightStarsGroup ||
      !headlightBeam ||
      !taillightGlow ||
      !trackSpline ||
      !benchesGroup ||
      !treesContainer ||
      !fallenApplesLayer ||
      !shoulderGrassGroup ||
      !fgBladesGroup ||
      !layerSky ||
      !layerClouds ||
      !layerHillsFar ||
      !layerHillsMid ||
      !layerTrackPlane ||
      !layerFgGrass ||
      !cyclistRig ||
      !cyclistShadow ||
      !bikeSprungMass ||
      !wheelRear ||
      !wheelFront ||
      !crankset ||
      !riderUpperBody ||
      !legNearThigh ||
      !legNearShin ||
      !legFarThigh ||
      !legFarShin ||
      !crankNear ||
      !crankFar ||
      !pedalNear ||
      !pedalFar ||
      !shoeNear ||
      !shoeFar ||
      !armNearUpper ||
      !armNearFore ||
      !armFarUpper ||
      !armFarFore ||
      !handNear ||
      !scarfBack ||
      !scarfMain ||
      !scarfStripe
    ) {
      return;
    }

    // Clear procedural containers on re-mount
    nightStarsGroup.innerHTML = '';
    benchesGroup.innerHTML = '';
    treesContainer.innerHTML = '';
    fallenApplesLayer.innerHTML = '';
    shoulderGrassGroup.innerHTML = '';
    fgBladesGroup.innerHTML = '';
    const farTreesGroup = q<SVGGElement>('cyc-far-hill-trees');
    const midProps = q<SVGGElement>('cyc-mid-hill-props');
    if (farTreesGroup) farTreesGroup.innerHTML = '';
    if (midProps) midProps.innerHTML = '';

    // Starfield
    const starNodes: Array<{ el: SVGCircleElement; phase: number; speed: number; baseOpacity: number }> = [];
    for (let i = 0; i < 52; i++) {
      const star = document.createElementNS(SVG_NS, 'circle');
      star.setAttribute('cx', randRange(-60, 1980).toFixed(1));
      star.setAttribute('cy', randRange(16, 460).toFixed(1));
      star.setAttribute('r', randRange(0.9, 2.2).toFixed(2));
      star.setAttribute('fill', Math.random() > 0.25 ? '#F5F9FF' : '#FFEBC8');
      nightStarsGroup.appendChild(star);
      starNodes.push({
        el: star,
        phase: randRange(0, 6.28),
        speed: randRange(0.9, 2.4),
        baseOpacity: randRange(0.42, 0.95),
      });
    }

    let currentNightFactor = 0;

    const applyTimeOfDay = (hourRaw: number) => {
      const h = ((hourRaw % 24) + 24) % 24;

      let k0 = TIME_KEYFRAMES[0];
      let k1 = TIME_KEYFRAMES[1];
      for (let i = 0; i < TIME_KEYFRAMES.length - 1; i++) {
        if (h >= TIME_KEYFRAMES[i].h && h <= TIME_KEYFRAMES[i + 1].h) {
          k0 = TIME_KEYFRAMES[i];
          k1 = TIME_KEYFRAMES[i + 1];
          break;
        }
      }
      const span = Math.max(0.001, k1.h - k0.h);
      const t = clamp((h - k0.h) / span, 0, 1);

      for (const key in k0.colors) {
        rootEl.style.setProperty(key, lerpHex(k0.colors[key], k1.colors[key], t));
      }
      rootEl.style.setProperty('--hud-bg', t < 0.5 ? k0.hudBg : k1.hudBg);
      rootEl.style.setProperty('--hud-border', t < 0.5 ? k0.hudBorder : k1.hudBorder);

      const sunProgress = (h - 5.75) / (19.25 - 5.75);
      const sunElevation = Math.sin(clamp(sunProgress, 0, 1) * Math.PI);
      const sunX = lerp(240, 1680, clamp(sunProgress, 0, 1));
      const sunY = lerp(520, 138, Math.pow(sunElevation, 0.78));
      const sunOpacity =
        sunProgress > -0.05 && sunProgress < 1.05 ? clamp(sunElevation * 2.2, 0, 1) : 0;
      celestialSun.setAttribute('transform', `translate(${sunX.toFixed(1)}, ${sunY.toFixed(1)})`);
      celestialSun.setAttribute('opacity', sunOpacity.toFixed(3));

      let nightFactor = 0;
      if (h >= 18.4 && h < 20.6) nightFactor = (h - 18.4) / 2.2;
      else if (h >= 20.6 || h < 5.0) nightFactor = 1;
      else if (h >= 5.0 && h < 6.6) nightFactor = 1 - (h - 5.0) / 1.6;
      currentNightFactor = clamp(nightFactor, 0, 1);

      const moonHour = h >= 18 ? h - 18 : h + 6;
      const moonProg = clamp(moonHour / 12, 0, 1);
      const moonElev = Math.sin(moonProg * Math.PI);
      const moonX = lerp(340, 1580, moonProg);
      const moonY = lerp(420, 145, Math.pow(moonElev, 0.8));
      celestialMoon.setAttribute('transform', `translate(${moonX.toFixed(1)}, ${moonY.toFixed(1)})`);
      celestialMoon.setAttribute('opacity', (currentNightFactor * 0.92).toFixed(3));
      nightStarsGroup.setAttribute(
        'opacity',
        (Math.pow(currentNightFactor, 1.35) * 0.95).toFixed(3)
      );

      const lampGlow = clamp((currentNightFactor - 0.25) / 0.55, 0, 1);
      headlightBeam.setAttribute('opacity', (lampGlow * 0.88).toFixed(3));
      taillightGlow.setAttribute('opacity', (lampGlow * 0.72).toFixed(3));
    };

    applyAtmosphereTimeRef.current = applyTimeOfDay;
    applyTimeOfDay(hourRef.current);

    // Procedural terrain
    const trackPoints = generateTrackWaypoints();
    const trackD = pointsToCubicBezier(trackPoints, 0.21, null);
    trackSpline.setAttribute('d', trackD);

    [
      'cyc-track-shadow-stroke',
      'cyc-track-curb-bottom',
      'cyc-track-curb-top',
      'cyc-track-asphalt-main',
      'cyc-track-asphalt-sheen',
      'cyc-track-dashes',
    ].forEach((id) => q(id)?.setAttribute('d', trackD));

    const hillBackPoints = trackPoints.map((p) => ({
      x: p.x,
      y: p.y - randRange(60, 78),
    }));
    const hillBackD = pointsToCubicBezier(hillBackPoints, 0.22, 1260);
    q('cyc-track-hill-back')?.setAttribute('d', hillBackD);

    const hillBackSheenBottom = hillBackPoints.map((p) => ({ x: p.x, y: p.y + 24 })).reverse();
    const ridgeTopStr = pointsToCubicBezier(hillBackPoints, 0.22, null);
    const ridgeBotStr = pointsToCubicBezier(hillBackSheenBottom, 0.22, null).replace(/^M/, 'L');
    q('cyc-track-hill-back-sheen')?.setAttribute('d', `${ridgeTopStr} ${ridgeBotStr} Z`);

    const hillFrontPoints = trackPoints.map((p) => ({ x: p.x, y: p.y + 23 }));
    q('cyc-track-hill-front')?.setAttribute(
      'd',
      pointsToCubicBezier(hillFrontPoints, 0.21, 1260)
    );

    const sampleUpperCrestY = (targetX: number) => {
      for (let i = 0; i < hillBackPoints.length - 1; i++) {
        const a = hillBackPoints[i];
        const b = hillBackPoints[i + 1];
        if (targetX >= a.x && targetX <= b.x) {
          const t = (targetX - a.x) / (b.x - a.x || 1);
          return lerp(a.y, b.y, t);
        }
      }
      return 620;
    };

    const buildHorizonPoints = (baseY: number, ampY: number, count: number) => {
      const pts: Array<{ x: number; y: number }> = [];
      const step = 3560 / count;
      for (let i = 0; i <= count; i++) {
        pts.push({
          x: -820 + i * step + (i > 0 && i < count ? randRange(-55, 55) : 0),
          y: baseY + randRange(-ampY, ampY),
        });
      }
      return pts;
    };

    const farHill1Pts = buildHorizonPoints(495, 42, 9);
    const farHill2Pts = buildHorizonPoints(546, 36, 10);
    const midHillPts = buildHorizonPoints(592, 46, 10);

    q('cyc-far-hill-1')?.setAttribute('d', pointsToCubicBezier(farHill1Pts, 0.24, 1140));
    q('cyc-far-hill-2')?.setAttribute('d', pointsToCubicBezier(farHill2Pts, 0.23, 1140));
    q('cyc-mid-hill-main')?.setAttribute('d', pointsToCubicBezier(midHillPts, 0.23, 1160));
    q('cyc-mid-hill-sheen')?.setAttribute(
      'd',
      pointsToCubicBezier(
        midHillPts.map((p) => ({ x: p.x, y: p.y + 18 })),
        0.23,
        1160
      )
    );

    const samplePolyY = (pts: Array<{ x: number; y: number }>, targetX: number) => {
      for (let i = 0; i < pts.length - 1; i++) {
        if (targetX >= pts[i].x && targetX <= pts[i + 1].x) {
          const t = (targetX - pts[i].x) / (pts[i + 1].x - pts[i].x || 1);
          return lerp(pts[i].y, pts[i + 1].y, t);
        }
      }
      return pts[0].y;
    };

    if (farTreesGroup) {
      for (let i = 0; i < 6; i++) {
        const cx = randRange(-500, 2420);
        const cy = samplePolyY(farHill1Pts, cx) + 8;
        const cluster = document.createElementNS(SVG_NS, 'path');
        cluster.setAttribute(
          'd',
          `M ${(cx - 24).toFixed(1)} ${cy.toFixed(1)} C ${(cx - 22).toFixed(1)} ${(cy - 13).toFixed(1)}, ${(cx - 8).toFixed(1)} ${(cy - 16).toFixed(1)}, ${(cx - 4).toFixed(1)} ${(cy - 7).toFixed(1)} C ${(cx + 2).toFixed(1)} ${(cy - 16).toFixed(1)}, ${(cx + 16).toFixed(1)} ${(cy - 13).toFixed(1)}, ${(cx + 18).toFixed(1)} ${(cy - 2).toFixed(1)} C ${(cx + 24).toFixed(1)} ${(cy - 9).toFixed(1)}, ${(cx + 34).toFixed(1)} ${(cy - 5).toFixed(1)}, ${(cx + 32).toFixed(1)} ${(cy + 4).toFixed(1)} Z`
        );
        farTreesGroup.appendChild(cluster);
      }
    }

    if (midProps) {
      const fxStart = randRange(-300, 1900);
      const fencePosts = 6;
      const postSpacing = 44;
      let rail1 = '';
      let rail2 = '';
      const fenceG = document.createElementNS(SVG_NS, 'g');
      fenceG.setAttribute('stroke', '#8E755B');
      fenceG.setAttribute('stroke-linecap', 'round');
      fenceG.setAttribute('opacity', '0.68');

      for (let i = 0; i < fencePosts; i++) {
        const px = fxStart + i * postSpacing;
        const py = samplePolyY(midHillPts, px) + 12;
        rail1 +=
          i === 0
            ? `M ${px.toFixed(1)} ${(py - 12).toFixed(1)}`
            : ` L ${px.toFixed(1)} ${(py - 12).toFixed(1)}`;
        rail2 +=
          i === 0
            ? `M ${px.toFixed(1)} ${(py - 5).toFixed(1)}`
            : ` L ${px.toFixed(1)} ${(py - 5).toFixed(1)}`;
        const post = document.createElementNS(SVG_NS, 'line');
        post.setAttribute('x1', px.toFixed(1));
        post.setAttribute('y1', (py - 17).toFixed(1));
        post.setAttribute('x2', px.toFixed(1));
        post.setAttribute('y2', (py + 9).toFixed(1));
        post.setAttribute('stroke', '#755E47');
        post.setAttribute('stroke-width', '3');
        fenceG.appendChild(post);
      }
      [rail1, rail2].forEach((r) => {
        const p = document.createElementNS(SVG_NS, 'path');
        p.setAttribute('d', r);
        p.setAttribute('fill', 'none');
        p.setAttribute('stroke-width', '2');
        fenceG.appendChild(p);
      });
      midProps.appendChild(fenceG);

      for (let t = 0; t < 3; t++) {
        const bx = randRange(-450 + t * 950, 350 + t * 950);
        const by = samplePolyY(midHillPts, bx) + 16;
        const sc = randRange(0.55, 0.68);
        const g = document.createElementNS(SVG_NS, 'g');
        g.setAttribute(
          'transform',
          `translate(${bx.toFixed(1)}, ${by.toFixed(1)}) scale(${sc.toFixed(2)})`
        );
        g.setAttribute('opacity', '0.88');
        g.innerHTML = `
          <ellipse cx="4" cy="4" rx="58" ry="11" fill="url(#cyc-grad-soft-shadow)" opacity="0.6" />
          <path d="M -8 4 C -6 -22, -4 -48, -6 -76 L -22 -102 M 8 4 C 6 -22, 4 -48, 7 -78 L 24 -104" fill="none" stroke="var(--tree-bark-mid)" stroke-width="11" stroke-linecap="round" />
          <path d="M -68 -105 C -76 -144, -44 -176, -6 -170 C 12 -192, 56 -188, 68 -154 C 92 -144, 92 -104, 66 -92 C 42 -78, -42 -78, -68 -105 Z" fill="var(--foliage-deep)" />
          <path d="M -60 -116 C -68 -150, -34 -182, 2 -174 C 24 -194, 62 -184, 68 -148 C 84 -136, 78 -104, 52 -98 C 24 -92, -36 -94, -60 -116 Z" fill="var(--foliage-mid)" />
          <path d="M -46 -134 C -44 -162, -16 -178, 10 -168 C 26 -184, 52 -174, 54 -148 C 36 -144, -22 -136, -46 -134 Z" fill="var(--foliage-light)" opacity="0.8" />
        `;
        midProps.appendChild(g);
      }

      for (let b = 0; b < 5; b++) {
        const hx = randRange(-500 + b * 580, -100 + b * 580);
        const hy = samplePolyY(midHillPts, hx) + 14;
        const bush = document.createElementNS(SVG_NS, 'path');
        bush.setAttribute(
          'd',
          `M ${(hx - 48).toFixed(1)} ${hy.toFixed(1)} C ${(hx - 44).toFixed(1)} ${(hy - 18).toFixed(1)}, ${(hx - 20).toFixed(1)} ${(hy - 22).toFixed(1)}, ${(hx - 8).toFixed(1)} ${(hy - 10).toFixed(1)} C ${(hx + 4).toFixed(1)} ${(hy - 22).toFixed(1)}, ${(hx + 28).toFixed(1)} ${(hy - 18).toFixed(1)}, ${(hx + 34).toFixed(1)} ${(hy - 4).toFixed(1)} C ${(hx + 46).toFixed(1)} ${(hy - 10).toFixed(1)}, ${(hx + 58).toFixed(1)} ${(hy - 2).toFixed(1)}, ${(hx + 54).toFixed(1)} ${(hy + 6).toFixed(1)} L ${(hx - 52).toFixed(1)} ${(hy + 6).toFixed(1)} Z`
        );
        bush.setAttribute('fill', 'var(--hill-mid-shadow)');
        bush.setAttribute('opacity', '0.72');
        midProps.appendChild(bush);
      }
    }

    const totalTrackLength = trackSpline.getTotalLength();

    const sampleTrackAtX = (targetX: number) => {
      let lo = 0;
      let hi = totalTrackLength;
      for (let i = 0; i < 22; i++) {
        const mid = (lo + hi) * 0.5;
        const pt = trackSpline.getPointAtLength(mid);
        if (pt.x < targetX) lo = mid;
        else hi = mid;
      }
      const s = (lo + hi) * 0.5;
      const p = trackSpline.getPointAtLength(s);
      const p1 = trackSpline.getPointAtLength(Math.max(0, s - 6));
      const p2 = trackSpline.getPointAtLength(Math.min(totalTrackLength, s + 6));
      const slope = (p2.y - p1.y) / (p2.x - p1.x || 1);
      return { x: p.x, y: p.y, s, slope };
    };

    const S_START = sampleTrackAtX(-160).s;
    const S_END = sampleTrackAtX(2080).s;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = reducedMotionQuery.matches;

    const treeStates: TreeState[] = [];
    const fallingApples: FallingApple[] = [];

    const triggerTreeRustle = (tree: TreeState, duration = 0.38, amp = 1.1) => {
      tree.rustleTimer = duration;
      tree.rustleDuration = duration;
      tree.rustleAmp = amp;
    };

    const queueAppleDropFromTree = (tree: TreeState, now: number, anticipationSec = 0.35) => {
      const available = tree.apples.filter((a) => a.state === 'on-tree');
      if (available.length === 0) return false;
      const chosen = available[Math.floor(Math.random() * available.length)];
      chosen.state = 'shaking';
      tree.pendingDropApple = chosen;
      tree.pendingDropDelay = anticipationSec;
      tree.lastDropTime = now;
      triggerTreeRustle(tree, Math.max(anticipationSec + 0.12, 0.38), 1.35);
      return true;
    };

    // Place 7-10 apple trees
    const placedTreeXs: number[] = [];
    const targetTreeCount = randInt(7, 10);
    for (let i = 0; i < targetTreeCount; i++) {
      let tx: number | null = null;
      for (let attempt = 0; attempt < 90; attempt++) {
        const candidate = randRange(-480, 2400);
        if (placedTreeXs.every((existing) => Math.abs(existing - candidate) >= 165)) {
          tx = candidate;
          break;
        }
      }
      if (tx !== null) placedTreeXs.push(tx);
    }

    const treeSpecs = placedTreeXs
      .map((tx, idx) => {
        const sample = sampleTrackAtX(tx);
        const crestY = sampleUpperCrestY(tx);
        const maxSafeOffset = Math.max(38, sample.y - (crestY + 14));
        const vergeOffset = randRange(36, Math.min(58, maxSafeOffset));
        const groundY = sample.y - vergeOffset;
        const scale = randRange(0.82, 1.15);
        const flipX = Math.random() > 0.5 ? 1 : -1;
        const tpl = TREE_TEMPLATES[Math.floor(Math.random() * TREE_TEMPLATES.length)];
        return { idx, tx, sample, groundY, scale, flipX, tpl };
      })
      .sort((a, b) => a.groundY - b.groundY);

    const treeCleanupFns: Array<() => void> = [];

    treeSpecs.forEach((spec, idx) => {
      const { tx, sample, groundY, scale, flipX, tpl } = spec;
      const treeEl = document.createElementNS(SVG_NS, 'g');
      treeEl.setAttribute('class', 'apple-tree');
      treeEl.setAttribute('id', `cyc-tree-${idx + 1}`);
      treeEl.setAttribute('tabindex', '0');
      treeEl.setAttribute('role', 'button');
      treeEl.setAttribute('aria-label', `Shake apple tree ${idx + 1}`);
      treeEl.setAttribute('data-cursor', 'SHAKE');
      treeEl.setAttribute(
        'transform',
        `translate(${tx.toFixed(1)}, ${groundY.toFixed(1)}) scale(${(scale * flipX).toFixed(3)}, ${scale.toFixed(3)})`
      );

      const appleCount = randInt(4, 8);
      const appleCoords: Array<{ x: number; y: number; rot: number; sc: number }> = [];
      const z = tpl.appleZone;
      for (let a = 0; a < appleCount; a++) {
        for (let tries = 0; tries < 50; tries++) {
          const angle = Math.random() * Math.PI * 2;
          const radius = Math.sqrt(Math.random());
          const ax = z.cx + Math.cos(angle) * z.rx * radius;
          const ay = z.cy + Math.sin(angle) * z.ry * radius;
          if (appleCoords.every((p) => Math.hypot(p.x - ax, p.y - ay) >= 26)) {
            appleCoords.push({
              x: ax,
              y: ay,
              rot: randRange(-18, 18),
              sc: randRange(0.86, 1.14),
            });
            break;
          }
        }
      }

      const applesMarkup = appleCoords
        .map(
          (p) =>
            `<g class="canopy-apple" data-lx="${p.x.toFixed(1)}" data-ly="${p.y.toFixed(1)}" transform="translate(${p.x.toFixed(1)}, ${p.y.toFixed(1)}) rotate(${p.rot.toFixed(1)}) scale(${p.sc.toFixed(2)})"><use href="#cyc-apple-fruit" /></g>`
        )
        .join('');

      treeEl.innerHTML = `
        <ellipse cx="5" cy="4" rx="${tpl.shadowRx}" ry="14" fill="url(#cyc-grad-soft-shadow)" />
        <path d="${tpl.trunk}" fill="url(#cyc-grad-bark)" />
        <path d="M -6 -6 C -5 -38, -6 -68, -7 -92" fill="none" stroke="var(--tree-bark-hi)" stroke-width="2.2" stroke-linecap="round" opacity="0.46" />
        <path d="M -24 5 Q -20 -6 -15 5 M -8 6 Q -4 -8 1 6 M 13 5 Q 18 -7 23 5" fill="none" stroke="var(--turf-track-deep)" stroke-width="2.5" stroke-linecap="round" />
        <g class="tree-canopy">
          <path d="${tpl.canopyDeep}" fill="var(--foliage-deep)" />
          <path d="${tpl.canopyMid}" fill="var(--foliage-mid)" />
          <path d="${tpl.canopyLight}" fill="var(--foliage-light)" />
          <path d="${tpl.canopySun}" fill="var(--foliage-sun)" opacity="0.72" />
          <g class="tree-apples">${applesMarkup}</g>
        </g>
      `;

      treesContainer.appendChild(treeEl);

      const canopyEl = treeEl.querySelector('.tree-canopy') as SVGGElement;
      const appleSlots: AppleSlot[] = Array.from(
        treeEl.querySelectorAll<SVGGElement>('.canopy-apple')
      ).map((el) => ({
        el,
        localX: parseFloat(el.dataset.lx ?? '0'),
        localY: parseFloat(el.dataset.ly ?? '0'),
        state: 'on-tree',
        regrowAt: 0,
        regrowStart: 0,
      }));

      const state: TreeState = {
        id: treeEl.id,
        index: idx,
        el: treeEl,
        canopyEl,
        x: tx,
        groundY,
        slope: sample.slope,
        scale,
        flipX,
        pivotX: tpl.pivotX,
        pivotY: tpl.pivotY,
        currentSwayDeg: 0,
        lastDropTime: -APPLE_TREE_COOLDOWN_MS,
        rustleTimer: 0,
        rustleDuration: 0.4,
        rustleAmp: 1.0,
        pendingDropApple: null,
        pendingDropDelay: 0,
        apples: appleSlots,
      };

      const handleTreeInteract = () => {
        if (reducedMotion) return;
        triggerTreeRustle(state, 0.55, 1.8);
        const now = performance.now();
        if (
          now - state.lastDropTime >= APPLE_TREE_COOLDOWN_MS &&
          fallingApples.length < MAX_GROUND_APPLES &&
          !state.pendingDropApple
        ) {
          queueAppleDropFromTree(state, now, 0.24);
        }
      };

      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleTreeInteract();
        }
      };

      treeEl.addEventListener('click', handleTreeInteract);
      treeEl.addEventListener('keydown', onKeyDown);
      treeCleanupFns.push(() => {
        treeEl.removeEventListener('click', handleTreeInteract);
        treeEl.removeEventListener('keydown', onKeyDown);
      });

      treeStates.push(state);
    });

    // Place 3-4 horizontally leveled park benches
    const placedBenchXs: number[] = [];
    const targetBenchCount = randInt(3, 4);
    for (let i = 0; i < targetBenchCount; i++) {
      let bestCandidate: { x: number; sample: ReturnType<typeof sampleTrackAtX> } | null = null;
      let bestScore = Infinity;

      for (let attempt = 0; attempt < 90; attempt++) {
        const cx = randRange(-400, 2320);
        const farFromBenches = placedBenchXs.every((bx) => Math.abs(bx - cx) >= 350);
        const farFromTrees = placedTreeXs.every((tx) => Math.abs(tx - cx) >= 105);
        if (!farFromBenches || !farFromTrees) continue;

        const s = sampleTrackAtX(cx);
        const score = Math.abs(s.slope) + Math.random() * 0.14;
        if (score < bestScore) {
          bestScore = score;
          bestCandidate = { x: cx, sample: s };
        }
      }

      if (bestCandidate) {
        placedBenchXs.push(bestCandidate.x);
        const bScale = randRange(0.92, 1.03);
        const benchOffset = randRange(34, 41);
        const benchEl = document.createElementNS(SVG_NS, 'g');
        benchEl.setAttribute('class', 'park-bench');
        benchEl.setAttribute(
          'transform',
          `translate(${bestCandidate.sample.x.toFixed(1)}, ${(bestCandidate.sample.y - benchOffset).toFixed(1)}) scale(${bScale.toFixed(2)})`
        );
        const useEl = document.createElementNS(SVG_NS, 'use');
        useEl.setAttribute('href', '#cyc-park-bench-asset');
        benchEl.appendChild(useEl);
        benchesGroup.appendChild(benchEl);
      }
    }

    // Shoulder & foreground grass
    const swayingTufts: Array<{
      el: SVGGElement;
      x: number;
      y: number;
      phase: number;
      amp: number;
    }> = [];

    for (let s = 70; s < totalTrackLength - 70; s += randRange(36, 76)) {
      const pt = trackSpline.getPointAtLength(s);
      const gx = pt.x;
      const gy = pt.y + randRange(23, 29);
      const g = document.createElementNS(SVG_NS, 'g');
      g.setAttribute('transform', `translate(${gx.toFixed(1)}, ${gy.toFixed(1)})`);

      const bladeCount = randInt(3, 5);
      let pathStr = '';
      for (let b = 0; b < bladeCount; b++) {
        const bx = (b - (bladeCount - 1) * 0.5) * 4.5;
        const h = randRange(9, 19);
        const lean = randRange(-4.5, 4.5);
        pathStr += `M ${bx.toFixed(1)} 2 Q ${(bx + lean * 0.6).toFixed(1)} ${(-h * 0.6).toFixed(1)} ${(bx + lean).toFixed(1)} ${(-h).toFixed(1)} `;
      }

      const blades = document.createElementNS(SVG_NS, 'path');
      blades.setAttribute('d', pathStr);
      blades.setAttribute('fill', 'none');
      blades.setAttribute(
        'stroke',
        Math.random() > 0.45 ? 'var(--turf-track-deep)' : 'var(--turf-foreground-mid)'
      );
      blades.setAttribute('stroke-width', randRange(1.8, 2.9).toFixed(1));
      blades.setAttribute('stroke-linecap', 'round');
      g.appendChild(blades);

      if (Math.random() > 0.72) {
        const flower = document.createElementNS(SVG_NS, 'circle');
        flower.setAttribute('cx', randRange(-5, 5).toFixed(1));
        flower.setAttribute('cy', (-randRange(7, 13)).toFixed(1));
        flower.setAttribute('r', randRange(1.7, 2.8).toFixed(1));
        flower.setAttribute('fill', Math.random() > 0.5 ? '#FBF7E8' : '#F3D26B');
        g.appendChild(flower);
      }

      shoulderGrassGroup.appendChild(g);
      swayingTufts.push({
        el: g,
        x: gx,
        y: gy,
        phase: randRange(0, 6.28),
        amp: randRange(2.2, 4.4),
      });
    }

    for (let x = -780; x <= 2700; x += randRange(32, 62)) {
      const edgeProximity = Math.abs((x - 960) / 1700);
      const baseH = 26 + edgeProximity * 32 + randRange(0, 26);
      const baseY = 1052 + randRange(0, 26);

      const tuft = document.createElementNS(SVG_NS, 'g');
      tuft.setAttribute('transform', `translate(${x.toFixed(1)}, ${baseY.toFixed(1)})`);

      const count = randInt(3, 5);
      let d = '';
      for (let i = 0; i < count; i++) {
        const ox = (i - 1) * 7;
        const h = baseH * randRange(0.65, 1.2);
        const tipX = ox + randRange(-12, 14);
        d += `M ${(ox - 3).toFixed(1)} 16 Q ${(ox + (tipX - ox) * 0.4).toFixed(1)} ${(-h * 0.55).toFixed(1)} ${tipX.toFixed(1)} ${(-h).toFixed(1)} Q ${(ox + (tipX - ox) * 0.65 + 4).toFixed(1)} ${(-h * 0.48).toFixed(1)} ${(ox + 3.5).toFixed(1)} 16 Z `;
      }

      const p = document.createElementNS(SVG_NS, 'path');
      p.setAttribute('d', d);
      p.setAttribute(
        'fill',
        Math.random() > 0.35 ? 'var(--turf-foreground-dark)' : 'var(--turf-foreground-mid)'
      );
      tuft.appendChild(p);

      if (Math.random() > 0.78) {
        const stemH = baseH * 0.75;
        const dot = document.createElementNS(SVG_NS, 'circle');
        dot.setAttribute('cx', randRange(-7, 7).toFixed(1));
        dot.setAttribute('cy', (-stemH).toFixed(1));
        dot.setAttribute('r', randRange(2.4, 3.8).toFixed(1));
        dot.setAttribute('fill', Math.random() > 0.55 ? '#F6EBC8' : '#E7C86C');
        dot.setAttribute('opacity', '0.82');
        tuft.appendChild(dot);
      }

      fgBladesGroup.appendChild(tuft);
      swayingTufts.push({
        el: tuft,
        x,
        y: baseY,
        phase: randRange(0, 6.28),
        amp: randRange(3.4, 6.2),
      });
    }

    const cloudEls = Array.from(svgEl.querySelectorAll<SVGGElement>('.sky-cloud'));
    const clouds = cloudEls.map((el, i) => ({
      el,
      x: ((i * 395 + randRange(40, 260)) % 2100) - 80,
      y: randRange(102, 245),
      speed: parseFloat(el.dataset.speed ?? '3') * randRange(0.85, 1.18),
    }));

    let smoothedProgress = 0;
    let currentArcS = S_START;
    let prevArcS = S_START;
    let wheelAngleRad = 0;
    let crankAngleRad = 0.55;
    let currentVelocity = 0;
    let smoothedPitchRad = 0;
    let prevPitchRad = 0;
    let suspensionSquash = 0;
    let smoothedSpeedKmh = 0;
    let camPanX = 0;

    let targetPointerX = 0;
    let targetPointerY = 0;
    let pointerX = 0;
    let pointerY = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion || !isActiveRef.current) return;
      targetPointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetPointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onPointerLeave = () => {
      targetPointerX = 0;
      targetPointerY = 0;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);

    let gustActive = false;
    let gustFrontX = -420;
    let gustStrength = 0;
    let nextGustTime = performance.now() + randRange(8000, 15000);

    const sampleWindAt = (x: number, tSec: number, phaseOffset = 0) => {
      const w1 = Math.sin(tSec * 0.85 + phaseOffset);
      const w2 = Math.sin(tSec * 0.85 * 1.618 + phaseOffset * 1.43);
      const w3 = Math.sin(tSec * 0.85 * 2.37 + phaseOffset * 0.71);
      let wind = 0.5 * w1 + 0.32 * w2 + 0.18 * w3;
      if (gustActive) {
        const dist = (x - gustFrontX) / 380;
        wind += gustStrength * Math.exp(-(dist * dist));
      }
      return wind;
    };

    let nextAutoAppleDropTime = performance.now() + randRange(APPLE_DROP_MIN_MS, APPLE_DROP_MAX_MS);

    const detachApple = (tree: TreeState, appleSlot: AppleSlot, now: number) => {
      appleSlot.state = 'empty';
      appleSlot.el.style.opacity = '0';
      appleSlot.regrowAt = now + randRange(18000, 32000);

      const rad = (tree.currentSwayDeg * Math.PI) / 180;
      const rx = appleSlot.localX - tree.pivotX;
      const ry = appleSlot.localY - tree.pivotY;
      const rotatedX = tree.pivotX + rx * Math.cos(rad) - ry * Math.sin(rad);
      const rotatedY = tree.pivotY + rx * Math.sin(rad) + ry * Math.cos(rad);

      const worldX = tree.x + rotatedX * tree.scale * tree.flipX;
      const worldY = tree.groundY + rotatedY * tree.scale;

      const horizontalOffset = clamp(worldX - tree.x, -85 * tree.scale, 85 * tree.scale);
      const targetGroundY = tree.groundY + horizontalOffset * tree.slope + randRange(-2, 13);

      const container = document.createElementNS(SVG_NS, 'g');
      const shadowEl = document.createElementNS(SVG_NS, 'ellipse');
      shadowEl.setAttribute('rx', '6.5');
      shadowEl.setAttribute('ry', '2.4');
      shadowEl.setAttribute('fill', '#192815');
      shadowEl.setAttribute('opacity', '0');

      const fruitEl = document.createElementNS(SVG_NS, 'g');
      const useEl = document.createElementNS(SVG_NS, 'use');
      useEl.setAttribute('href', '#cyc-apple-fruit');
      fruitEl.appendChild(useEl);

      container.appendChild(shadowEl);
      container.appendChild(fruitEl);
      fallenApplesLayer.appendChild(container);

      fallingApples.push({
        tree,
        container,
        shadowEl,
        fruitEl,
        x: worldX,
        y: worldY,
        vx: randRange(-14, 18),
        vy: 15,
        rot: randRange(-15, 15),
        omega: randRange(-110, 110),
        scale: tree.scale * 0.96,
        groundY: targetGroundY,
        slope: tree.slope,
        bounces: 0,
        phase: 'falling',
        restUntil: 0,
        fadeStart: 0,
      });
    };

    const updateAppleSystem = (now: number, dt: number) => {
      if (reducedMotion) return;

      if (now >= nextAutoAppleDropTime) {
        nextAutoAppleDropTime = now + randRange(APPLE_DROP_MIN_MS, APPLE_DROP_MAX_MS);
        if (fallingApples.length < MAX_GROUND_APPLES) {
          const eligibleTrees = treeStates.filter(
            (t) =>
              !t.pendingDropApple &&
              now - t.lastDropTime >= APPLE_TREE_COOLDOWN_MS &&
              t.apples.some((a) => a.state === 'on-tree')
          );
          if (eligibleTrees.length > 0) {
            const pick = eligibleTrees[Math.floor(Math.random() * eligibleTrees.length)];
            queueAppleDropFromTree(pick, now, 0.35);
          }
        }
      }

      for (let i = 0; i < treeStates.length; i++) {
        const tree = treeStates[i];
        if (tree.pendingDropApple) {
          tree.pendingDropDelay -= dt;
          if (tree.pendingDropDelay <= 0) {
            const slot = tree.pendingDropApple;
            tree.pendingDropApple = null;
            detachApple(tree, slot, now);
          }
        }

        for (let j = 0; j < tree.apples.length; j++) {
          const slot = tree.apples[j];
          if (slot.state === 'empty' && now >= slot.regrowAt) {
            slot.state = 'regrowing';
            slot.regrowStart = now;
          } else if (slot.state === 'regrowing') {
            const p = clamp((now - slot.regrowStart) / 3600, 0, 1);
            slot.el.style.opacity = p.toFixed(3);
            if (p >= 1) {
              slot.state = 'on-tree';
              slot.el.style.opacity = '1';
            }
          }
        }
      }

      for (let i = fallingApples.length - 1; i >= 0; i--) {
        const a = fallingApples[i];

        if (a.phase === 'falling') {
          a.vy += APPLE_GRAVITY * dt;
          a.x += a.vx * dt;
          a.y += a.vy * dt;
          a.rot += a.omega * dt;

          const currentGroundY = a.groundY + (a.x - a.tree.x) * a.slope * 0.25;
          if (a.y >= currentGroundY) {
            a.y = currentGroundY;
            a.bounces++;
            if (a.bounces <= 2 && Math.abs(a.vy) > 55) {
              const restitution = a.bounces === 1 ? 0.34 : 0.24;
              a.vy = -Math.abs(a.vy) * restitution;
              a.vx = a.vx * 0.72 + a.slope * 55 + randRange(-16, 16);
              a.omega = (a.vx / 5.5) * (180 / Math.PI);
            } else {
              a.vy = 0;
              a.phase = 'rolling';
              a.vx = clamp(a.vx + a.slope * 34, -46, 46);
            }
          }
        } else if (a.phase === 'rolling') {
          a.x += a.vx * dt;
          a.y += a.vx * a.slope * dt;
          a.vx *= Math.exp(-4.6 * dt);
          a.rot += ((a.vx * dt) / 5.5) * (180 / Math.PI);

          if (Math.abs(a.vx) < 2.2) {
            a.vx = 0;
            a.phase = 'resting';
            a.restUntil =
              now + randRange(APPLE_REST_DURATION_MS.min, APPLE_REST_DURATION_MS.max);
          }
        } else if (a.phase === 'resting') {
          if (now >= a.restUntil) {
            a.phase = 'fading';
            a.fadeStart = now;
          }
        } else if (a.phase === 'fading') {
          const fadeP = clamp((now - a.fadeStart) / 1500, 0, 1);
          a.container.setAttribute('opacity', (1 - fadeP).toFixed(3));
          if (fadeP >= 1) {
            a.container.remove();
            fallingApples.splice(i, 1);
            continue;
          }
        }

        const shadowGroundY =
          a.phase === 'falling' ? a.groundY + (a.x - a.tree.x) * a.slope * 0.25 : a.y;
        const heightAboveGround = Math.max(0, shadowGroundY - a.y);
        const shadowProximity = clamp(1 - heightAboveGround / 170, 0, 1);

        a.shadowEl.setAttribute('cx', a.x.toFixed(1));
        a.shadowEl.setAttribute('cy', (shadowGroundY + 4.2 * a.scale).toFixed(1));
        a.shadowEl.setAttribute(
          'rx',
          (6.4 * a.scale * (0.45 + 0.55 * shadowProximity)).toFixed(1)
        );
        a.shadowEl.setAttribute(
          'ry',
          (2.3 * a.scale * (0.45 + 0.55 * shadowProximity)).toFixed(1)
        );
        a.shadowEl.setAttribute('opacity', (0.36 * shadowProximity).toFixed(2));

        a.fruitEl.setAttribute(
          'transform',
          `translate(${a.x.toFixed(1)}, ${a.y.toFixed(1)}) rotate(${a.rot.toFixed(1)}) scale(${a.scale.toFixed(3)})`
        );
      }
    };

    const BB = { x: -8, y: -31 };
    const GRIP = { x: 19, y: -98 };

    const updateCyclist = (tSec: number, dt: number) => {
      const targetArcS = lerp(S_START, S_END, rawScrollProgressRef.current);
      prevArcS = currentArcS;

      if (reducedMotion) {
        currentArcS = targetArcS;
      } else {
        const desiredStep = (targetArcS - currentArcS) * (1 - Math.exp(-SCROLL_DAMPING * dt));
        const maxStep = MAX_CYCLIST_SPEED * dt;
        const clampedStep = clamp(desiredStep, -maxStep, maxStep);
        currentArcS += clampedStep;
      }

      smoothedProgress = clamp((currentArcS - S_START) / (S_END - S_START || 1), 0, 1);
      const ds = currentArcS - prevArcS;
      currentVelocity = dt > 0.0001 ? ds / dt : 0;

      const sRear = clamp(currentArcS - WHEELBASE * 0.5, 0, totalTrackLength);
      const sFront = clamp(currentArcS + WHEELBASE * 0.5, 0, totalTrackLength);
      const P1 = trackSpline.getPointAtLength(sRear);
      const P2 = trackSpline.getPointAtLength(sFront);

      const midX = (P1.x + P2.x) * 0.5;
      const midY = (P1.y + P2.y) * 0.5;
      const pitchRad = Math.atan2(P2.y - P1.y, P2.x - P1.x);
      const pitchDeg = (pitchRad * 180) / Math.PI;

      const pitchDelta = pitchRad - prevPitchRad;
      prevPitchRad = pitchRad;
      if (!reducedMotion && ds > 0 && pitchDelta < -0.0008) {
        suspensionSquash = Math.min(2.2, suspensionSquash + Math.abs(pitchDelta) * 20);
      }
      suspensionSquash *= Math.exp(-8.5 * dt);
      smoothedPitchRad += (pitchRad - smoothedPitchRad) * (1 - Math.exp(-5.5 * dt));

      cyclistRig.setAttribute(
        'transform',
        `translate(${midX.toFixed(2)}, ${midY.toFixed(2)}) rotate(${pitchDeg.toFixed(2)})`
      );
      cyclistShadow.setAttribute(
        'transform',
        `translate(${midX.toFixed(2)}, ${(midY + 3).toFixed(2)}) rotate(${pitchDeg.toFixed(2)})`
      );

      wheelAngleRad += ds / WHEEL_RADIUS;
      const wheelDeg = (wheelAngleRad * 180) / Math.PI;
      wheelRear.setAttribute('transform', `translate(-57, -33) rotate(${wheelDeg.toFixed(2)})`);
      wheelFront.setAttribute('transform', `translate(57, -33) rotate(${wheelDeg.toFixed(2)})`);

      const speedAbs = Math.abs(currentVelocity);
      const downhillCoastFactor =
        pitchDeg > 3.2 && ds > 0 && speedAbs < 85 ? clamp(speedAbs / 85, 0.25, 1) : 1;
      crankAngleRad += (ds / WHEEL_RADIUS / GEAR_RATIO) * downhillCoastFactor;
      const crankDeg = (crankAngleRad * 180) / Math.PI;
      crankset.setAttribute(
        'transform',
        `translate(${BB.x}, ${BB.y}) rotate(${crankDeg.toFixed(2)})`
      );

      const speedNorm = clamp(speedAbs / MAX_CYCLIST_SPEED, 0, 1);
      const roadVibration = reducedMotion
        ? 0
        : (Math.sin(currentArcS * 0.14) * 0.65 + Math.sin(currentArcS * 0.39) * 0.35) * speedNorm;
      const cadenceBob = reducedMotion ? 0 : Math.sin(crankAngleRad * 2) * 0.6 * speedNorm;
      const sprungOffsetY = roadVibration + cadenceBob + suspensionSquash;
      bikeSprungMass.setAttribute('transform', `translate(0, ${sprungOffsetY.toFixed(2)})`);

      const slopeLeanDeg = clamp(-((smoothedPitchRad * 180) / Math.PI) * 0.55, -5.5, 7.5);
      const idleBreath = reducedMotion
        ? 0
        : Math.sin(tSec * 2.0) * 1.15 * (1 - speedNorm * 0.55);
      const activeBreath = reducedMotion ? 0 : Math.sin(crankAngleRad * 2) * 0.75 * speedNorm;
      const torsoLeanDeg = slopeLeanDeg + idleBreath * 0.55 + activeBreath * 0.4;

      const hipX = -29;
      const hipY = -95 + idleBreath * 0.45;
      riderUpperBody.setAttribute(
        'transform',
        `rotate(${torsoLeanDeg.toFixed(2)}, ${hipX}, ${hipY.toFixed(2)}) translate(0, ${(idleBreath * 0.45).toFixed(2)})`
      );

      const torsoRad = (torsoLeanDeg * Math.PI) / 180;
      const baseShoulderDx = -11 - hipX;
      const baseShoulderDy = -132 - hipY;
      const shoulderX =
        hipX + baseShoulderDx * Math.cos(torsoRad) - baseShoulderDy * Math.sin(torsoRad);
      const shoulderY =
        hipY + baseShoulderDx * Math.sin(torsoRad) + baseShoulderDy * Math.cos(torsoRad);

      const nearElbow = solveTwoBoneIK(
        shoulderX,
        shoulderY,
        GRIP.x,
        GRIP.y,
        UPPER_ARM_LENGTH,
        FOREARM_LENGTH,
        1
      );
      armNearUpper.setAttribute('x1', shoulderX.toFixed(1));
      armNearUpper.setAttribute('y1', shoulderY.toFixed(1));
      armNearUpper.setAttribute('x2', nearElbow.jx.toFixed(1));
      armNearUpper.setAttribute('y2', nearElbow.jy.toFixed(1));
      armNearFore.setAttribute('x1', nearElbow.jx.toFixed(1));
      armNearFore.setAttribute('y1', nearElbow.jy.toFixed(1));
      armNearFore.setAttribute('x2', String(GRIP.x));
      armNearFore.setAttribute('y2', String(GRIP.y));
      handNear.setAttribute('cx', String(GRIP.x));
      handNear.setAttribute('cy', String(GRIP.y));

      const farShoulderX = shoulderX + 3.5;
      const farShoulderY = shoulderY + 1;
      const farGripX = GRIP.x + 2.5;
      const farGripY = GRIP.y - 1;
      const farElbow = solveTwoBoneIK(
        farShoulderX,
        farShoulderY,
        farGripX,
        farGripY,
        UPPER_ARM_LENGTH,
        FOREARM_LENGTH,
        1
      );
      armFarUpper.setAttribute('x1', farShoulderX.toFixed(1));
      armFarUpper.setAttribute('y1', farShoulderY.toFixed(1));
      armFarUpper.setAttribute('x2', farElbow.jx.toFixed(1));
      armFarUpper.setAttribute('y2', farElbow.jy.toFixed(1));
      armFarFore.setAttribute('x1', farElbow.jx.toFixed(1));
      armFarFore.setAttribute('y1', farElbow.jy.toFixed(1));
      armFarFore.setAttribute('x2', String(farGripX));
      armFarFore.setAttribute('y2', String(farGripY));

      const nearPedalX = BB.x + Math.cos(crankAngleRad) * CRANK_LENGTH;
      const nearPedalY = BB.y + Math.sin(crankAngleRad) * CRANK_LENGTH;
      const farPedalX = BB.x - Math.cos(crankAngleRad) * CRANK_LENGTH;
      const farPedalY = BB.y - Math.sin(crankAngleRad) * CRANK_LENGTH;

      crankNear.setAttribute('x2', nearPedalX.toFixed(2));
      crankNear.setAttribute('y2', nearPedalY.toFixed(2));
      pedalNear.setAttribute(
        'transform',
        `translate(${nearPedalX.toFixed(2)}, ${nearPedalY.toFixed(2)})`
      );

      crankFar.setAttribute('x2', farPedalX.toFixed(2));
      crankFar.setAttribute('y2', farPedalY.toFixed(2));
      pedalFar.setAttribute(
        'transform',
        `translate(${farPedalX.toFixed(2)}, ${farPedalY.toFixed(2)})`
      );

      const nearAnkleX = nearPedalX - 1.5;
      const nearAnkleY = nearPedalY - 3.5;
      const nearKnee = solveTwoBoneIK(
        hipX,
        hipY,
        nearAnkleX,
        nearAnkleY,
        THIGH_LENGTH,
        SHIN_LENGTH,
        -1
      );
      legNearThigh.setAttribute('x1', hipX.toFixed(1));
      legNearThigh.setAttribute('y1', hipY.toFixed(1));
      legNearThigh.setAttribute('x2', nearKnee.jx.toFixed(1));
      legNearThigh.setAttribute('y2', nearKnee.jy.toFixed(1));
      legNearShin.setAttribute('x1', nearKnee.jx.toFixed(1));
      legNearShin.setAttribute('y1', nearKnee.jy.toFixed(1));
      legNearShin.setAttribute('x2', nearAnkleX.toFixed(1));
      legNearShin.setAttribute('y2', nearAnkleY.toFixed(1));
      shoeNear.setAttribute(
        'transform',
        `translate(${nearPedalX.toFixed(2)}, ${(nearPedalY - 2.2).toFixed(2)}) rotate(${(Math.sin(crankAngleRad) * 9).toFixed(1)})`
      );

      const farAnkleX = farPedalX - 1.5;
      const farAnkleY = farPedalY - 3.5;
      const farKnee = solveTwoBoneIK(
        hipX + 2,
        hipY,
        farAnkleX,
        farAnkleY,
        THIGH_LENGTH,
        SHIN_LENGTH,
        -1
      );
      legFarThigh.setAttribute('x1', (hipX + 2).toFixed(1));
      legFarThigh.setAttribute('y1', hipY.toFixed(1));
      legFarThigh.setAttribute('x2', farKnee.jx.toFixed(1));
      legFarThigh.setAttribute('y2', farKnee.jy.toFixed(1));
      legFarShin.setAttribute('x1', farKnee.jx.toFixed(1));
      legFarShin.setAttribute('y1', farKnee.jy.toFixed(1));
      legFarShin.setAttribute('x2', farAnkleX.toFixed(1));
      legFarShin.setAttribute('y2', farAnkleY.toFixed(1));
      shoeFar.setAttribute(
        'transform',
        `translate(${farPedalX.toFixed(2)}, ${(farPedalY - 2.2).toFixed(2)}) rotate(${(-Math.sin(crankAngleRad) * 9).toFixed(1)})`
      );

      const baseNeckDx = -12 - hipX;
      const baseNeckDy = -138 - hipY;
      const neckX = hipX + baseNeckDx * Math.cos(torsoRad) - baseNeckDy * Math.sin(torsoRad);
      const neckY = hipY + baseNeckDx * Math.sin(torsoRad) + baseNeckDy * Math.cos(torsoRad);

      const localWind = reducedMotion ? 0.15 : sampleWindAt(midX, tSec, 1.9);
      const airFlow = clamp(
        Math.max(0, currentVelocity) / 145 + Math.max(0, localWind * 0.24 + 0.16),
        0.12,
        1.35
      );
      const flutterSpeed = 3.8 + airFlow * 7.2;
      const flutterAmp = reducedMotion ? 0 : 2.0 + airFlow * 5.8;

      const w1 = Math.sin(tSec * flutterSpeed) * flutterAmp;
      const w2 = Math.sin(tSec * flutterSpeed - 1.55) * flutterAmp * 1.2;
      const w3 = Math.sin(tSec * flutterSpeed * 1.3 - 2.4) * flutterAmp * 0.85;

      const tailLen = 30 + airFlow * 26;
      const droop = lerp(24, -2, clamp(airFlow, 0, 1));

      const c1x = neckX - tailLen * 0.38;
      const c1y = neckY + droop * 0.45 + w1 * 0.6;
      const c2x = neckX - tailLen * 0.76;
      const c2y = neckY + droop * 0.85 + w2;
      const endX = neckX - tailLen;
      const endY = neckY + droop + w2 * 0.85;

      scarfMain.setAttribute(
        'd',
        `M ${(neckX + 2).toFixed(1)} ${(neckY - 2).toFixed(1)} ` +
          `C ${c1x.toFixed(1)} ${(c1y - 4).toFixed(1)}, ${c2x.toFixed(1)} ${(c2y - 3.2).toFixed(1)}, ${endX.toFixed(1)} ${(endY - 2.2).toFixed(1)} ` +
          `L ${(endX - 2.5).toFixed(1)} ${(endY + 3.6).toFixed(1)} ` +
          `C ${c2x.toFixed(1)} ${(c2y + 4.4).toFixed(1)}, ${c1x.toFixed(1)} ${(c1y + 4.8).toFixed(1)}, ${(neckX - 1).toFixed(1)} ${(neckY + 4.5).toFixed(1)} Z`
      );

      scarfStripe.setAttribute(
        'd',
        `M ${neckX.toFixed(1)} ${(neckY + 1.2).toFixed(1)} C ${c1x.toFixed(1)} ${(c1y + 0.4).toFixed(1)}, ${c2x.toFixed(1)} ${(c2y + 0.6).toFixed(1)}, ${(endX - 1).toFixed(1)} ${(endY + 0.7).toFixed(1)}`
      );

      const bLen = tailLen * 0.72;
      const bEndX = neckX - bLen;
      const bEndY = neckY + droop * 1.18 + 6 + w3;
      scarfBack.setAttribute(
        'd',
        `M ${(neckX + 1).toFixed(1)} ${(neckY + 1).toFixed(1)} ` +
          `C ${(neckX - bLen * 0.4).toFixed(1)} ${(neckY + droop * 0.65 + 4 + w3 * 0.5).toFixed(1)}, ${(neckX - bLen * 0.75).toFixed(1)} ${(bEndY - 2).toFixed(1)}, ${bEndX.toFixed(1)} ${(bEndY - 1.5).toFixed(1)} ` +
          `L ${(bEndX - 1.5).toFixed(1)} ${(bEndY + 3.2).toFixed(1)} ` +
          `C ${(neckX - bLen * 0.65).toFixed(1)} ${(bEndY + 3.5).toFixed(1)}, ${(neckX - bLen * 0.35).toFixed(1)} ${(neckY + droop * 0.75 + 7).toFixed(1)}, ${(neckX - 1).toFixed(1)} ${(neckY + 5).toFixed(1)} Z`
      );

      const viewAspect = window.innerWidth / Math.max(1, window.innerHeight);
      const svgAspect = 1920 / 1080;
      let targetCamX = 0;
      if (viewAspect < svgAspect) {
        const visibleWidth = 1080 * viewAspect;
        const maxPan = Math.max(0, (1920 - visibleWidth) * 0.5);
        targetCamX = clamp((960 - midX) * 0.68, -maxPan + 24, maxPan - 24);
      }
      camPanX += (targetCamX - camPanX) * (1 - Math.exp(-6 * dt));
      sceneCamera.setAttribute('transform', `translate(${camPanX.toFixed(2)}, 0)`);

      if (progressFillRef.current) {
        progressFillRef.current.style.width = `${(smoothedProgress * 100).toFixed(1)}%`;
      }
      const instKmh = Math.min(35, speedAbs * 0.08);
      smoothedSpeedKmh += (instKmh - smoothedSpeedKmh) * (1 - Math.exp(-7 * dt));
      if (speedRef.current) {
        speedRef.current.textContent = `${Math.round(smoothedSpeedKmh)} km/h`;
      }
    };

    const updateAtmosphere = (now: number, tSec: number, dt: number) => {
      if (!reducedMotion) {
        if (currentNightFactor > 0.15) {
          for (let i = 0; i < starNodes.length; i++) {
            const st = starNodes[i];
            const tw = st.baseOpacity * (0.68 + 0.32 * Math.sin(tSec * st.speed + st.phase));
            st.el.setAttribute('opacity', tw.toFixed(2));
          }
        }

        if (!gustActive && now >= nextGustTime) {
          gustActive = true;
          gustFrontX = -900;
          gustStrength = randRange(1.25, 2.05);
        }
        if (gustActive) {
          gustFrontX += 310 * dt;
          if (gustFrontX > 2900) {
            gustActive = false;
            nextGustTime = now + randRange(8000, 15000);
          }
        }

        for (let i = 0; i < clouds.length; i++) {
          const c = clouds[i];
          c.x += c.speed * dt;
          if (c.x > 2120) c.x = -190;
          const gentleLift = Math.sin(tSec * 0.25 + i * 1.7) * 2.2;
          c.el.setAttribute(
            'transform',
            `translate(${c.x.toFixed(1)}, ${(c.y + gentleLift).toFixed(1)})`
          );
        }

        for (let i = 0; i < treeStates.length; i++) {
          const tree = treeStates[i];
          const wind = sampleWindAt(tree.x, tSec, tree.index * 1.15);
          let swayDeg = wind * 1.75 * tree.flipX;

          if (tree.rustleTimer > 0) {
            tree.rustleTimer = Math.max(0, tree.rustleTimer - dt);
            const elapsed = tree.rustleDuration - tree.rustleTimer;
            const decay = Math.exp(-elapsed * 5.2);
            swayDeg += Math.sin(elapsed * 38) * 2.6 * tree.rustleAmp * decay;
          }

          tree.currentSwayDeg = swayDeg;
          tree.canopyEl.setAttribute(
            'transform',
            `rotate(${swayDeg.toFixed(2)}, ${tree.pivotX}, ${tree.pivotY})`
          );
        }

        for (let i = 0; i < swayingTufts.length; i++) {
          const tuft = swayingTufts[i];
          const wind = sampleWindAt(tuft.x, tSec, tuft.phase);
          const angle = wind * tuft.amp;
          tuft.el.setAttribute(
            'transform',
            `translate(${tuft.x.toFixed(1)}, ${tuft.y.toFixed(1)}) skewX(${angle.toFixed(2)})`
          );
        }
      } else {
        for (let i = 0; i < clouds.length; i++) {
          const c = clouds[i];
          c.el.setAttribute('transform', `translate(${c.x.toFixed(1)}, ${c.y.toFixed(1)})`);
        }
      }

      const pRate = 1 - Math.exp(-5.5 * dt);
      pointerX += ((reducedMotion ? 0 : targetPointerX) - pointerX) * pRate;
      pointerY += ((reducedMotion ? 0 : targetPointerY) - pointerY) * pRate;

      const px = -pointerX * PARALLAX_STRENGTH.x;
      const py = -pointerY * PARALLAX_STRENGTH.y;

      layerSky.setAttribute('transform', `translate(${(px * 0.06).toFixed(2)}, ${(py * 0.06).toFixed(2)})`);
      layerClouds.setAttribute('transform', `translate(${(px * 0.22).toFixed(2)}, ${(py * 0.18).toFixed(2)})`);
      layerHillsFar.setAttribute('transform', `translate(${(px * 0.38).toFixed(2)}, ${(py * 0.28).toFixed(2)})`);
      layerHillsMid.setAttribute('transform', `translate(${(px * 0.65).toFixed(2)}, ${(py * 0.5).toFixed(2)})`);
      layerTrackPlane.setAttribute('transform', `translate(${(px * 1.0).toFixed(2)}, ${(py * 0.8).toFixed(2)})`);
      layerFgGrass.setAttribute('transform', `translate(${(px * 1.65).toFixed(2)}, ${(py * 1.25).toFixed(2)})`);
    };

    // Initial paint
    const initialNow = performance.now();
    updateAtmosphere(initialNow, initialNow * 0.001, 0.016);
    updateCyclist(initialNow * 0.001, 0.016);

    let rafId = 0;
    let lastTime = initialNow;

    const tick = (now: number) => {
      if (!isActiveRef.current) {
        rafId = 0;
        return;
      }
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const tSec = now * 0.001;

      updateAtmosphere(now, tSec, dt);
      updateCyclist(tSec, dt);
      updateAppleSystem(now, dt);

      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId !== 0) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onReducedMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      if (reducedMotion) {
        targetPointerX = 0;
        targetPointerY = 0;
        updateCyclist(performance.now() * 0.001, 0.016);
      }
    };
    reducedMotionQuery.addEventListener('change', onReducedMotionChange);

    // GSAP ScrollTrigger Pin + Scrub
    const gsapCtx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: rootEl,
        start: 'top top',
        end: '+=280%',
        pin: true,
        scrub: 1.1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          rawScrollProgressRef.current = self.progress;
          if (reducedMotion) {
            updateCyclist(performance.now() * 0.001, 0.016);
          }
        },
        onToggle: ({ isActive }) => {
          isActiveRef.current = isActive;
          setCyclingActive(isActive);
          if (isActive) {
            startLoop();
          } else {
            stopLoop();
          }
        },
      });
    }, rootRef);

    return () => {
      stopLoop();
      isActiveRef.current = false;
      setCyclingActive(false);
      gsapCtx.revert();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      reducedMotionQuery.removeEventListener('change', onReducedMotionChange);
      treeCleanupFns.forEach((fn) => fn());
    };
  }, [setCyclingActive]);

  return (
    <section
      ref={rootRef}
      id="cycling-stage"
      className="cycling-section-root"
      aria-label="Interactive countryside cycling interlude"
    >
      <div className="cycling-viewport">
        <svg
          ref={svgRef}
          id="cyc-scene"
          className="cycling-svg"
          viewBox="0 0 1920 1080"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label="Interactive animated countryside cycling scene with dynamic time of day, rolling hills, apple trees, park benches, and a cyclist riding along a paved track"
        >
          <defs>
            <linearGradient id="cyc-grad-sky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--sky-zenith)" />
              <stop offset="54%" stopColor="var(--sky-mid)" />
              <stop offset="100%" stopColor="var(--sky-horizon)" />
            </linearGradient>

            <radialGradient id="cyc-grad-sun-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--sun-core)" stopOpacity="0.92" />
              <stop offset="18%" stopColor="var(--sun-halo)" stopOpacity="0.52" />
              <stop offset="58%" stopColor="var(--sun-halo)" stopOpacity="0.12" />
              <stop offset="100%" stopColor="var(--sun-halo)" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="cyc-grad-moon-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#EEF5FF" stopOpacity="0.45" />
              <stop offset="45%" stopColor="#A8C4E8" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#A8C4E8" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="cyc-grad-headlight" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#FFF5CC" stopOpacity="0.62" />
              <stop offset="42%" stopColor="#FFE499" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#FFE499" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="cyc-grad-hill-far" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--hill-far-top)" />
              <stop offset="100%" stopColor="var(--hill-far-bottom)" />
            </linearGradient>

            <linearGradient id="cyc-grad-hill-mid" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--hill-mid-top)" />
              <stop offset="65%" stopColor="var(--hill-mid-bottom)" />
              <stop offset="100%" stopColor="var(--hill-mid-shadow)" />
            </linearGradient>

            <linearGradient id="cyc-grad-turf-track" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--turf-track-top)" />
              <stop offset="48%" stopColor="var(--turf-track-mid)" />
              <stop offset="100%" stopColor="var(--turf-track-deep)" />
            </linearGradient>

            <linearGradient id="cyc-grad-turf-lower" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--turf-track-mid)" />
              <stop offset="55%" stopColor="var(--turf-track-deep)" />
              <stop offset="100%" stopColor="var(--turf-foreground-mid)" />
            </linearGradient>

            <radialGradient id="cyc-grad-soft-shadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#192815" stopOpacity="0.42" />
              <stop offset="62%" stopColor="#192815" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#192815" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="cyc-grad-cyclist-shadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#1A2024" stopOpacity="0.48" />
              <stop offset="60%" stopColor="#1A2024" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#1A2024" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="cyc-grad-bark" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--tree-bark-hi)" />
              <stop offset="48%" stopColor="var(--tree-bark-mid)" />
              <stop offset="100%" stopColor="var(--tree-bark-dark)" />
            </linearGradient>

            <g id="cyc-wheel-geometry">
              <circle cx="0" cy="0" r="31.2" fill="none" stroke="var(--bike-tire)" strokeWidth="3.6" />
              <circle cx="0" cy="0" r="28.5" fill="none" stroke="var(--bike-tanwall)" strokeWidth="2.1" />
              <circle cx="0" cy="0" r="26.7" fill="none" stroke="var(--bike-metal)" strokeWidth="1.5" />
              <line x1="0" y1="-26.5" x2="0" y2="-21.5" stroke="var(--bike-metal-dark)" strokeWidth="1.5" strokeLinecap="round" />
              <g stroke="var(--bike-metal)" strokeWidth="0.9" opacity="0.88">
                <line x1="0" y1="-26.2" x2="0" y2="26.2" />
                <line x1="-26.2" y1="0" x2="26.2" y2="0" />
                <line x1="-13.1" y1="-22.7" x2="13.1" y2="22.7" />
                <line x1="13.1" y1="-22.7" x2="-13.1" y2="22.7" />
                <line x1="-22.7" y1="-13.1" x2="22.7" y2="13.1" />
                <line x1="22.7" y1="-13.1" x2="-22.7" y2="13.1" />
              </g>
              <circle cx="0" cy="0" r="4.6" fill="var(--bike-metal)" stroke="var(--bike-metal-dark)" strokeWidth="1.1" />
              <circle cx="0" cy="0" r="1.9" fill="var(--bike-metal-dark)" />
            </g>

            <g id="cyc-park-bench-asset">
              <ellipse cx="0" cy="3" rx="64" ry="8.5" fill="url(#cyc-grad-soft-shadow)" />
              <path d="M -42 1 L -44 -22 C -45 -32, -48 -46, -50 -52 M 42 1 L 44 -22 C 45 -32, 48 -46, 50 -52" fill="none" stroke="var(--bench-iron)" strokeWidth="3.6" strokeLinecap="round" />
              <path d="M -48 2 L -46 -22 L -51 -22 C -54 -22, -55 -28, -52 -32 C -49 -35, -42 -35, -40 -31" fill="none" stroke="var(--bench-iron)" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M 48 2 L 46 -22 L 51 -22 C 54 -22, 55 -28, 52 -32 C 49 -35, 42 -35, 40 -31" fill="none" stroke="var(--bench-iron)" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M -45 -10 Q 0 -17 45 -10" fill="none" stroke="var(--bench-iron)" strokeWidth="2.2" opacity="0.88" />
              <rect x="-56" y="-51" width="112" height="7" rx="2" fill="var(--bench-wood-light)" />
              <line x1="-54" y1="-49.5" x2="54" y2="-49.5" stroke="#E2B27D" strokeWidth="1" opacity="0.45" />
              <rect x="-56" y="-41.5" width="112" height="7" rx="2" fill="var(--bench-wood-mid)" />
              <line x1="-54" y1="-40" x2="54" y2="-40" stroke="#D59D64" strokeWidth="0.9" opacity="0.4" />
              <rect x="-56" y="-32" width="112" height="6.5" rx="2" fill="var(--bench-wood-dark)" />
              <rect x="-58" y="-22" width="116" height="6.5" rx="2" fill="var(--bench-wood-light)" />
              <rect x="-59" y="-17.5" width="118" height="4.2" rx="1.6" fill="var(--bench-wood-dark)" />
              <g fill="var(--bench-iron-hi)">
                <circle cx="-46" cy="-47.5" r="1.2" />
                <circle cx="46" cy="-47.5" r="1.2" />
                <circle cx="-46" cy="-38" r="1.2" />
                <circle cx="46" cy="-38" r="1.2" />
                <circle cx="-46" cy="-29" r="1.2" />
                <circle cx="46" cy="-29" r="1.2" />
              </g>
              <path d="M -55 3 Q -53 -6 -49 3 M -49 3 Q -46 -8 -43 3 M -42 3 Q -39 -5 -36 3" fill="none" stroke="var(--turf-track-deep)" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M 37 3 Q 40 -5 43 3 M 43 3 Q 46 -8 49 3 M 49 3 Q 53 -6 56 3" fill="none" stroke="var(--turf-track-deep)" strokeWidth="2.2" strokeLinecap="round" />
            </g>

            <g id="cyc-apple-fruit">
              <path d="M 0 -4.8 C -3.8 -5.4, -6.2 -2.2, -5.4 1.6 C -4.6 4.8, -1.8 6.0, 0 5.1 C 1.8 6.0, 4.6 4.8, 5.4 1.6 C 6.2 -2.2, 3.8 -5.4, 0 -4.8 Z" fill="var(--apple-red)" />
              <path d="M 1.2 -4.2 C 4.2 -3.6, 5.6 -0.8, 4.8 2.0 C 4.1 4.4, 1.8 5.2, 0.2 4.7 C 2.2 3.8, 3.3 1.2, 2.8 -1.8 C 2.5 -3.1, 2.0 -3.8, 1.2 -4.2 Z" fill="var(--apple-shade)" opacity="0.55" />
              <ellipse cx="-2.1" cy="-1.6" rx="1.4" ry="2.2" transform="rotate(-22 -2.1 -1.6)" fill="var(--apple-hi)" opacity="0.8" />
              <path d="M 0 -4.6 Q 0.8 -7.4 1.8 -8.2" fill="none" stroke="var(--tree-bark-dark)" strokeWidth="1.2" strokeLinecap="round" />
              <path d="M 0.8 -6.4 Q 4.2 -8.2 5.4 -5.4 Q 2.6 -4.6 0.8 -6.4 Z" fill="var(--foliage-light)" />
            </g>
          </defs>

          <g id="cyc-scene-camera">
            <g id="cyc-layer-sky">
              <rect x="-180" y="-120" width="2280" height="1180" fill="url(#cyc-grad-sky)" />
              <g id="cyc-night-stars" opacity="0" />
              <g id="cyc-celestial-sun" transform="translate(520, 215)">
                <circle cx="0" cy="0" r="460" fill="url(#cyc-grad-sun-glow)" />
                <circle cx="0" cy="0" r="34" fill="var(--sun-core)" opacity="0.78" />
              </g>
              <g id="cyc-celestial-moon" transform="translate(1420, 175)" opacity="0">
                <circle cx="0" cy="0" r="145" fill="url(#cyc-grad-moon-glow)" />
                <path d="M 6 -28 A 28 28 0 1 0 26 16 A 22 22 0 1 1 6 -28 Z" fill="#F2F7FF" />
              </g>
            </g>

            <g id="cyc-layer-clouds-small">
              <g className="sky-cloud" data-speed="3.8">
                <path d="M -56 8 L 58 8 C 63 8, 66 4, 62 0 C 58 -4, 49 -4, 44 -2 C 39 -12, 25 -17, 12 -13 C 4 -21, -13 -22, -23 -13 C -32 -15, -43 -10, -45 -2 C -54 -2, -62 3, -56 8 Z" fill="var(--cloud-body)" />
                <path d="M -42 -1 C -38 -9, -28 -12, -21 -10 C -11 -19, 3 -18, 11 -11 C 23 -14, 35 -10, 40 -2 C 31 -5, 19 -5, 10 -3 C -2 -8, -16 -8, -26 -3 C -33 -4, -39 -3, -42 -1 Z" fill="var(--cloud-highlight)" opacity="0.88" />
                <path d="M -54 8 L 56 8 C 46 5, 22 4, -2 5 C -24 6, -42 5, -54 8 Z" fill="var(--cloud-underside)" opacity="0.62" />
              </g>
              <g className="sky-cloud" data-speed="2.8">
                <path d="M -42 6 L 46 6 C 50 6, 51 2, 47 0 C 42 -3, 35 -2, 31 -1 C 27 -9, 14 -13, 4 -9 C -4 -15, -18 -14, -24 -6 C -33 -6, -47 -1, -42 6 Z" fill="var(--cloud-body)" opacity="0.92" />
                <path d="M -23 -5 C -16 -12, -4 -12, 3 -7 C 13 -11, 24 -8, 28 -1 C 18 -4, 7 -3, -1 -2 C -9 -6, -18 -6, -23 -5 Z" fill="var(--cloud-highlight)" opacity="0.86" />
                <path d="M -40 6 L 45 6 C 32 3.5, 12 3.5, -10 4 C -25 4.2, -35 4.5, -40 6 Z" fill="var(--cloud-underside)" opacity="0.56" />
              </g>
              <g className="sky-cloud" data-speed="4.5">
                <path d="M -64 9 L 68 9 C 74 9, 75 4, 70 1 C 64 -3, 55 -3, 48 -1 C 43 -13, 27 -18, 14 -13 C 6 -23, -12 -24, -23 -15 C -33 -17, -46 -11, -50 -2 C -60 -2, -70 4, -64 9 Z" fill="var(--cloud-body)" />
                <path d="M -47 -2 C -42 -10, -31 -14, -22 -12 C -11 -21, 5 -20, 13 -11 C 26 -15, 39 -11, 44 -1 C 33 -5, 20 -5, 10 -3 C -2 -9, -17 -9, -28 -4 C -36 -5, -43 -4, -47 -2 Z" fill="var(--cloud-highlight)" opacity="0.9" />
                <path d="M -61 9 L 66 9 C 49 6, 20 5.5, -8 6 C -32 6.5, -49 6.5, -61 9 Z" fill="var(--cloud-underside)" opacity="0.6" />
              </g>
              <g className="sky-cloud" data-speed="2.4">
                <path d="M -36 5 L 40 5 C 44 5, 45 1.5, 41 -0.5 C 36 -3, 29 -2, 25 -1 C 20 -9, 9 -12, -1 -8 C -9 -13, -21 -11, -26 -4 C -33 -4, -41 1, -36 5 Z" fill="var(--cloud-body)" opacity="0.86" />
                <path d="M -24 -3 C -18 -9, -8 -10, -1 -6 C 8 -10, 18 -7, 22 -1 C 12 -3, 2 -3, -6 -2 C -13 -5, -20 -5, -24 -3 Z" fill="var(--cloud-highlight)" opacity="0.82" />
                <path d="M -35 5 L 39 5 C 25 3, 5 3, -15 3.5 C -26 3.8, -32 4, -35 5 Z" fill="var(--cloud-underside)" opacity="0.52" />
              </g>
              <g className="sky-cloud" data-speed="3.4">
                <path d="M -50 7 L 54 7 C 59 7, 60 3, 55 0 C 49 -3, 41 -2, 36 -1 C 31 -11, 18 -15, 7 -11 C -2 -19, -17 -18, -25 -10 C -34 -11, -44 -6, -46 0 C -53 0, -56 5, -50 7 Z" fill="var(--cloud-body)" opacity="0.94" />
                <path d="M -42 -1 C -37 -7, -29 -9, -23 -8 C -15 -16, -2 -16, 6 -9 C 17 -13, 28 -9, 32 -1 C 22 -4, 10 -4, 2 -2 C -8 -7, -20 -7, -29 -3 C -35 -4, -40 -3, -42 -1 Z" fill="var(--cloud-highlight)" opacity="0.88" />
                <path d="M -48 7 L 52 7 C 37 4.5, 14 4.2, -10 4.8 C -29 5.2, -41 5.5, -48 7 Z" fill="var(--cloud-underside)" opacity="0.56" />
              </g>
            </g>

            <g id="cyc-landscape-stage" transform="translate(960, 1080) scale(0.68) translate(-960, -1080)">
              <g id="cyc-layer-hills-far">
                <path id="cyc-far-hill-1" d="" fill="var(--hill-far-top)" opacity="0.52" />
                <g id="cyc-far-hill-trees" fill="var(--hill-far-trees)" opacity="0.52" />
                <path id="cyc-far-hill-2" d="" fill="url(#cyc-grad-hill-far)" />
              </g>

              <g id="cyc-layer-hills-mid">
                <path id="cyc-mid-hill-main" d="" fill="url(#cyc-grad-hill-mid)" />
                <path id="cyc-mid-hill-sheen" d="" fill="var(--turf-track-top)" opacity="0.24" />
                <g id="cyc-mid-hill-props" />
              </g>

              <g id="cyc-layer-track-plane">
                <path id="cyc-track-hill-back" d="" fill="url(#cyc-grad-turf-track)" />
                <path id="cyc-track-hill-back-sheen" d="" fill="var(--foliage-sun)" opacity="0.2" />

                <g id="cyc-benches-group" />

                <g id="cyc-trees-trackside">
                  <g id="cyc-trees-container" />
                  <g id="cyc-fallen-apples-layer" />
                </g>

                <path id="cyc-track-hill-front" d="" fill="url(#cyc-grad-turf-lower)" />

                <g id="cyc-track-surface">
                  <path id="cyc-track-shadow-stroke" fill="none" stroke="var(--track-shadow)" strokeWidth="58" strokeLinecap="round" transform="translate(0, 10)" />
                  <path id="cyc-track-curb-bottom" fill="none" stroke="var(--track-curb-dark)" strokeWidth="54" strokeLinecap="round" transform="translate(0, 4)" />
                  <path id="cyc-track-curb-top" fill="none" stroke="var(--track-curb-light)" strokeWidth="52" strokeLinecap="round" transform="translate(0, 1)" />
                  <path id="cyc-track-asphalt-main" fill="none" stroke="var(--track-asphalt)" strokeWidth="43" strokeLinecap="round" transform="translate(0, 2)" />
                  <path id="cyc-track-asphalt-sheen" fill="none" stroke="var(--track-asphalt-sheen)" strokeWidth="18" strokeLinecap="round" opacity="0.45" transform="translate(0, -6)" />
                  <path id="cyc-track-dashes" fill="none" stroke="var(--track-dash)" strokeWidth="3.2" strokeDasharray="22 24" strokeLinecap="round" opacity="0.78" transform="translate(0, 3)" />
                  <g id="cyc-track-shoulder-grass" />
                </g>

                <path id="cyc-cycling-track-spline" d="" fill="none" stroke="none" />

                <g id="cyc-cyclist-ground-shadow">
                  <ellipse cx="0" cy="4" rx="74" ry="10.5" fill="url(#cyc-grad-cyclist-shadow)" />
                  <ellipse cx="-55" cy="2" rx="18" ry="4.2" fill="#1D2226" opacity="0.34" />
                  <ellipse cx="55" cy="2" rx="18" ry="4.2" fill="#1D2226" opacity="0.34" />
                </g>

                <g id="cyc-cyclist-rig">
                  <g id="cyc-wheel-rear" transform="translate(-57, -33)">
                    <use href="#cyc-wheel-geometry" />
                  </g>
                  <g id="cyc-wheel-front" transform="translate(57, -33)">
                    <use href="#cyc-wheel-geometry" />
                  </g>

                  <g id="cyc-bike-sprung-mass">
                    <path id="cyc-bike-headlight-beam" d="M 49 -75 L 285 -108 L 278 -4 L 49 -72 Z" fill="url(#cyc-grad-headlight)" opacity="0" />

                    <g id="cyc-rider-far-side">
                      <line id="cyc-crank-far" x1="-8" y1="-31" x2="-8" y2="-31" stroke="var(--bike-metal-dark)" strokeWidth="3.6" strokeLinecap="round" />
                      <g id="cyc-pedal-far">
                        <rect x="-6.5" y="-2" width="13" height="4" rx="1.6" fill="#2A2F33" />
                      </g>
                      <line id="cyc-leg-far-thigh" x1="-29" y1="-95" x2="0" y2="-65" stroke="var(--rider-pants-far)" strokeWidth="13" strokeLinecap="round" />
                      <line id="cyc-leg-far-shin" x1="0" y1="-65" x2="-8" y2="-31" stroke="var(--rider-pants-far)" strokeWidth="10" strokeLinecap="round" />
                      <g id="cyc-shoe-far">
                        <path d="M -6 -2 L 10 -2 C 13 -2, 15 0.5, 14 3.2 L -6.5 3.2 C -8 3.2, -8 -2, -6 -2 Z" fill="#5D361E" />
                        <path d="M -6.5 2.4 L 14 2.4" stroke="#E4DAC7" strokeWidth="1.4" strokeLinecap="round" />
                      </g>
                      <line id="cyc-arm-far-upper" x1="-10" y1="-130" x2="6" y2="-112" stroke="var(--rider-top-shade)" strokeWidth="9.5" strokeLinecap="round" />
                      <line id="cyc-arm-far-fore" x1="6" y1="-112" x2="21" y2="-98" stroke="var(--rider-top-shade)" strokeWidth="7.8" strokeLinecap="round" />
                    </g>

                    <g id="cyc-bicycle-frame">
                      <path d="M -91 -31 A 35.5 35.5 0 0 1 -26 -50" fill="none" stroke="var(--bike-metal)" strokeWidth="3.2" strokeLinecap="round" />
                      <path d="M 33 -58 A 35.5 35.5 0 0 1 88 -48" fill="none" stroke="var(--bike-metal)" strokeWidth="3.2" strokeLinecap="round" />
                      <path d="M -84 -68 L -42 -68 M -79 -68 L -57 -33 M -49 -68 L -34 -74" fill="none" stroke="var(--bike-metal-dark)" strokeWidth="2" strokeLinecap="round" />
                      <path d="M -57 -38 L -8 -41 M -57 -28 L -8 -21" fill="none" stroke="#3D4347" strokeWidth="1.7" />
                      <circle cx="-57" cy="-33" r="5.5" fill="var(--bike-metal-dark)" />
                      <g fill="none" stroke="var(--bike-frame)" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="-57" y1="-33" x2="-8" y2="-31" strokeWidth="3.4" />
                        <line x1="-57" y1="-33" x2="-24" y2="-80" strokeWidth="3.0" />
                        <line x1="-8" y1="-31" x2="-26" y2="-86" strokeWidth="4.4" />
                        <line x1="-8" y1="-31" x2="40" y2="-68" strokeWidth="4.6" />
                        <line x1="-24" y1="-80" x2="34" y2="-83" strokeWidth="4.2" />
                        <line x1="33" y1="-85" x2="40" y2="-68" strokeWidth="4.8" />
                        <path d="M 40 -68 Q 48 -52 57 -33" strokeWidth="3.8" />
                      </g>
                      <line x1="-22" y1="-81.5" x2="32" y2="-84.5" stroke="var(--bike-frame-hi)" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
                      <line x1="-5" y1="-33.5" x2="38" y2="-67" stroke="var(--bike-frame-hi)" strokeWidth="1.1" strokeLinecap="round" opacity="0.6" />
                      <line x1="-26" y1="-85" x2="-29" y2="-95" stroke="var(--bike-metal)" strokeWidth="3.2" strokeLinecap="round" />
                      <path d="M -41 -96 C -37 -99, -22 -98, -14 -94 C -19 -91, -36 -91, -41 -96 Z" fill="var(--bike-leather)" />
                      <path d="M -39 -94 C -33 -92, -23 -92, -17 -94" fill="none" stroke="var(--bike-leather-dark)" strokeWidth="1.8" strokeLinecap="round" />
                      <path d="M 33 -85 L 30 -98 C 29 -101, 24 -101, 18 -98" fill="none" stroke="var(--bike-metal)" strokeWidth="3.2" strokeLinecap="round" />
                      <line x1="23" y1="-100" x2="15" y2="-97" stroke="var(--bike-leather)" strokeWidth="4.4" strokeLinecap="round" />
                      <ellipse cx="45" cy="-74" rx="4.5" ry="3.4" fill="#D4AE5E" stroke="#8C6D2E" strokeWidth="0.9" />
                      <line x1="48.5" y1="-76.5" x2="48.5" y2="-71.5" stroke="#FFF8DC" strokeWidth="1.8" strokeLinecap="round" />
                      <circle id="cyc-bike-taillight-glow" cx="-85" cy="-68" r="5" fill="#FF4D3A" opacity="0" />
                      <circle cx="-85" cy="-68" r="2" fill="#D43A2A" />
                    </g>

                    <g id="cyc-crankset" transform="translate(-8, -31)">
                      <circle cx="0" cy="0" r="11.2" fill="none" stroke="var(--bike-metal-dark)" strokeWidth="2.6" />
                      <circle cx="0" cy="0" r="8.6" fill="none" stroke="var(--bike-metal)" strokeWidth="1.2" />
                      <g stroke="var(--bike-metal)" strokeWidth="2" strokeLinecap="round">
                        <line x1="0" y1="-9.5" x2="0" y2="9.5" />
                        <line x1="-8.2" y1="-4.8" x2="8.2" y2="4.8" />
                        <line x1="-8.2" y1="4.8" x2="8.2" y2="-4.8" />
                      </g>
                      <circle cx="0" cy="0" r="3.4" fill="var(--bike-metal-dark)" />
                    </g>

                    <g id="cyc-rider-scarf">
                      <path id="cyc-scarf-tail-back" d="" fill="var(--rider-scarf-shade)" />
                      <path id="cyc-scarf-tail-main" d="" fill="var(--rider-scarf)" />
                      <path id="cyc-scarf-tail-stripe" d="" fill="none" stroke="var(--rider-scarf-stripe)" strokeWidth="2.2" strokeLinecap="round" opacity="0.88" />
                    </g>

                    <g id="cyc-rider-upper-body">
                      <path d="M -38 -96 C -39 -114, -28 -134, -13 -143 C -4 -146, 5 -138, 3 -127 C -1 -112, -10 -100, -21 -93 C -28 -90, -37 -91, -38 -96 Z" fill="var(--rider-top)" />
                      <path d="M -21 -93 C -10 -100, -1 -112, 3 -127 C -3 -114, -14 -103, -31 -94 C -28 -91, -24 -91, -21 -93 Z" fill="var(--rider-top-shade)" opacity="0.72" />
                      <path d="M -14 -140 C -8 -144, 0 -142, 4 -136 C 1 -131, -9 -131, -15 -135 Z" fill="var(--rider-scarf)" />
                      <g id="cyc-rider-head">
                        <path d="M -8 -141 L -2 -150 L 5 -146 L -1 -137 Z" fill="var(--rider-skin-shade)" />
                        <path d="M -12 -154 C -17 -151, -19 -144, -14 -141 C -9 -142, -7 -146, -6 -150 Z" fill="var(--rider-hair)" />
                        <path d="M -6 -156 C -4 -164, 7 -166, 12 -158 C 14 -155, 16 -152, 14 -150 C 13 -149, 13 -146, 10 -144 C 7 -142, 2 -143, -3 -146 C -7 -149, -7 -153, -6 -156 Z" fill="var(--rider-skin)" />
                        <circle cx="8.2" cy="-151" r="2.2" fill="#E39280" opacity="0.55" />
                        <circle cx="9.6" cy="-155" r="1.25" fill="#2E2622" />
                        <path d="M 9.5 -147.8 Q 11.4 -147.4 12.2 -148.6" fill="none" stroke="#8C5943" strokeWidth="1.1" strokeLinecap="round" />
                        <path d="M -11 -154 C -12 -167, 2 -174, 15 -166 C 18 -164, 20 -161, 18 -159 C 11 -160, 0 -158, -11 -154 Z" fill="var(--rider-helmet)" />
                        <path d="M -9 -157 C 0 -161, 10 -162, 16 -160" fill="none" stroke="var(--rider-helmet-band)" strokeWidth="2.4" strokeLinecap="round" />
                        <path d="M 1 -157 L 4 -144" fill="none" stroke="#5D5A52" strokeWidth="1.1" strokeLinecap="round" opacity="0.7" />
                      </g>
                    </g>

                    <g id="cyc-rider-near-side">
                      <line id="cyc-leg-near-thigh" x1="-29" y1="-95" x2="0" y2="-65" stroke="var(--rider-pants-near)" strokeWidth="13.8" strokeLinecap="round" />
                      <line id="cyc-leg-near-shin" x1="0" y1="-65" x2="-8" y2="-31" stroke="var(--rider-pants-near)" strokeWidth="10.4" strokeLinecap="round" />
                      <line id="cyc-crank-near" x1="-8" y1="-31" x2="-8" y2="-31" stroke="var(--bike-metal)" strokeWidth="4" strokeLinecap="round" />
                      <g id="cyc-pedal-near">
                        <rect x="-6.5" y="-2" width="13" height="4.2" rx="1.6" fill="#2D3236" />
                      </g>
                      <g id="cyc-shoe-near">
                        <path d="M -6.5 -2.2 L 10.5 -2.2 C 14 -2.2, 15.8 0.5, 14.5 3.4 L -7 3.4 C -8.6 3.4, -8.5 -2.2, -6.5 -2.2 Z" fill="var(--rider-shoe)" />
                        <path d="M -7 2.5 L 14.5 2.5" stroke="#EFE6D5" strokeWidth="1.6" strokeLinecap="round" />
                      </g>
                      <line id="cyc-arm-near-upper" x1="-11" y1="-132" x2="4" y2="-113" stroke="var(--rider-top)" strokeWidth="10.4" strokeLinecap="round" />
                      <line id="cyc-arm-near-fore" x1="4" y1="-113" x2="19" y2="-98" stroke="var(--rider-top)" strokeWidth="8.4" strokeLinecap="round" />
                      <circle id="cyc-hand-near" cx="19" cy="-98" r="4.2" fill="var(--rider-skin)" />
                    </g>
                  </g>
                </g>
              </g>

              <g id="cyc-layer-foreground-grass">
                <path d="M -820 1018 C -300 996, 180 1036, 720 1012 C 1220 988, 1680 1038, 2180 1006 C 2420 992, 2600 1004, 2740 996 L 2740 1240 L -820 1240 Z" fill="var(--turf-foreground-mid)" opacity="0.82" />
                <path d="M -820 1044 C -240 1022, 320 1054, 880 1032 C 1420 1012, 1980 1054, 2740 1024 L 2740 1240 L -820 1240 Z" fill="var(--turf-foreground-dark)" />
                <g id="cyc-foreground-blades" />
              </g>
            </g>
          </g>
        </svg>

        <aside className="cycling-corner-badge interactive-surface" aria-label="Cycling telemetry">
          <div className="cycling-progress-wrap" aria-hidden="true">
            <div ref={progressFillRef} className="cycling-progress-fill" />
          </div>
          <span ref={speedRef} className="cycling-speed">
            0 km/h
          </span>
          {!hintDismissed && (
            <span className="cycling-hint">
              <span className="cycling-hint-text">Click any apple tree</span>
              <button
                type="button"
                className="cycling-hint-dismiss"
                aria-label="Dismiss hint"
                onClick={() => setHintDismissed(true)}
              >
                ×
              </button>
            </span>
          )}
        </aside>
      </div>
    </section>
  );
}
