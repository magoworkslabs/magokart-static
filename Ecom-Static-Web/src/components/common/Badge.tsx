import type { ReactNode } from 'react';
import { ACCENT_CLASS_MAP } from '../../constants/theme.constants';
import type { BrandAccent } from '../../types/site.types';

interface BadgeProps {
  readonly accent?: BrandAccent;
  readonly children: ReactNode;
}

export function Badge({ accent = 'violet', children }: BadgeProps) {
  return <span className={`badge ${ACCENT_CLASS_MAP[accent]}`}>{children}</span>;
}
