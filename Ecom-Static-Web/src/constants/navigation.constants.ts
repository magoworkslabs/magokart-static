import type { FooterColumn, NavItem } from '../types/site.types';
import { BRAND_CONFIG } from './brand.constants';

export const HEADER_NAV_ITEMS: readonly NavItem[] = [
  { id: 'modules', label: 'Platform', href: '#modules' },
  { id: 'showcase', label: 'Preview', href: '#showcase' },
  { id: 'process', label: 'How It Works', href: '#process' },
  { id: 'clients', label: 'For Teams', href: '#clients' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
] as const;

export const HEADER_CTA = {
  label: 'Book a Demo',
  href: '#contact',
} as const;

export const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    heading: 'Platform',
    links: [
      { id: 'f-storefront', label: 'Web Storefront', href: '#showcase' },
      { id: 'f-catalog', label: 'Product Catalogues', href: '#modules' },
      { id: 'f-orders', label: 'Order Management', href: '#modules' },
      { id: 'f-mobile', label: 'Merchant Mobile App', href: '#showcase' },
    ],
  },
  {
    heading: 'Solutions',
    links: [
      { id: 'f-retailers', label: 'Retailers', href: '#clients' },
      { id: 'f-wholesalers', label: 'Wholesalers', href: '#clients' },
      { id: 'f-brands', label: 'D2C Brands', href: '#clients' },
      { id: 'f-online', label: 'Online Businesses', href: '#clients' },
    ],
  },
  {
    heading: 'Connect',
    links: [
      {
        id: 'f-email',
        label: BRAND_CONFIG.email,
        href: `mailto:${BRAND_CONFIG.email}`,
      },
      {
        id: 'f-github',
        label: `GitHub (${BRAND_CONFIG.githubHandle})`,
        href: BRAND_CONFIG.githubUrl,
        isExternal: true,
      },
      { id: 'f-contact', label: 'Request a Demo', href: '#contact' },
    ],
  },
] as const;
