export type BrandAccent = 'violet' | 'coral' | 'teal' | 'amber';

export type ThemePreference = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

export type IconKey =
  | 'shoppingBag'
  | 'grid'
  | 'creditCard'
  | 'packageCheck'
  | 'boxes'
  | 'rotateCcw'
  | 'layoutDashboard'
  | 'smartphone'
  | 'globe'
  | 'layers'
  | 'shieldCheck'
  | 'zap'
  | 'store'
  | 'building2'
  | 'sparkles'
  | 'trendingUp'
  | 'checkCircle'
  | 'arrowRight'
  | 'barChart3'
  | 'bell'
  | 'scanBarcode'
  | 'palette'
  | 'rocket';

export interface NavItem {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly isExternal?: boolean;
}

export interface FooterColumn {
  readonly heading: string;
  readonly links: readonly NavItem[];
}

export interface BrandConfig {
  readonly name: string;
  readonly shortName: string;
  readonly wordmarkFirst: string;
  readonly wordmarkSecond: string;
  readonly tagline: string;
  readonly email: string;
  readonly githubUrl: string;
  readonly githubHandle: string;
  readonly copyrightHolder: string;
  readonly year: number;
  readonly assets: {
    readonly iconSvg: string;
    readonly iconPng: string;
    readonly fullLogoSvg: string;
  };
}

export interface MetricItem {
  readonly id: string;
  readonly value: string;
  readonly label: string;
  readonly accent: BrandAccent;
}

export interface PlatformModuleItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly highlights: readonly string[];
  readonly icon: IconKey;
  readonly accent: BrandAccent;
}

export interface StepItem {
  readonly id: string;
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly icon: IconKey;
  readonly accent: BrandAccent;
}

export interface ShowcaseTab {
  readonly id: 'storefront' | 'admin' | 'mobile';
  readonly label: string;
  readonly badge: string;
  readonly title: string;
  readonly description: string;
  readonly icon: IconKey;
  readonly accent: BrandAccent;
  readonly bullets: readonly string[];
  readonly preview: {
    readonly headerLabel: string;
    readonly statusLabel: string;
    readonly metrics: readonly {
      readonly label: string;
      readonly value: string;
      readonly trend: string;
    }[];
    readonly rows: readonly {
      readonly id: string;
      readonly title: string;
      readonly subtitle: string;
      readonly meta: string;
      readonly accent: BrandAccent;
    }[];
  };
}

export interface AudienceItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly icon: IconKey;
  readonly accent: BrandAccent;
}

export interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export interface GalleryItem {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly imageUrl: string;
  readonly alt: string;
  readonly accent: BrandAccent;
}

export interface ContactFormState {
  name: string;
  email: string;
  businessType: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormState, string>>;
