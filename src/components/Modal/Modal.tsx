import { useEffect, useId, useRef, type ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import { cn } from '../../lib/cn';

export interface ModalProps {
  open?: boolean;
  title: string;
  children?: ReactNode;
  /** Footer actions (buttons). */
  actions?: ReactNode;
  onClose?: () => void;
  /** Renders in place without overlay (documentation). */
  inline?: boolean;
  className?: string;
}

/** Dialog built on the native <dialog>: focus trap, Escape to close and inert background come for free. */
export function Modal({ open = true, title, children, actions, onClose, inline, className }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const d = ref.current;
    if (!d || inline) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open, inline]);
  const panel = (
    <>
      <div className="flex items-center gap-3">
        <h2 id={id} className="type-h3 flex-1 text-text-default">{title}</h2>
        <button type="button" aria-label="Fermer" onClick={onClose} className="flex rounded-sm text-icon-default outline-none focus-visible:focus-ring"><Icon name="close" /></button>
      </div>
      {children && <div className="type-body text-text-muted">{children}</div>}
      {actions && <div className="flex justify-end gap-3">{actions}</div>}
    </>
  );
  const box = 'flex w-[480px] max-w-full flex-col gap-4 rounded-lg bg-bg-page p-6 shadow-lg';
  if (inline) return <div role="dialog" aria-labelledby={id} className={cn(box, className)}>{panel}</div>;
  return (
    <dialog ref={ref} aria-labelledby={id} onClose={onClose} className={cn(box, 'm-auto backdrop:bg-bg-inverse/50', className)}>
      {open && panel}
    </dialog>
  );
}
