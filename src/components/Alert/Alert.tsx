import type { ReactNode } from 'react';
import { Icon, type IconName } from '../Icon/Icon';
import { cn } from '../../lib/cn';

export type AlertTone = 'info' | 'success' | 'warning' | 'error';

export interface AlertProps {
  tone?: AlertTone;
  title: string;
  children?: ReactNode;
  /** Shows a close button when provided. */
  onClose?: () => void;
  className?: string;
}

const tones: Record<AlertTone, { box: string; text: string; icon: IconName }> = {
  info: { box: 'bg-bg-primary-faint', text: 'text-text-primary', icon: 'info' },
  success: { box: 'bg-bg-success-subtle', text: 'text-text-success', icon: 'check_circle' },
  warning: { box: 'bg-bg-warning-subtle', text: 'text-text-warning', icon: 'warning' },
  error: { box: 'bg-bg-error-subtle', text: 'text-text-error', icon: 'error' },
};

/** Inline message. Errors and warnings are announced immediately (role="alert"); info and success politely (role="status"). */
export function Alert({ tone = 'info', title, children, onClose, className }: AlertProps) {
  const t = tones[tone];
  return (
    <div role={tone === 'error' || tone === 'warning' ? 'alert' : 'status'} className={cn('flex items-start gap-3 rounded-md p-3', t.box, className)}>
      <Icon name={t.icon} className={t.text} />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className={cn('type-label-lg', t.text)}>{title}</p>
        {children && <p className="type-body-sm text-text-default">{children}</p>}
      </div>
      {onClose && (
        <button type="button" aria-label="Fermer" onClick={onClose} className="flex rounded-sm text-icon-default outline-none focus-visible:focus-ring">
          <Icon name="close" />
        </button>
      )}
    </div>
  );
}
