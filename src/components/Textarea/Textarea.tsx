import { useId, type TextareaHTMLAttributes } from 'react';
import { cn, type PreviewState } from '../../lib/cn';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  helper?: string;
  error?: string;
  previewState?: PreviewState;
}

export function Textarea({ label, helper, error, previewState, disabled, id, className, ...rest }: TextareaProps) {
  const auto = useId();
  const fieldId = id ?? auto;
  const noteId = `${fieldId}-note`;
  const note = error ?? helper;
  const box = disabled
    ? 'border border-border-default bg-bg-disabled'
    : error
      ? 'border border-border-error bg-bg-page shadow-[inset_0_0_0_1px_var(--color-border-error)]'
      : 'border border-border-strong bg-bg-page hov:border-text-default hov:bg-bg-subtle foc-within:focus-inset';
  return (
    <div className={cn('flex w-full flex-col gap-1', className)}>
      <label htmlFor={fieldId} className={cn('type-label', disabled ? 'text-text-disabled' : 'text-text-default')}>{label}</label>
      <div data-preview-state={previewState} className={cn('flex h-[120px] rounded-sm p-3', box)}>
        <textarea
          id={fieldId}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={note ? noteId : undefined}
          className="type-body h-full w-full resize-none bg-transparent text-text-default outline-none placeholder:text-text-muted disabled:text-text-disabled disabled:placeholder:text-text-disabled"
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
