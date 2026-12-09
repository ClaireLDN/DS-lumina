import { Icon } from '../Icon/Icon';
import { Button } from '../Button/Button';
import { Logo } from '../Logo/Logo';
import { cn } from '../../lib/cn';

export interface HeaderProps {
  device?: 'desktop' | 'mobile';
  links?: { label: string; href: string }[];
  className?: string;
}

const defaultLinks = ['Acheter', 'Louer', 'Estimer', 'Conseils'].map((label) => ({ label, href: '#' }));
const iconBtn = 'flex size-10 items-center justify-center rounded-full text-icon-default outline-none hover:bg-bg-subtle focus-visible:focus-ring';

/** Site header. `device` mirrors the Figma prop; in production switch with responsive classes. */
export function Header({ device = 'desktop', links = defaultLinks, className }: HeaderProps) {
  const mobile = device === 'mobile';
  return (
    <header className={cn('flex items-center justify-between border-b border-border-default bg-bg-page', mobile ? 'h-16 px-4' : 'h-20 px-20', className)}>
      <a href="#" aria-label="MONIMMO, accueil" className="rounded-sm outline-none focus-visible:focus-ring"><Logo /></a>
      {mobile ? (
        <button type="button" aria-label="Ouvrir le menu" className={iconBtn}><Icon name="menu" /></button>
      ) : (
        <>
          <nav aria-label="Navigation principale">
            <ul className="flex items-center gap-8">
              {links.map((l) => (
                <li key={l.label}><a href={l.href} className="type-label-lg rounded-sm text-text-default outline-none hover:text-text-primary focus-visible:focus-ring">{l.label}</a></li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-4">
            <button type="button" aria-label="Favoris" className={iconBtn}><Icon name="favorite" /></button>
            <button type="button" aria-label="Notifications" className={iconBtn}><Icon name="notifications" /></button>
            <Button>Se connecter</Button>
          </div>
        </>
      )}
    </header>
  );
}
