import { useId, useState } from 'react';
import { cn, type PreviewState } from '../../lib/cn';

export interface RangeSliderProps {
  label: string;
  min: number;
  max: number;
  step?: number;
  value?: [number, number];
  defaultValue?: [number, number];
  onChange?: (value: [number, number]) => void;
  /** Formats the displayed values. Default: "150 000 €". */
  format?: (n: number) => string;
  error?: string;
  disabled?: boolean;
  previewState?: PreviewState;
  className?: string;
}

const euro = (n: number) => `${n.toLocaleString('fr-FR')} €`;

/** Dual-thumb range (e.g. budget). Two native range inputs, so keyboard and screen readers work. */
export function RangeSlider({ label, min, max, step = 1, value, defaultValue, onChange, format = euro, error, disabled, previewState, className }: RangeSliderProps) {
  const [inner, setInner] = useState<[number, number]>(defaultValue ?? [min, max]);
  const [lo, hi] = value ?? inner;
  const id = useId();
  const set = (v: [number, number]) => { setInner(v); onChange?.(v); };
  const pct = (n: number) => (n - min) / (max - min);
  const colour = disabled ? 'bg-border-default' : error ? 'bg-bg-error' : 'bg-bg-primary';
  return (
    <div data-preview-state={previewState} data-error={error ? '' : undefined} data-disabled={disabled ? '' : undefined} className={cn('range flex w-full flex-col gap-2', className)}>
      <span id={`${id}-label`} className={cn('type-label', disabled ? 'text-text-disabled' : 'text-text-default')}>{label}</span>
      <span className={cn('type-body', disabled ? 'text-text-disabled' : 'text-text-default')}>{format(lo)} – {format(hi)}</span>
      <div className="relative h-8" role="group" aria-labelledby={`${id}-label`}>
        <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-[2px] bg-bg-muted" />
        <div className={cn('absolute top-1/2 h-1 -translate-y-1/2 rounded-[2px]', colour)} style={{ left: `calc(12px + (100% - 24px) * ${pct(lo)})`, width: `calc((100% - 24px) * ${pct(hi) - pct(lo)})` }} />
        <input type="range" className="range-input" aria-label={`${label}, minimum`} aria-invalid={error ? true : undefined} min={min} max={max} step={step} value={lo} disabled={disabled} style={{ zIndex: lo >= max - step ? 3 : 1 }} onChange={(e) => set([Math.min(Number(e.target.value), hi), hi])} />
        <input type="range" className="range-input" aria-label={`${label}, maximum`} aria-invalid={error ? true : undefined} min={min} max={max} step={step} value={hi} disabled={disabled} style={{ zIndex: 2 }} onChange={(e) => set([lo, Math.max(Number(e.target.value), lo)])} />
      </div>
      {error && <p role="alert" className="type-body-sm text-text-error">{error}</p>}
    </div>
  );
}
