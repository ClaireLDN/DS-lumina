import { useId, type ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import { cn } from '../../lib/cn';

export interface BottomSheetProps {
  title: string;
  children?: ReactNode;
  /** Footer action (usually a primary Button). */
  action?: ReactNode;
  onClose?: () => void;
  className?: string;
}

/** Mobile sheet anchored at the bottom (sort, filters). Position it with your own overlay container. */
export function BottomSheet({ title, children, action, onClose, className }: BottomSheetProps) {
  const id = useId();
  return (
    <section role="dialog" aria-labelledby={id} className={cn('flex w-full flex-col items-stretch gap-4 rounded-t-xl bg-bg-page p-6 shadow-lg', className)}>
      <span aria-hidden className="mx-auto h-1 w-10 rounded-sm bg-border-strong" />
      <div className="flex items-center gap-3">
        <h2 id={id} className="type-h3 flex-1 text-text-default">{title}</h2>
        <button type="button" aria-label="Fermer" onClick={onClose} className="flex rounded-sm text-icon-default outline-none focus-visible:focus-ring"><Icon name="close" /></button>
      </div>
      {children}
      {action}
    </section>
  );
}
