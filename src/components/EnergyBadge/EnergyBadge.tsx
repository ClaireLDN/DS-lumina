import { cn } from '../../lib/cn';

export type EnergyClass = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G';
export type EnergyType = 'DPE' | 'GES';

/** Background + text classes per class. Full class names so Tailwind can detect them. */
export const energyStyles: Record<EnergyType, Record<EnergyClass, string>> = {
  DPE: {
    A: 'bg-energy-dpe-a text-[var(--neutral-0)]', B: 'bg-energy-dpe-b text-[var(--neutral-0)]', C: 'bg-energy-dpe-c text-[var(--neutral-0)]',
    D: 'bg-energy-dpe-d text-[var(--neutral-0)]', E: 'bg-energy-dpe-e text-[var(--neutral-0)]', F: 'bg-energy-dpe-f text-[var(--neutral-0)]', G: 'bg-energy-dpe-g text-text-on-color',
  },
  GES: {
    A: 'bg-energy-ges-a text-[var(--neutral-0)]', B: 'bg-energy-ges-b text-[var(--neutral-0)]', C: 'bg-energy-ges-c text-[var(--neutral-0)]',
    D: 'bg-energy-ges-d text-text-on-color', E: 'bg-energy-ges-e text-text-on-color', F: 'bg-energy-ges-f text-text-on-color', G: 'bg-energy-ges-g text-text-on-color',
  },
};

export interface EnergyBadgeProps { type?: EnergyType; classe: EnergyClass; className?: string }

/** Compact energy class (DPE or GES). The letter is always written out: colour is never the only signal. */
export function EnergyBadge({ type = 'DPE', classe, className }: EnergyBadgeProps) {
  return <span className={cn('type-label inline-flex items-center rounded-sm px-2 py-1', energyStyles[type][classe], className)}>{type} {classe}</span>;
}
