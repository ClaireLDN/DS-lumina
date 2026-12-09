import { Icon } from '../Icon/Icon';
import { cn } from '../../lib/cn';

export type AvatarSize = 'sm' | 'md' | 'lg';
export interface AvatarProps { initials?: string; size?: AvatarSize; className?: string }

const sizes: Record<AvatarSize, string> = { sm: 'size-8 type-label', md: 'size-10 type-label', lg: 'size-16 type-title' };

/** Person or agent. Shows initials, or a person icon when no initials are given. Decorative: put the name next to it. */
export function Avatar({ initials, size = 'sm', className }: AvatarProps) {
  return (
    <span aria-hidden className={cn('inline-flex shrink-0 items-center justify-center rounded-full bg-bg-primary-subtle text-text-default', sizes[size], className)}>
      {initials ? initials : <Icon name="person" size={size === 'lg' ? 'lg' : 'md'} />}
    </span>
  );
}
