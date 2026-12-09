import { forwardRef, useEffect, useId, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import { cn, type PreviewState } from '../../lib/cn';

export interface SelectOptionData { value: string; label: string; disabled?: boolean }

/* ---------- Select option (one row of the list) ---------- */
export interface SelectOptionProps extends HTMLAttributes<HTMLLIElement> {
  selected?: boolean;
  disabled?: boolean;
  /** Keyboard-focused row. */
  active?: boolean;
  previewState?: PreviewState;
  children: ReactNode;
}

export const SelectOption = forwardRef<HTMLLIElement, SelectOptionProps>(function SelectOption({ selected, disabled, active, previewState, className, children, ...rest }, ref) {
  return (
    <li
      ref={ref}
      role="option"
      aria-selected={!!selected}
      aria-disabled={disabled || undefined}
      data-preview-state={previewState}
      className={cn(
        'flex h-12 items-center gap-2 px-3 outline-none',
        disabled ? 'cursor-not-allowed text-text-disabled type-body' : cn('cursor-pointer hov:bg-bg-subtle', selected ? 'bg-bg-primary-faint type-body-strong text-text-default' : 'bg-bg-page type-body text-text-default'),
        active && !disabled && 'bg-bg-subtle shadow-[inset_0_0_0_2px_var(--color-border-focus)]',
        className,
      )}
      {...rest}
    >
      <span className="flex-1">{children}</span>
      {selected && <Icon name="check" className="text-icon-primary" />}
    </li>
  );
});

/* ---------- Dropdown menu (list container) ---------- */
export const DropdownMenu = forwardRef<HTMLUListElement, HTMLAttributes<HTMLUListElement>>(function DropdownMenu({ className, ...rest }, ref) {
  return <ul ref={ref} role="listbox" className={cn('overflow-hidden rounded-sm border border-border-default bg-bg-page py-1 shadow-md', className)} {...rest} />;
});

/* ---------- Select ---------- */
export interface SelectProps {
  label: string;
  options: SelectOptionData[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  helper?: string;
  error?: string;
  disabled?: boolean;
  /** Start with the list open (documentation). */
  defaultOpen?: boolean;
  previewState?: PreviewState;
  id?: string;
  className?: string;
}

export function Select({ label, options, value, defaultValue, onChange, placeholder = 'Sélectionner', helper, error, disabled, defaultOpen = false, previewState, id, className }: SelectProps) {
  const [inner, setInner] = useState(defaultValue);
  const [open, setOpen] = useState(defaultOpen);
  const current = value ?? inner;
  const selectedIndex = options.findIndex((o) => o.value === current);
  const [active, setActive] = useState(Math.max(selectedIndex, 0));
  const root = useRef<HTMLDivElement>(null);
  const auto = useId();
  const baseId = id ?? auto;
  const listId = `${baseId}-list`;
  const note = error ?? helper;
  const selected = options[selectedIndex];

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);

  const pick = (i: number) => {
    const o = options[i];
    if (!o || o.disabled) return;
    setInner(o.value);
    onChange?.(o.value);
    setOpen(false);
  };
  const move = (dir: 1 | -1) => {
    let i = active;
    for (let n = 0; n < options.length; n++) {
      i = (i + dir + options.length) % options.length;
      if (!options[i].disabled) break;
    }
    setActive(i);
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!open) setOpen(true); else move(e.key === 'ArrowDown' ? 1 : -1); }
    else if (e.key === 'Home' && open) { e.preventDefault(); setActive(options.findIndex((o) => !o.disabled)); }
    else if (e.key === 'End' && open) { e.preventDefault(); setActive(options.length - 1 - [...options].reverse().findIndex((o) => !o.disabled)); }
    else if ((e.key === 'Enter' || e.key === ' ') && open) { e.preventDefault(); pick(active); }
    else if (e.key === 'Escape' && open) { e.preventDefault(); setOpen(false); }
  };

  const box = disabled
    ? 'border border-border-default bg-bg-disabled cursor-not-allowed'
    : error
      ? 'border border-border-error bg-bg-page shadow-[inset_0_0_0_1px_var(--color-border-error)] cursor-pointer'
      : open
        ? 'bg-bg-page focus-inset cursor-pointer'
        : 'border border-border-strong bg-bg-page cursor-pointer hov:border-text-default hov:bg-bg-subtle foc:focus-inset';

  return (
    <div ref={root} className={cn('relative flex w-full flex-col gap-1', className)}>
      <span id={`${baseId}-label`} className={cn('type-label', disabled ? 'text-text-disabled' : 'text-text-default')}>{label}</span>
      <button
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={`${baseId}-label`}
        aria-activedescendant={open ? `${baseId}-opt-${active}` : undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={note ? `${baseId}-note` : undefined}
        disabled={disabled}
        data-preview-state={previewState}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onKeyDown}
        className={cn('flex h-[var(--size-control-lg)] w-full items-center gap-2 rounded-sm px-3 text-left outline-none', box)}
      >
        <span className={cn('type-body flex-1 truncate', disabled ? 'text-text-disabled' : selected ? 'text-text-default' : 'text-text-muted')}>{selected?.label ?? placeholder}</span>
        <Icon name={open ? 'keyboard_arrow_up' : 'keyboard_arrow_down'} className={disabled ? 'text-icon-disabled' : 'text-icon-default'} />
      </button>
      {open && (
        <DropdownMenu id={listId} className="absolute left-0 top-full z-10 mt-1 w-full">
          {options.map((o, i) => (
            <SelectOption key={o.value} id={`${baseId}-opt-${i}`} selected={i === selectedIndex} disabled={o.disabled} active={i === active} onMouseEnter={() => setActive(i)} onClick={() => pick(i)}>
              {o.label}
            </SelectOption>
          ))}
        </DropdownMenu>
      )}
      {note && <p id={`${baseId}-note`} role={error ? 'alert' : undefined} className={cn('type-body-sm', error ? 'text-text-error' : disabled ? 'text-text-disabled' : 'text-text-muted')}>{note}</p>}
    </div>
  );
}
