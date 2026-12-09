import { cn, type PreviewState } from '../../lib/cn';

export type MapPinState = 'default' | 'selected' | 'viewed';
export interface MapPinProps {
  price: string;
  state?: MapPinState;
  previewState?: PreviewState;
  onClick?: () => void;
  className?: string;
}

const states: Record<MapPinState, string> = {
  default: 'bg-bg-page text-text-default border border-border-strong hov:bg-bg-inverse hov:text-text-inverse hov:border-transparent',
  selected: 'bg-bg-primary text-text-on-color border border-transparent',
  viewed: 'bg-bg-muted text-text-muted border border-transparent hov:bg-bg-inverse hov:text-text-inverse',
};

/** Price marker on the map. "Viewed" greys out listings already opened. */
export function MapPin({ price, state = 'default', previewState, onClick, className }: MapPinProps) {
  return (
    <button type="button" aria-pressed={state === 'selected'} data-preview-state={previewState} onClick={onClick} className={cn('type-label cursor-pointer rounded-full px-3 py-2 shadow-md outline-none foc:focus-ring', states[state], className)}>
      {price}
    </button>
  );
}
