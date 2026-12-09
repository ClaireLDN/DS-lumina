import type { ButtonHTMLAttributes } from 'react';
import { Icon, type IconName } from '../Icon/Icon';
import { cn, type PreviewState } from '../../lib/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'inverted' | 'outlined';
export type ButtonSize = 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma "Style". One primary button per view. */
  variant?: ButtonVariant;
  /** md = 40 px, lg = 48 px (mobile and main calls to action). */
  size?: ButtonSize;
  /** Optional leading icon. */
  icon?: IconName;
  /** Documentation only: force a visual state. */
  previewState?: PreviewState;
}

const enabled: Record<ButtonVariant, string> = {
  primary: 'bg-bg-primary text-text-on-color hov:bg-bg-primary-hover foc:focus-ring',
  secondary: 'bg-bg-muted text-text-default hov:bg-bg-primary-subtle foc:focus-ring',
  inverted: 'bg-bg-inverse text-text-inverse hov:bg-bg-inverse-hover foc:focus-ring',
  outlined: 'border border-border-strong text-text-default hov:bg-bg-subtle foc:focus-inset',
};
const disabledCls: Record<ButtonVariant, string> = {
  primary: 'bg-bg-disabled text-text-disabled cursor-not-allowed',
  secondary: 'bg-bg-disabled text-text-disabled cursor-not-allowed',
  inverted: 'bg-bg-disabled text-text-disabled cursor-not-allowed',
  outlined: 'border border-border-default text-text-disabled cursor-not-allowed',
};
const sizes: Record<ButtonSize, string> = {
  md: 'h-[var(--size-control-md)] px-6 type-label',
  lg: 'h-[var(--size-control-lg)] px-8 type-label-lg',
};

export function Button({ variant = 'primary', size = 'md', icon, previewState, disabled, className, children, type = 'button', ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      data-preview-state={previewState}
      className={cn('inline-flex items-center justify-center gap-2 rounded-sm whitespace-nowrap outline-none transition-colors', sizes[size], disabled ? disabledCls[variant] : cn('cursor-pointer', enabled[variant]), className)}
      {...rest}
    >
      {icon && <Icon name={icon} size="md" />}
      {children}
    </button>
  );
}
