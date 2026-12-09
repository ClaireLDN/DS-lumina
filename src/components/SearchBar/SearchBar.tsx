import { useId, useState, type InputHTMLAttributes } from 'react';
import { Icon } from '../Icon/Icon';
import { Spinner } from '../Spinner/Spinner';
import { cn, type PreviewState } from '../../lib/cn';

export interface SearchBarProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'defaultValue' | 'onChange'> {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Accessible name (the field has no visible label). */
  label?: string;
  loading?: boolean;
  error?: string;
  previewState?: PreviewState;
}

/** Place search (city, area, postcode). */
export function SearchBar({ value, defaultValue = '', onChange, label = 'Rechercher un lieu', loading, error, previewState, disabled, id, className, placeholder = 'Rechercher une ville, un quartier', ...rest }: SearchBarProps) {
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const set = (v: string) => { setInner(v); onChange?.(v); };
  const auto = useId();
  const inputId = id ?? auto;
  const box = disabled
    ? 'border border-border-default bg-bg-disabled'
    : error
      ? 'border border-border-error bg-bg-page shadow-[inset_0_0_0_1px_var(--color-border-error)]'
      : 'border border-border-strong bg-bg-page hov:border-text-default hov:bg-bg-subtle foc-within:focus-inset';
  return (
    <div className={cn('flex w-full flex-col gap-1', className)}>
      <div data-preview-state={previewState} className={cn('flex h-[var(--size-control-lg)] items-center gap-2 rounded-sm px-3', box)}>
        <Icon name="search" className={disabled ? 'text-icon-disabled' : 'text-icon-muted'} />
        <input
          id={inputId}
          type="search"
          aria-label={label}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${inputId}-error` : undefined}
          disabled={disabled}
          value={current}
          placeholder={placeholder}
          onChange={(e) => set(e.target.value)}
          className="type-body min-w-0 flex-1 bg-transparent text-text-default outline-none placeholder:text-text-muted disabled:text-text-disabled disabled:placeholder:text-text-disabled [&::-webkit-search-cancel-button]:hidden"
          {...rest}
        />
        {loading ? (
          <Spinner label="Recherche en cours" />
        ) : (
          current && !disabled && (
            <button type="button" aria-label="Effacer la recherche" onClick={() => set('')} className="flex rounded-sm text-icon-default outline-none foc:focus-ring">
              <Icon name="close" />
            </button>
          )
        )}
      </div>
      {error && <p id={`${inputId}-error`} role="alert" className="type-body-sm text-text-error">{error}</p>}
    </div>
  );
}
