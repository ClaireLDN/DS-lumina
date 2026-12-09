import { Fragment } from 'react';
import { Icon } from '../Icon/Icon';
import { cn } from '../../lib/cn';

export interface Crumb { label: string; href?: string }

export interface BreadcrumbProps { items: Crumb[]; className?: string }

/** Position in the site. The last item is the current page and is not a link. */
export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <nav aria-label="Fil d’Ariane" className={className}>
      <ol className="type-body-sm flex flex-wrap items-center gap-1">
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <Fragment key={c.label + i}>
              <li className={cn(last ? 'text-text-muted' : 'text-text-primary')}>
                {last || !c.href ? <span aria-current={last ? 'page' : undefined}>{c.label}</span> : <a href={c.href} className="rounded-sm outline-none hover:underline focus-visible:focus-ring">{c.label}</a>}
              </li>
              {!last && <li aria-hidden className="flex text-icon-muted"><Icon name="chevron_right" size="sm" /></li>}
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
