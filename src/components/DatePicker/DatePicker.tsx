import { useState } from 'react';
import { Icon } from '../Icon/Icon';
import { cn, type PreviewState } from '../../lib/cn';

export type DayState = 'default' | 'hover' | 'focus' | 'selected' | 'today' | 'disabled';

export interface DayCellProps {
  day: number;
  state?: DayState;
  previewState?: PreviewState;
  onClick?: () => void;
}

export function DayCell({ day, state = 'default', previewState, onClick }: DayCellProps) {
  const disabled = state === 'disabled';
  const preview = previewState ?? (state === 'hover' ? 'hover' : state === 'focus' ? 'focus' : undefined);
  return (
    <button type="button" disabled={disabled} aria-pressed={state === 'selected'} aria-current={state === 'today' ? 'date' : undefined} data-preview-state={preview} onClick={onClick}
      className={cn('type-body-sm flex size-11 items-center justify-center rounded-full outline-none', disabled ? 'cursor-not-allowed text-text-disabled' : cn('cursor-pointer foc:focus-inset', state === 'selected' ? 'bg-bg-primary text-text-on-color' : cn('text-text-default hov:bg-bg-subtle', state === 'today' && 'border border-border-primary')))}>
      {day}
    </button>
  );
}

export interface DatePickerProps {
  /** Month shown, 0-11. */
  month?: number;
  year?: number;
  value?: number;
  defaultValue?: number;
  onChange?: (day: number) => void;
  /** Day of month treated as today. */
  today?: number;
  /** Days before this one are disabled. */
  minDay?: number;
  title?: string;
  className?: string;
}

const months = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];

/** Single-date picker for visit booking. Monday-first calendar. */
export function DatePicker({ month = 11, year = 2026, value, defaultValue, onChange, today, minDay, title = 'Choisir une date de visite', className }: DatePickerProps) {
  const [inner, setInner] = useState(defaultValue);
  const sel = value ?? inner;
  const first = (new Date(year, month, 1).getDay() + 6) % 7;
  const count = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [...Array(first).fill(null), ...Array.from({ length: count }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push(null);
  return (
    <div className={cn('flex w-[356px] max-w-full flex-col gap-3 rounded-lg border border-border-default bg-bg-page p-6', className)}>
      <p className="type-title text-text-default">{title}</p>
      <div className="flex items-center justify-between">
        <button type="button" aria-label="Mois précédent" className="flex rounded-sm text-icon-default outline-none focus-visible:focus-ring"><Icon name="chevron_left" /></button>
        <p aria-live="polite" className="type-label-lg text-text-default">{months[month]} {year}</p>
        <button type="button" aria-label="Mois suivant" className="flex rounded-sm text-icon-default outline-none focus-visible:focus-ring"><Icon name="chevron_right" /></button>
      </div>
      <div role="grid" aria-label={`${months[month]} ${year}`} className="grid grid-cols-7">
        {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => <span key={i} role="columnheader" className="type-caption flex h-6 items-center justify-center text-text-muted">{d}</span>)}
        {cells.map((d, i) => d === null ? <span key={i} /> : (
          <DayCell key={i} day={d} state={minDay && d < minDay ? 'disabled' : d === sel ? 'selected' : d === today ? 'today' : 'default'} onClick={() => { setInner(d); onChange?.(d); }} />
        ))}
      </div>
    </div>
  );
}
