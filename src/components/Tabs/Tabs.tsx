import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { cn, type PreviewState } from '../../lib/cn';

export interface TabData { id: string; label: string; disabled?: boolean }

export interface TabItemProps {
  label: string;
  selected?: boolean;
  disabled?: boolean;
  previewState?: PreviewState;
  id?: string;
  controls?: string;
  onClick?: () => void;
  onKeyDown?: (e: KeyboardEvent<HTMLButtonElement>) => void;
  tabIndex?: number;
}

export function TabItem({ label, selected, disabled, previewState, id, controls, onClick, onKeyDown, tabIndex }: TabItemProps) {
  return (
    <button
      type="button"
      role="tab"
      id={id}
      aria-selected={!!selected}
      aria-controls={controls}
      disabled={disabled}
      tabIndex={tabIndex}
      data-preview-state={previewState}
      onClick={onClick}
      onKeyDown={onKeyDown}
      className={cn(
        'type-label relative flex h-12 items-center justify-center px-4 outline-none',
        disabled ? 'cursor-not-allowed text-text-disabled' : cn('cursor-pointer hov:bg-bg-subtle foc:shadow-[inset_0_0_0_2px_var(--color-border-focus)]', selected ? 'text-text-primary' : 'text-text-default'),
      )}
    >
      {label}
      {selected && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-bg-primary" />}
    </button>
  );
}

export interface TabsProps {
  tabs: TabData[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  /** Accessible name of the tab list. */
  label?: string;
  /** Prefix used to link tabs and panels: tab id = `${idBase}-tab-${id}`, panel id = `${idBase}-panel-${id}`. */
  idBase?: string;
  className?: string;
}

/** Tabs to switch between views of the same content. One active tab at a time. */
export function Tabs({ tabs, value, defaultValue, onChange, label = 'Sections', idBase, className }: TabsProps) {
  const [inner, setInner] = useState(defaultValue ?? tabs[0]?.id);
  const current = value ?? inner;
  const auto = useId();
  const base = idBase ?? auto;
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const select = (id: string) => { setInner(id); onChange?.(id); refs.current[id]?.focus(); };
  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const enabled = tabs.filter((t) => !t.disabled);
    const pos = enabled.findIndex((t) => t.id === tabs[i].id);
    let next: string | undefined;
    if (e.key === 'ArrowRight') next = enabled[(pos + 1) % enabled.length].id;
    if (e.key === 'ArrowLeft') next = enabled[(pos - 1 + enabled.length) % enabled.length].id;
    if (e.key === 'Home') next = enabled[0].id;
    if (e.key === 'End') next = enabled[enabled.length - 1].id;
    if (next) { e.preventDefault(); select(next); }
  };
  return (
    <div role="tablist" aria-label={label} className={cn('flex w-full border-b border-border-default', className)}>
      {tabs.map((t, i) => (
        <span key={t.id} ref={(el) => { refs.current[t.id] = el?.querySelector('button') ?? null; }} className="contents">
          <TabItem label={t.label} disabled={t.disabled} selected={current === t.id} id={`${base}-tab-${t.id}`} controls={`${base}-panel-${t.id}`} tabIndex={current === t.id ? 0 : -1} onClick={() => select(t.id)} onKeyDown={(e) => onKey(e, i)} />
        </span>
      ))}
    </div>
  );
}
