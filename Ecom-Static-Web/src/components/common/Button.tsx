import type { ReactNode } from 'react';
import { getSafeHref } from '../../utils/security';

interface ButtonBaseProps {
  readonly variant?: 'primary' | 'secondary';
  readonly size?: 'md' | 'sm';
  readonly className?: string;
  readonly children: ReactNode;
}

interface AnchorButtonProps extends ButtonBaseProps {
  readonly href: string;
  readonly isExternal?: boolean;
  readonly onClick?: () => void;
}

interface ActionButtonProps extends ButtonBaseProps {
  readonly href?: undefined;
  readonly type?: 'button' | 'submit' | 'reset';
  readonly disabled?: boolean;
  readonly onClick?: () => void;
}

type ButtonProps = AnchorButtonProps | ActionButtonProps;

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', className = '', children } = props;
  const classes = `btn btn-${variant} ${size === 'sm' ? 'btn-sm' : ''} ${className}`.trim();

  if (typeof props.href === 'string') {
    const safeHref = getSafeHref(props.href);
    return (
      <a
        href={safeHref}
        className={classes}
        onClick={props.onClick}
        target={props.isExternal ? '_blank' : undefined}
        rel={props.isExternal ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? 'button'}
      className={classes}
      disabled={props.disabled}
      onClick={props.onClick}
    >
      {children}
    </button>
  );
}
