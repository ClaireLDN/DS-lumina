import type { ReactNode } from 'react';
import { Icon, type IconName } from '../Icon/Icon';
import { cn } from '../../lib/cn';
import { Button } from '../Button/Button';

export interface EmptyStateProps {
  icon?: IconName;
  title: string;
  message?: string;
  /** Action label (e.g. "Modifier la recherche"). Ignored if `action` is provided. */
  actionLabel?: string;
  onAction?: () => void;
  /** Custom action node. */
  action?: ReactNode;
  className?: string;
}

/** No results, no favourites, no alerts: a title, one helper sentence and an action to recover. */
export function EmptyState({ icon = 'search', title, message, actionLabel, onAction, action, className }: EmptyStateProps) {
  return (
    <div className={cn('flex w-full flex-col items-center gap-4 rounded-lg bg-bg-subtle p-8 text-center', className)}>
      <Icon name={icon} className="text-icon-muted" />
      <h2 className="type-h3 text-text-default">{title}</h2>
      {message && <p className="type-body text-text-muted">{message}</p>}
      {action ?? (actionLabel && <Button size="lg" onClick={onAction}>{actionLabel}</Button>)}
    </div>
  );
}
