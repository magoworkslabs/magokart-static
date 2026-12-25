import type { BrandAccent } from '../../types/site.types';
import { Badge } from './Badge';

interface SectionHeaderProps {
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
  readonly accent?: BrandAccent;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  accent = 'violet',
}: SectionHeaderProps) {
  return (
    <div className="section-header">
      <Badge accent={accent}>{eyebrow}</Badge>
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </div>
  );
}
