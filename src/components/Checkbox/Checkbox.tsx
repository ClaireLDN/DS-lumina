import type { InputHTMLAttributes } from 'react';
import { Icon } from '../Icon/Icon';
import { cn, type PreviewState } from '../../lib/cn';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
  previewState?: PreviewState;
}

export const selectionRoot = 'inline-flex h-12 cursor-pointer items-center gap-3 rounded-sm px-1 has-[input:disabled]:cursor-not-allowed has-[input:focus-visible]:shadow-[inset_0_0_0_2px_var(--color-border-focus)] data-[preview-state=focus]:shadow-[inset_0_0_0_2px_var(--color-border-focus)]';

export function Checkbox({ label, previewState, className, ...rest }: CheckboxProps) {
  return (
    <label data-preview-state={previewState} className={cn(selectionRoot, className)}>
      <input type="checkbox" className="peer sr-only" {...rest} />
      <span className="flex size-5 shrink-0 items-center justify-center rounded-sm border-2 border-border-strong bg-bg-page text-icon-on-color peer-checked:border-border-primary peer-checked:bg-bg-primary peer-disabled:border-border-default peer-disabled:bg-bg-disabled peer-disabled:text-icon-disabled [input:checked+&>svg]:opacity-100">
        <Icon name="check" size="sm" className="opacity-0" />
      </span>
      <span className="type-body text-text-default peer-disabled:text-text-disabled">{label}</span>
    </label>
  );
}
