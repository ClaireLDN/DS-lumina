import type { ButtonHTMLAttributes } from 'react';
import { Icon, type IconName } from '../Icon/Icon';
import { cn, type PreviewState } from '../../lib/cn';

export type IconButtonVariant = 'primary' | 'secondary' | 'outlined';

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label'> {
  /** Required accessible name (e.g. "Ajouter aux favoris"). */
  'aria-label': string;
  icon?: IconName;
  variant?: IconButtonVariant;
  previewState?: PreviewState;
}

const enabled: Record<IconButtonVariant, string> = {
  primary: 'bg-bg-primary text-icon-on-color hov:bg-bg-primary-hover foc:focus-ring',
  secondary: 'bg-bg-muted text-icon-default hov:bg-bg-primary-subtle foc:focus-ring',
  outlined: 'border border-border-strong text-icon-default hov:bg-bg-subtle foc:focus-inset',
};
const disabledCls: Record<IconButtonVariant, string> = {
  primary: 'bg-bg-disabled text-icon-disabled',
  secondary: 'bg-bg-disabled text-icon-disabled',
  outlined: 'border border-border-default text-icon-disabled',
};

export function IconButton({ icon = 'favorite', variant = 'primary', previewState, disabled, className, type = 'button', ...rest }: IconButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      data-preview-state={previewState}
      className={cn('inline-flex size-12 items-center justify-center rounded-full outline-none transition-colors', disabled ? cn(disabledCls[variant], 'cursor-not-allowed') : cn('cursor-pointer', enabled[variant]), className)}
      {...rest}
    >
      <Icon name={icon} />
    </button>
  );
}
