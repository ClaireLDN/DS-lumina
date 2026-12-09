import { Icon, type IconName } from '../Icon/Icon';
import { cn } from '../../lib/cn';

export type BottomBarTab = 'accueil' | 'recherche' | 'favoris' | 'compte';
export interface BottomBarProps { active?: BottomBarTab; onChange?: (tab: BottomBarTab) => void; className?: string }

const items: { id: BottomBarTab; label: string; icon: IconName; iconActive: IconName }[] = [
  { id: 'accueil', label: 'Accueil', icon: 'home', iconActive: 'home_fill' },
  { id: 'recherche', label: 'Recherche', icon: 'search', iconActive: 'search' },
  { id: 'favoris', label: 'Favoris', icon: 'favorite', iconActive: 'favorite_fill' },
  { id: 'compte', label: 'Compte', icon: 'person', iconActive: 'person' },
];

/** Mobile bottom navigation, 4 destinations. */
export function BottomBar({ active = 'accueil', onChange, className }: BottomBarProps) {
  return (
    <nav aria-label="Navigation mobile" className={cn('flex w-full items-center border-t border-border-default bg-bg-page p-2', className)}>
      {items.map((it) => {
        const on = it.id === active;
        return (
          <button key={it.id} type="button" aria-current={on ? 'page' : undefined} onClick={() => onChange?.(it.id)} className="flex flex-1 cursor-pointer flex-col items-center gap-1 rounded-sm outline-none focus-visible:focus-ring">
            <span className={cn('flex h-7 w-14 items-center justify-center rounded-full', on ? 'bg-bg-primary-subtle text-text-primary' : 'text-icon-default')}>
              <Icon name={on ? it.iconActive : it.icon} />
            </span>
            <span className={cn('type-caption', on ? 'text-text-primary' : 'text-text-default')}>{it.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
