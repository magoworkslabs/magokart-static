import type { BrandAccent, ThemePreference } from '../types/site.types';

export const THEME_STORAGE_KEY = 'mw_theme_preference';

export const THEME_CYCLE_ORDER: readonly ThemePreference[] = [
  'light',
  'system',
  'dark',
] as const;

export const THEME_LABELS: Readonly<Record<ThemePreference, string>> = {
  light: 'Light mode',
  dark: 'Dark mode',
  system: 'System theme',
} as const;

export const THEME_COLORS = {
  violetStart: '#6366F1',
  violetMid: '#9333EA',
  violetEnd: '#C026D3',
  coralStart: '#FF8A3D',
  coralMid: '#FF5A36',
  coralEnd: '#E11D48',
  tealStart: '#2DD4BF',
  tealMid: '#00B894',
  tealEnd: '#0F766E',
  amberStart: '#FACC15',
  amberMid: '#F59E0B',
  amberEnd: '#EA580C',
  bgBase: '#FFFFFF',
  bgSubtle: '#F8FAFC',
  inkPrimary: '#0F172A',
  inkSecondary: '#475569',
} as const;

export const ACCENT_CLASS_MAP: Readonly<Record<BrandAccent, string>> = {
  violet: 'accent-violet',
  coral: 'accent-coral',
  teal: 'accent-teal',
  amber: 'accent-amber',
} as const;

export const SCROLL_CONFIG = {
  navbarThresholdPx: 20,
  revealThreshold: 0.14,
  revealRootMargin: '0px 0px -40px 0px',
  sectionIds: [
    'top',
    'modules',
    'showcase',
    'process',
    'clients',
    'faq',
    'contact',
  ] as readonly string[],
} as const;
