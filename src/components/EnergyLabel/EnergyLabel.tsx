import { cn } from '../../lib/cn';
import { energyStyles, type EnergyClass, type EnergyType } from '../EnergyBadge/EnergyBadge';

const classes: EnergyClass[] = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
const widths = ['w-24', 'w-[120px]', 'w-36', 'w-[168px]', 'w-48', 'w-[216px]', 'w-60'];

export interface EnergyLabelProps { type?: EnergyType; classe: EnergyClass; className?: string }

/** Full DPE or GES scale A→G with the property's class enlarged and outlined. */
export function EnergyLabel({ type = 'DPE', classe, className }: EnergyLabelProps) {
  const title = type === 'DPE' ? 'Consommation d’énergie' : 'Émissions de gaz à effet de serre';
  return (
    <figure className={cn('flex flex-col gap-0.5', className)} aria-label={`${title} : classe ${classe}`}>
      <figcaption className="type-label text-text-default">{title}</figcaption>
      {classes.map((c, i) => {
        const on = c === classe;
        return (
          <div key={c} aria-current={on ? 'true' : undefined} className={cn('flex items-center px-2', widths[i], energyStyles[type][c], on ? 'type-title h-8 outline outline-2 -outline-offset-2 outline-[var(--neutral-0)]' : 'type-caption h-5')}>
            {c}
          </div>
        );
      })}
    </figure>
  );
}
