import type { BrandConfig } from '../types/site.types';

export const BRAND_CONFIG: BrandConfig = {
  name: 'MagoKart',
  shortName: 'MagoKart',
  wordmarkFirst: 'mago',
  wordmarkSecond: 'kart',
  tagline: 'Unified E-Commerce & Order Management Platform by Mago Works.',
  email: 'magoworks.labs@gmail.com',
  githubUrl: 'https://github.com/magoworkslabs',
  githubHandle: '@magoworkslabs',
  copyrightHolder: 'Mago Works',
  year: new Date().getFullYear(),
  assets: {
    iconSvg: '/assets/logo-icon.svg',
    iconPng: '/assets/logo-icon.png',
    fullLogoSvg: '/assets/logo-full.svg',
  },
} as const;
