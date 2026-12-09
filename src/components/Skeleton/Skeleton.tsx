import { cn } from '../../lib/cn';

export type SkeletonType = 'card' | 'text';
export interface SkeletonProps { type?: SkeletonType; className?: string }

const bar = 'rounded-sm bg-bg-muted';

/** Loading placeholder shaped like a property card or a block of text. */
export function Skeleton({ type = 'card', className }: SkeletonProps) {
  return (
    <div aria-busy="true" aria-live="polite" aria-label="Chargement du contenu" className={cn('flex w-full animate-pulse flex-col gap-3', className)}>
      {type === 'card' ? (
        <>
          <div className={cn(bar, 'h-56 w-full')} />
          <div className={cn(bar, 'h-6 w-2/5')} />
          <div className={cn(bar, 'h-4 w-5/6')} />
          <div className={cn(bar, 'h-4 w-3/5')} />
        </>
      ) : (
        <>
          <div className={cn(bar, 'h-4 w-full')} />
          <div className={cn(bar, 'h-4 w-full')} />
          <div className={cn(bar, 'h-4 w-2/3')} />
        </>
      )}
    </div>
  );
}
