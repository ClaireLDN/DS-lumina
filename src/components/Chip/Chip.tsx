import type { ButtonHTMLAttributes } from 'react';
import { Icon } from '../Icon/Icon';
import { cn, type PreviewState } from '../../lib/cn';

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Selected filter (toggle). Exposed as aria-pressed. */
  selected?: boolean;
  /** Shows a close icon (removable filter). */
  showClose?: boolean;
  previewState?: PreviewState;
}

export function Chip({ selected = false, showClose = false, previewState, disabled, className, children, type = 'button', ...rest }: ChipProps) {
  const state = disabled
    ? selected ? 'bg-bg-disabled text-text-disabled cursor-not-allowed' : 'bg-bg-disabled border border-border-default text-text-disabled cursor-not-allowed'
    : selected
      ? 'cursor-pointer bg-bg-primary text-text-on-color hov:bg-bg-primary-hover foc:focus-ring'
      : 'cursor-pointer border border-border-strong bg-bg-page text-text-default hov:bg-bg-subtle foc:focus-inset';
  return (
    <button
      type={type}
      aria-pressed={selected}
      disabled={disabled}
      data-preview-state={previewState}
      className={cn('type-label inline-flex h-[var(--size-control-md)] items-center gap-2 rounded-full px-4 outline-none transition-colors', state, className)}
      {...rest}
    >
      {children}
      {showClose && <Icon name="close" size="sm" />}
    </button>
  );
}
