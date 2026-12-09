import type { InputHTMLAttributes } from 'react';
import { cn, type PreviewState } from '../../lib/cn';
import { selectionRoot } from '../Checkbox/Checkbox';

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
  previewState?: PreviewState;
}

export function Radio({ label, previewState, className, ...rest }: RadioProps) {
  return (
    <label data-preview-state={previewState} className={cn(selectionRoot, className)}>
      <input type="radio" className="peer sr-only" {...rest} />
      <span className="flex size-5 shrink-0 items-center justify-center rounded-full border-2 border-border-strong bg-bg-page peer-checked:border-border-primary peer-disabled:border-border-default peer-disabled:bg-bg-disabled [input:checked+&>span]:opacity-100 [input:disabled+&>span]:bg-icon-disabled">
        <span className="size-2.5 rounded-full bg-bg-primary opacity-0" />
      </span>
      <span className="type-body text-text-default peer-disabled:text-text-disabled">{label}</span>
    </label>
  );
}
