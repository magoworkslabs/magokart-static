import type {
  AudienceItem,
  FaqItem,
  GalleryItem,
  MetricItem,
  PlatformModuleItem,
  ShowcaseTab,
  StepItem,
} from '../types/site.types';

export const HERO_CONTENT = {
  badge: 'Unified Commerce Suite · Web + Admin + Mobile',
  headlineLead: 'Sell, fulfill, and scale from',
  headlineHighlight: 'one connected platform.',
  description:
    'Built by Mago Works for retailers, wholesalers, brands, and growing online businesses. Launch a fast white-label storefront, manage orders and inventory in real time, and handle fulfillment on mobile—all powered by one backend.',
  primaryCta: { label: 'Launch Your Store', href: '#contact' },
  secondaryCta: { label: 'Explore Modules', href: '#modules' },
  trustNotes: [
    'White-label ready for any brand',
    'Unified REST API & cloud PostgreSQL',
    'India & Global payment adapters',
  ] as readonly string[],
  previewCard: {
    header: 'Live Operations Overview',
    status: 'All systems synced',
    stats: [
      { label: "Today's Revenue", value: '$14,820', change: '+18.4%', accent: 'teal' as const },
      { label: 'Active Orders', value: '128', change: '24 to ship', accent: 'coral' as const },
      { label: 'Inventory Health', value: '98.2%', change: '4 low SKU', accent: 'violet' as const },
    ],
    orders: [
      { id: 'ORD-4821', customer: 'Apex Apparel Co.', status: 'Packed', amount: '$640.00', accent: 'teal' as const },
      { id: 'ORD-4820', customer: 'Maya Lin', status: 'Paid', amount: '$129.50', accent: 'violet' as const },
      { id: 'ORD-4819', customer: 'Kora Home', status: 'Shipped', amount: '$312.00', accent: 'amber' as const },
    ],
  },
} as const;

export const CAPABILITY_MARQUEE: readonly string[] = [
  'Online Shopping',
  'Product Catalogues',
  'Cart & Checkout',
  'Order Management',
  'Inventory Control',
  'Returns & Refunds',
  'Admin Dashboard',
  'Merchant Mobile App',
  'Razorpay & Stripe Ready',
  'White-Label Branding',
  'B2C & B2B Ready',
  'Cloud PostgreSQL',
] as const;

export const GALLERY_SECTION = {
  eyebrow: 'Commerce In Action',
  title: 'Built for real-world retail, warehouse & fulfillment operations',
  subtitle:
    'From digital checkout to barcode-scanned warehouse shelving and mobile dispatch—every touchpoint works in sync.',
} as const;

export const GALLERY_ITEMS: readonly GalleryItem[] = [
  {
    id: 'gal-checkout',
    title: 'Frictionless Digital Checkout',
    category: 'Payments & Storefront',
    imageUrl:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80',
    alt: 'Modern retail checkout and contactless digital payment terminal',
    accent: 'violet',
  },
  {
    id: 'gal-warehouse',
    title: 'Smart Fulfillment Warehouses',
    category: 'Order Management',
    imageUrl:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80',
    alt: 'Organized modern e-commerce warehouse facility with stocked aisles',
    accent: 'coral',
  },
  {
    id: 'gal-inventory',
    title: 'Real-Time Inventory Control',
    category: 'Stock & Warehousing',
    imageUrl:
      'https://images.unsplash.com/photo-1565891741441-64926e441838?auto=format&fit=crop&w=900&q=80',
    alt: 'Structured inventory racking and parcel boxes ready for dispatch',
    accent: 'teal',
  },
  {
    id: 'gal-mobile',
    title: 'Mobile-First Operations',
    category: 'Merchant & Customer Apps',
    imageUrl:
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=80',
    alt: 'Smartphone running a sleek modern e-commerce mobile application',
    accent: 'amber',
  },
] as const;

export const METRICS_CONTENT: readonly MetricItem[] = [
  { id: 'm-1', value: '4 Apps', label: 'Static Site, Storefront, Admin & Mobile', accent: 'violet' },
  { id: 'm-2', value: '1 API', label: 'Single Unified Backend & Database', accent: 'coral' },
  { id: 'm-3', value: 'B2C → B2B', label: 'Retail Ready, Wholesale Schema Built In', accent: 'teal' },
  { id: 'm-4', value: '100%', label: 'White-Label Brand & Theme Control', accent: 'amber' },
] as const;

export const MODULES_SECTION = {
  eyebrow: 'Core Platform Modules',
  title: 'Everything your commerce operation needs, without tool sprawl',
  subtitle:
    'Every module shares live inventory, order state machines, and role-based permissions from a single PostgreSQL source of truth.',
} as const;

export const PLATFORM_MODULES: readonly PlatformModuleItem[] = [
  {
    id: 'mod-shopping',
    title: 'Online Shopping Storefront',
    description:
      'Blazing-fast, mobile-first storefront engineered for discovery, SEO, and effortless repeat purchases.',
    highlights: ['Responsive product galleries', 'Saved customer accounts', 'SEO & Open Graph ready'],
    icon: 'shoppingBag',
    accent: 'violet',
  },
  {
    id: 'mod-catalog',
    title: 'Product Catalogues',
    description:
      'Organize rich SKUs, categories, collections, and multi-attribute variants like size, color, and pack size.',
    highlights: ['Unlimited variants & SKUs', 'Smart filters & search', 'Bulk CSV import/export'],
    icon: 'grid',
    accent: 'coral',
  },
  {
    id: 'mod-checkout',
    title: 'Cart & Checkout',
    description:
      'Frictionless guest or signed-in checkout with promo codes, tax/shipping calculation, and pluggable payment adapters.',
    highlights: ['Razorpay, Stripe & COD ready', 'Persistent synced cart', 'Idempotent order creation'],
    icon: 'creditCard',
    accent: 'teal',
  },
  {
    id: 'mod-orders',
    title: 'Order Management',
    description:
      'Track every order cleanly from payment confirmation through picking, packing, shipping, and delivery.',
    highlights: ['Live status timeline', 'Tracking numbers & slips', 'Internal staff notes'],
    icon: 'packageCheck',
    accent: 'amber',
  },
  {
    id: 'mod-inventory',
    title: 'Inventory Control',
    description:
      'Prevent overselling with atomic stock reservations, multi-warehouse tracking, and full movement audit logs.',
    highlights: ['Low-stock threshold alerts', 'Barcode & QR lookup', 'Immutable stock ledger'],
    icon: 'boxes',
    accent: 'teal',
  },
  {
    id: 'mod-returns',
    title: 'Returns & Refunds',
    description:
      'Self-service return requests with approval queues, item inspection outcomes, and automated partial or full refunds.',
    highlights: ['Restock vs damaged tagging', 'Safe refund reconciliation', 'Full audit history'],
    icon: 'rotateCcw',
    accent: 'coral',
  },
  {
    id: 'mod-admin',
    title: 'Admin Dashboard',
    description:
      'Command center for revenue analytics, promotions, staff RBAC roles, store branding, and shipping/tax rules.',
    highlights: ['Live KPI dashboards', 'Role-based staff access', 'White-label theme settings'],
    icon: 'layoutDashboard',
    accent: 'violet',
  },
  {
    id: 'mod-mobile',
    title: 'Merchant Mobile App',
    description:
      'Equip your warehouse and store team with push alerts, barcode scanning, order fulfillment, and returns handling.',
    highlights: ['Instant order notifications', 'Camera barcode scanner', 'iOS & Android (Flutter)'],
    icon: 'smartphone',
    accent: 'amber',
  },
] as const;

export const SHOWCASE_SECTION = {
  eyebrow: 'Interactive Preview',
  title: 'One unified backend powering every experience',
  subtitle:
    'Switch between the customer storefront, admin command center, and merchant mobile app—all synchronized in real time.',
} as const;

export const SHOWCASE_TABS: readonly ShowcaseTab[] = [
  {
    id: 'storefront',
    label: 'Web Storefront',
    badge: 'Customer Experience',
    title: 'Built to convert on phones, tablets, and desktops',
    description:
      'Deliver instant category browsing, clear variant selectors, smart cart recovery, and clean order tracking wrapped in your brand identity.',
    icon: 'globe',
    accent: 'violet',
    bullets: [
      'Dynamic brand colors, logo, typography, and currency',
      'Guest checkout and customer order history portal',
      'Self-service return requests right from order details',
    ],
    preview: {
      headerLabel: 'store.yourbrand.com',
      statusLabel: 'Live Storefront',
      metrics: [
        { label: 'Conversion', value: '4.6%', trend: '+0.9%' },
        { label: 'Avg. Load', value: '0.8s', trend: 'Fast' },
        { label: 'Cart Sync', value: '100%', trend: 'Realtime' },
      ],
      rows: [
        { id: 'sf-1', title: 'Minimalist Runner Sneaker', subtitle: '4 colors · In stock (82)', meta: '$98.00', accent: 'violet' },
        { id: 'sf-2', title: 'Organic Cotton Hoodie', subtitle: 'S–XL · Bestseller', meta: '$64.00', accent: 'coral' },
        { id: 'sf-3', title: 'Everyday Canvas Tote', subtitle: '2 sizes · Ships today', meta: '$38.00', accent: 'teal' },
      ],
    },
  },
  {
    id: 'admin',
    label: 'Admin Dashboard',
    badge: 'Operations Hub',
    title: 'Run catalogues, stock, orders, and refunds from one view',
    description:
      'Give operations teams clear KPIs, structured fulfillment workflows, stock movement ledgers, and granular role-based permissions.',
    icon: 'barChart3',
    accent: 'coral',
    bullets: [
      'Manage products, pricing, coupons, and tax/shipping zones',
      'Approve returns and trigger restock or refund actions safely',
      'Full staff audit logs across web and mobile actions',
    ],
    preview: {
      headerLabel: 'admin.yourbrand.com',
      statusLabel: 'Operations Live',
      metrics: [
        { label: 'Monthly GMV', value: '$184K', trend: '+22%' },
        { label: 'Fulfillment', value: '99.1%', trend: 'On time' },
        { label: 'Open Returns', value: '6', trend: '2 ready' },
      ],
      rows: [
        { id: 'ad-1', title: 'Warehouse A — Restock', subtitle: 'SKU-2041 · +150 units', meta: 'Verified', accent: 'teal' },
        { id: 'ad-2', title: 'Return #RET-1042', subtitle: 'Inspection: Restock approved', meta: 'Refund Ready', accent: 'amber' },
        { id: 'ad-3', title: 'Summer Launch Promo', subtitle: '15% off · 412 redemptions', meta: 'Active', accent: 'coral' },
      ],
    },
  },
  {
    id: 'mobile',
    label: 'Merchant Mobile App',
    badge: 'Flutter · iOS & Android',
    title: 'Fulfill orders and scan inventory straight from the floor',
    description:
      'Purpose-built for store owners and warehouse staff to receive instant order alerts, scan SKU barcodes, pack shipments, and verify returns.',
    icon: 'scanBarcode',
    accent: 'teal',
    bullets: [
      'Push alerts for paid orders, low stock, and return requests',
      'Fast camera barcode/QR scanning for stock adjustments',
      'Mark orders packed & shipped with tracking numbers',
    ],
    preview: {
      headerLabel: 'Merchant App · Staff View',
      statusLabel: 'Synced · Online',
      metrics: [
        { label: 'To Pick', value: '14', trend: 'Priority' },
        { label: 'Alerts', value: '3', trend: 'Low SKU' },
        { label: 'Returns', value: '2', trend: 'Inspect' },
      ],
      rows: [
        { id: 'mb-1', title: 'New Order #4822', subtitle: '3 items · Express shipping', meta: 'Pack Now', accent: 'coral' },
        { id: 'mb-2', title: 'Barcode Scan · SKU-881', subtitle: 'Stock updated: 18 → 42', meta: 'Logged', accent: 'teal' },
        { id: 'mb-3', title: 'Return Scan #RET-1040', subtitle: 'Marked as Good Condition', meta: 'Restocked', accent: 'violet' },
      ],
    },
  },
] as const;

export const PROCESS_SECTION = {
  eyebrow: 'How It Works',
  title: 'From brand concept to live omnichannel store in three clear steps',
  subtitle: 'Designed as a repeatable white-label foundation so every launch stays clean, predictable, and easy to maintain.',
} as const;

export const PROCESS_STEPS: readonly StepItem[] = [
  {
    id: 'step-1',
    number: '01',
    title: 'Brand & Configure',
    description:
      'Plug in your logo, 4-color theme tokens, domain, currencies, tax rules, shipping zones, and payment provider.',
    icon: 'palette',
    accent: 'violet',
  },
  {
    id: 'step-2',
    number: '02',
    title: 'Import Catalog & Inventory',
    description:
      'Add products, variants, SKUs, media, and warehouse quantities via the Admin Dashboard or bulk CSV import.',
    icon: 'layers',
    accent: 'coral',
  },
  {
    id: 'step-3',
    number: '03',
    title: 'Launch & Operate Everywhere',
    description:
      'Go live with your static website, storefront, admin dashboard, and merchant mobile app synced on one backend.',
    icon: 'rocket',
    accent: 'teal',
  },
] as const;

export const AUDIENCE_SECTION = {
  eyebrow: 'Built For',
  title: 'Tailored for every stage of modern commerce',
  subtitle: 'Whether you ship direct to consumers or plan to expand into wholesale, the core architecture grows with you.',
} as const;

export const AUDIENCE_ITEMS: readonly AudienceItem[] = [
  {
    id: 'aud-retailers',
    title: 'Retailers',
    description: 'Unify online sales with real-time warehouse stock, quick barcode scanning, and smooth returns.',
    icon: 'store',
    accent: 'violet',
  },
  {
    id: 'aud-wholesalers',
    title: 'Wholesalers',
    description: 'Built-in Phase 2 hooks for tiered pricing, MOQs, company accounts, quotes, and net payment terms.',
    icon: 'building2',
    accent: 'coral',
  },
  {
    id: 'aud-brands',
    title: 'D2C Brands',
    description: 'Full white-label visual control so your storefront feels custom-crafted and converts effortlessly.',
    icon: 'sparkles',
    accent: 'teal',
  },
  {
    id: 'aud-online',
    title: 'Online Businesses',
    description: 'Replace fragile plugins with one clean, secure, high-speed React, Flutter, and NestJS stack.',
    icon: 'trendingUp',
    accent: 'amber',
  },
] as const;

export const FAQ_SECTION = {
  eyebrow: 'FAQ',
  title: 'Common questions, answered clearly',
  subtitle: 'Everything you need to know about launching on the Mago Works Commerce Platform.',
} as const;

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Do the website, storefront, admin, and mobile app share the same backend?',
    answer:
      'Yes. All client applications connect to one unified NestJS REST API and PostgreSQL database, so products, orders, inventory counts, and returns stay synchronized in real time.',
  },
  {
    id: 'faq-2',
    question: 'Which payment gateways are supported?',
    answer:
      'Payments are built behind a pluggable adapter interface. You can launch with Razorpay (ideal for India with UPI, cards, and netbanking), Stripe (ideal for global USD/EUR/GBP clients), or zero-fee COD and bank transfer options.',
  },
  {
    id: 'faq-3',
    question: 'Can this be rebranded for different clients or businesses?',
    answer:
      'Yes. Every label, brand asset, color token, currency, shipping zone, and tax rule is configuration-driven, making it fast and clean to deploy per client.',
  },
  {
    id: 'faq-4',
    question: 'Does it support B2B wholesale in addition to B2C retail?',
    answer:
      'The MVP focuses on B2C retail speed and clarity while keeping B2B extension hooks (company accounts, PO numbers, MOQs, and tiered price lists) designed right into the database schema.',
  },
] as const;

export const CONTACT_SECTION = {
  eyebrow: 'Get Started',
  title: 'Ready to build your commerce platform?',
  subtitle:
    'Share a few details about your store or brand. We respond directly from Mago Works with a clear launch plan.',
  businessTypes: [
    'Retailer',
    'Wholesaler / Distributor',
    'D2C Brand',
    'Online Business / Startup',
    'Agency / Custom Client',
  ] as readonly string[],
  submitLabel: 'Send Inquiry',
  successTitle: 'Inquiry validated & ready!',
  successDescription:
    'Your message passed validation safely. Because this is a static preview build, you can send it directly via email with one click below.',
  emailCtaLabel: 'Open in Email App',
} as const;
