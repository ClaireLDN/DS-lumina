import { useState } from 'react';
import { Icon } from '../Icon/Icon';
import { cn } from '../../lib/cn';

export interface PaginationProps {
  pageCount: number;
  page?: number;
  defaultPage?: number;
  onChange?: (page: number) => void;
  className?: string;
}

const pagesFor = (page: number, last: number): Array<number | 'gap'> => {
  if (last <= 7) return Array.from({ length: last }, (_, i) => i + 1);
  if (page <= 3) return [1, 2, 3, 'gap', last];
  if (page >= last - 2) return [1, 'gap', last - 2, last - 1, last];
  return [1, 'gap', page - 1, page, page + 1, 'gap', last];
};

const box = 'type-label flex size-10 items-center justify-center rounded-sm border border-border-default outline-none';

/** Results pagination: previous, pages, ellipsis, next. */
export function Pagination({ pageCount, page, defaultPage = 1, onChange, className }: PaginationProps) {
  const [inner, setInner] = useState(defaultPage);
  const current = page ?? inner;
  const go = (p: number) => { if (p < 1 || p > pageCount || p === current) return; setInner(p); onChange?.(p); };
  return (
    <nav aria-label="Pagination" className={className}>
      <ul className="flex items-center gap-2">
        <li>
          <button type="button" aria-label="Page précédente" disabled={current === 1} onClick={() => go(current - 1)} className={cn(box, 'cursor-pointer text-icon-default hover:bg-bg-subtle focus-visible:focus-ring disabled:cursor-not-allowed disabled:text-icon-disabled disabled:hover:bg-transparent')}>
            <Icon name="chevron_left" />
          </button>
        </li>
        {pagesFor(current, pageCount).map((p, i) => (
          <li key={p === 'gap' ? `gap-${i}` : p}>
            {p === 'gap' ? (
              <span aria-hidden className={cn(box, 'text-text-default')}>…</span>
            ) : (
              <button type="button" aria-label={`Page ${p}`} aria-current={p === current ? 'page' : undefined} onClick={() => go(p)} className={cn(box, 'cursor-pointer focus-visible:focus-ring', p === current ? 'border-transparent bg-bg-primary text-text-on-color' : 'text-text-default hover:bg-bg-subtle')}>
                {p}
              </button>
            )}
          </li>
        ))}
        <li>
          <button type="button" aria-label="Page suivante" disabled={current === pageCount} onClick={() => go(current + 1)} className={cn(box, 'cursor-pointer text-icon-default hover:bg-bg-subtle focus-visible:focus-ring disabled:cursor-not-allowed disabled:text-icon-disabled disabled:hover:bg-transparent')}>
            <Icon name="chevron_right" />
          </button>
        </li>
      </ul>
    </nav>
  );
}
