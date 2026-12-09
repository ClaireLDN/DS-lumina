import { useState } from 'react';
import { Icon } from '../Icon/Icon';
import { Badge } from '../Badge/Badge';
import { Toggle } from '../Toggle/Toggle';
import { cn } from '../../lib/cn';

export interface SavedSearchProps {
  title: string;
  criteria: string;
  /** Badge text, e.g. "12 nouvelles annonces". */
  badge?: string;
  alerts?: boolean;
  onAlertsChange?: (on: boolean) => void;
  onDelete?: () => void;
  className?: string;
}

export function SavedSearch({ title, criteria, badge, alerts = true, onAlertsChange, onDelete, className }: SavedSearchProps) {
  const [on, setOn] = useState(alerts);
  return (
    <div className={cn('flex w-[358px] max-w-full flex-col gap-2 rounded-md border border-border-default bg-bg-page p-4', className)}>
      <div className="flex items-center gap-2">
        <h3 className="type-title flex-1 text-text-default">{title}</h3>
        <button type="button" aria-label={`Supprimer la recherche ${title}`} onClick={onDelete} className="flex rounded-sm text-icon-default outline-none focus-visible:focus-ring"><Icon name="close" /></button>
      </div>
      <p className="type-body-sm text-text-muted">{criteria}</p>
      {badge && <Badge tone="primary" className="w-fit">{badge}</Badge>}
      <Toggle label="Alertes e-mail" checked={on} onChange={(e) => { setOn(e.target.checked); onAlertsChange?.(e.target.checked); }} />
    </div>
  );
}
