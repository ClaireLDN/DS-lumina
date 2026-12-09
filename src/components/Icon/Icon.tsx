import type { SVGProps } from 'react';
import { icons, type IconName } from './icons';

export type IconSize = 'sm' | 'md' | 'lg';
const sizes: Record<IconSize, string> = { sm: 'var(--size-icon-sm)', md: 'var(--size-icon-md)', lg: 'var(--size-icon-lg)' };

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: IconName;
  /** sm 16, md 20, lg 24 (Figma size/icon-*). */
  size?: IconSize;
  /** Accessible name. Omit for decorative icons (they are hidden from screen readers). */
  title?: string;
}

export function Icon({ name, size = 'lg', title, className, ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 -960 960 960"
      width={sizes[size]}
      height={sizes[size]}
      fill="currentColor"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
      {...rest}
    >
      <path d={icons[name]} />
    </svg>
  );
}
export type { IconName };
