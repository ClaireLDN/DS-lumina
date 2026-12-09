import type { HTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

export type BadgeTone = 'primary' | 'neutral' | 'success' | 'warning' | 'error';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

const tones: Record<BadgeTone, string> = {
  primary: 'bg-bg-primary-subtle text-text-primary',
  neutral: 'bg-bg-muted text-text-default',
  success: 'bg-bg-success-subtle text-text-success',
  warning: 'bg-bg-warning-subtle text-text-warning',
  error: 'bg-bg-error-subtle text-text-error',
};

/** Short status label (e.g. Nouveau, Disponible, Sous offre, Vendu). Not interactive. */
export function Badge({ tone = 'primary', className, children, ...rest }: BadgeProps) {
  return (
    <span className={cn('type-caption inline-flex items-center rounded-sm px-2 py-1', tones[tone], className)} {...rest}>
      {children}
    </span>
  );
}
