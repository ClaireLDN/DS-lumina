import { useId, useState } from 'react';
import { cn } from '../../lib/cn';

export interface SegmentOption { value: string; label: string }

export interface SegmentedControlProps {
  options: SegmentOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Accessible name of the group. */
  label?: string;
  className?: string;
}

const defaults: SegmentOption[] = [{ value: 'acheter', label: 'Acheter' }, { value: 'louer', label: 'Louer' }];

/** Two-way switch such as Acheter / Louer. Built on radio inputs: arrow keys move the selection. */
export function SegmentedControl({ options = defaults, value, defaultValue, onChange, label = 'Type d’annonce', className }: SegmentedControlProps) {
  const [inner, setInner] = useState(defaultValue ?? options[0]?.value);
  const current = value ?? inner;
  const name = useId();
  return (
    <div role="radiogroup" aria-label={label} className={cn('inline-flex gap-1 rounded-full bg-bg-muted p-1', className)}>
      {options.map((o) => (
        <label
          key={o.value}
          className={cn(
            'type-label inline-flex h-10 cursor-pointer items-center justify-center rounded-full px-8 transition-colors has-[:focus-visible]:focus-ring',
            current === o.value ? 'bg-bg-primary text-text-on-color' : 'text-text-default hover:bg-bg-primary-subtle',
          )}
        >
          <input type="radio" name={name} value={o.value} checked={current === o.value} onChange={() => { setInner(o.value); onChange?.(o.value); }} className="sr-only" />
          {o.label}
        </label>
      ))}
    </div>
  );
}
