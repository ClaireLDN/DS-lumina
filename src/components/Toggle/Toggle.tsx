import type { InputHTMLAttributes } from 'react';
import { cn, type PreviewState } from '../../lib/cn';
import { selectionRoot } from '../Checkbox/Checkbox';

export interface ToggleProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'role'> {
  label: string;
  previewState?: PreviewState;
}

/** On/off switch (e.g. "Alertes par e-mail"). */
export function Toggle({ label, previewState, className, ...rest }: ToggleProps) {
  return (
    <label data-preview-state={previewState} className={cn(selectionRoot, className)}>
      <input type="checkbox" role="switch" className="peer sr-only" {...rest} />
      <span className="relative h-6 w-11 shrink-0 rounded-full bg-border-strong transition-colors peer-checked:bg-bg-primary peer-disabled:bg-bg-disabled [input:checked+&>span]:translate-x-5 [input:disabled+&>span]:bg-icon-disabled">
        <span className="absolute left-[3px] top-[3px] size-[18px] rounded-full bg-bg-page transition-transform" />
      </span>
      <span className="type-body text-text-default peer-disabled:text-text-disabled">{label}</span>
    </label>
  );
}
