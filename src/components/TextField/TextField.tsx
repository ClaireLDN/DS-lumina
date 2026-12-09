import { useId, type InputHTMLAttributes } from 'react';
import { Icon, type IconName } from '../Icon/Icon';
import { cn, type PreviewState } from '../../lib/cn';

export interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  /** Leading icon. Pass null to hide it. */
  icon?: IconName | null;
  /** Helper text under the field. */
  helper?: string;
  /** Error message. Turns the field red and is announced to screen readers. */
  error?: string;
  previewState?: PreviewState;
}

export function TextField({ label, icon = 'location_on', helper, error, previewState, disabled, id, className, ...rest }: TextFieldProps) {
  const auto = useId();
  const inputId = id ?? auto;
  const noteId = `${inputId}-note`;
  const note = error ?? helper;
  const box = disabled
    ? 'border border-border-default bg-bg-disabled'
    : error
      ? 'border border-border-error bg-bg-page shadow-[inset_0_0_0_1px_var(--color-border-error)]'
      : 'border border-border-strong bg-bg-page hov:border-text-default hov:bg-bg-subtle foc-within:focus-inset';
  return (
    <div className={cn('flex w-full flex-col gap-1', className)}>
      <label htmlFor={inputId} className={cn('type-label', disabled ? 'text-text-disabled' : 'text-text-default')}>{label}</label>
      <div data-preview-state={previewState} className={cn('flex h-[var(--size-control-lg)] items-center gap-2 rounded-sm px-3', box)}>
        {icon && <Icon name={icon} className={disabled ? 'text-icon-disabled' : 'text-icon-muted'} />}
        <input
          id={inputId}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={note ? noteId : undefined}
          className="type-body min-w-0 flex-1 bg-transparent text-text-default outline-none placeholder:text-text-muted disabled:text-text-disabled disabled:placeholder:text-text-disabled"
          {...rest}
        />
      </div>
      {note && (
        <p id={noteId} role={error ? 'alert' : undefined} className={cn('type-body-sm', error ? 'text-text-error' : disabled ? 'text-text-disabled' : 'text-text-muted')}>
          {note}
        </p>
      )}
    </div>
  );
}
