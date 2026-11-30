import { ABOUT_DATA, OWNER } from './portfolio';

export type ProfileTraitIcon = 'footprints' | 'book' | 'tv' | 'cpu' | 'gauge';

export interface ProfileTraitItem {
  label: string;
  icon: ProfileTraitIcon;
}

export interface ProfileCardConfig {
  name: string;
  title: string;
  handle: string;
  status: string;
  avatarUrl: string;
  contactText: string;
  backBadge: string;
  backHeadline: string;
  backBio: string;
  traits: ProfileTraitItem[];
  footerOrigin: string;
  footerStudio: string;
}

const TRAIT_ICONS: ProfileTraitIcon[] = ['footprints', 'book', 'tv', 'cpu', 'gauge'];

export const PROFILE_CARD_DATA: ProfileCardConfig = {
  name: OWNER.name,
  title: OWNER.title,
  handle: OWNER.handle,
  status: 'Available · Pune',
  avatarUrl: '/media/ayush-profile.jpg',
  contactText: "Let's Talk",
  backBadge: '// BEYOND_TERMINAL',
  backHeadline: 'Who I Am Beyond the Terminal',
  backBio: ABOUT_DATA.bioParagraphs[0],
  traits: ABOUT_DATA.beyondTerminal.map((label, idx) => ({
    label,
    icon: TRAIT_ICONS[idx % TRAIT_ICONS.length],
  })),
  footerOrigin: OWNER.origin,
  footerStudio: OWNER.studio,
};
