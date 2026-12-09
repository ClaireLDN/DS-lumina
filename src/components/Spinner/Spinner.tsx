import { cn } from '../../lib/cn';

export type SpinnerSize = 'sm' | 'md' | 'lg';
const sizes: Record<SpinnerSize, string> = { sm: 'size-5', md: 'size-8', lg: 'size-12' };

export interface SpinnerProps { size?: SpinnerSize; label?: string; className?: string }

/** Loading indicator. 20 / 32 / 48 px. */
export function Spinner({ size = 'sm', label = 'Chargement', className }: SpinnerProps) {
  return <span role="status" aria-label={label} className={cn('inline-block animate-spin rounded-full border-2 border-bg-primary border-t-transparent', sizes[size], className)} />;
}
