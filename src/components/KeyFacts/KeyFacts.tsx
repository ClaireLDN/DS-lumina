import { Icon } from '../Icon/Icon';
import { cn } from '../../lib/cn';

export interface KeyFactsProps { rooms?: string; bedrooms?: string; surface?: string; className?: string }

/** Rooms, bedrooms and surface in one line. */
export function KeyFacts({ rooms = '3 pièces', bedrooms = '2 ch.', surface = '72 m²', className }: KeyFactsProps) {
  const items = [{ icon: 'door_front', v: rooms }, { icon: 'bed', v: bedrooms }, { icon: 'square_foot', v: surface }] as const;
  return (
    <ul className={cn('type-body-sm flex flex-wrap items-center gap-4 text-text-default', className)}>
      {items.filter((i) => i.v).map((i) => (
        <li key={i.icon} className="flex items-center gap-1"><Icon name={i.icon} size="md" className="text-icon-default" />{i.v}</li>
      ))}
    </ul>
  );
}
