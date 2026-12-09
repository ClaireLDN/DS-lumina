import type { AnchorHTMLAttributes } from 'react';
import { cn, type PreviewState } from '../../lib/cn';

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  previewState?: PreviewState;
}

/** Text link for secondary actions or light navigation. Use Button for a primary action. */
export function Link({ previewState, className, children, ...rest }: LinkProps) {
  return (
    <a
      data-preview-state={previewState}
      className={cn('type-label inline-flex rounded-sm border border-transparent text-text-primary outline-none hov:text-text-secondary foc:focus-inset', className)}
      {...rest}
    >
      {children}
    </a>
  );
}
