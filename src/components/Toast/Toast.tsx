import { Icon, type IconName } from '../Icon/Icon';
import { cn } from '../../lib/cn';

export interface ToastProps {
  message: string;
  icon?: IconName;
  /** Optional action (e.g. "Annuler"). */
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

/** Short-lived confirmation. Dismiss it from the parent after a few seconds; never put a critical action in it. */
export function Toast({ message, icon = 'check_circle', actionLabel, onAction, className }: ToastProps) {
  return (
    <div role="status" className={cn('flex items-center gap-3 rounded-md bg-bg-inverse px-4 py-3 text-text-inverse shadow-md', className)}>
      <Icon name={icon} />
      <p className="type-body-sm flex-1">{message}</p>
      {actionLabel && (
        <button type="button" onClick={onAction} className="type-label rounded-sm underline outline-none focus-visible:focus-ring">
          {actionLabel}
        </button>
      )}
    </div>
  );
}
