import { cn } from '../../lib/cn';

export interface LogoProps {
  /** `lockup` = symbol + MONIMMO wordmark, `icon` = symbol only (favicon, app icon). */
  type?: 'lockup' | 'icon';
  /** `light` for light backgrounds, `dark` for dark backgrounds (draws its own dark plate, as in Figma). */
  theme?: 'light' | 'dark';
  className?: string;
}

/** MONIMMO logo: bold-stroke M monogram whose right leg is a key, plus the Manrope Bold wordmark. Mirrors the Figma component Logo. */
export function Logo({ type = 'lockup', theme = 'light', className }: LogoProps) {
  const dark = theme === 'dark';
  const icon = type === 'icon';
  return (
    <span
      role={icon ? 'img' : undefined}
      aria-label={icon ? 'MONIMMO' : undefined}
      className={cn('inline-flex items-center gap-2.5', dark && 'rounded-xl bg-bg-inverse p-3', className)}
    >
      <span aria-hidden="true" className={cn('relative block shrink-0 rounded-[25%]', icon ? 'size-12' : 'size-10', dark ? 'bg-bg-primary-subtle' : 'bg-bg-primary')}>
        <svg viewBox="0 0 24 24" fill="none" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" className="absolute left-[15%] top-[15%] size-[70%]">
          <path d="M4 19.5V6l6.6 7.5 4.8-5.2" className={dark ? 'stroke-bg-primary' : 'stroke-text-on-color'} />
          <circle cx="18" cy="6.2" r="2.7" className={dark ? 'stroke-text-tertiary' : 'stroke-bg-tertiary-subtle'} />
          <path d="M18 8.9V19.5M18 14.2H21.6M18 19.5H21.6" className={dark ? 'stroke-text-tertiary' : 'stroke-bg-tertiary-subtle'} />
        </svg>
      </span>
      {!icon && (
        <span className={cn('font-body text-2xl font-bold uppercase leading-none tracking-[0.1em]', dark ? 'text-text-inverse' : 'text-text-default')}>MONIMMO</span>
      )}
    </span>
  );
}
