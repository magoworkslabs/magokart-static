import {
  ArrowRight,
  BarChart3,
  Bell,
  Boxes,
  Building2,
  CheckCircle2,
  CreditCard,
  Globe,
  LayoutDashboard,
  LayoutGrid,
  Layers,
  PackageCheck,
  Palette,
  Rocket,
  RotateCcw,
  ScanBarcode,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
  TrendingUp,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import type { IconKey } from '../../types/site.types';

const ICON_REGISTRY: Readonly<Record<IconKey, LucideIcon>> = {
  shoppingBag: ShoppingBag,
  grid: LayoutGrid,
  creditCard: CreditCard,
  packageCheck: PackageCheck,
  boxes: Boxes,
  rotateCcw: RotateCcw,
  layoutDashboard: LayoutDashboard,
  smartphone: Smartphone,
  globe: Globe,
  layers: Layers,
  shieldCheck: ShieldCheck,
  zap: Zap,
  store: Store,
  building2: Building2,
  sparkles: Sparkles,
  trendingUp: TrendingUp,
  checkCircle: CheckCircle2,
  arrowRight: ArrowRight,
  barChart3: BarChart3,
  bell: Bell,
  scanBarcode: ScanBarcode,
  palette: Palette,
  rocket: Rocket,
} as const;

interface IconProps {
  readonly name: IconKey;
  readonly size?: number;
  readonly strokeWidth?: number;
  readonly className?: string;
}

export function Icon({ name, size = 22, strokeWidth = 2, className }: IconProps) {
  const IconComponent = ICON_REGISTRY[name] ?? Sparkles;
  return <IconComponent size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />;
}
