import { Icon } from '../Icon/Icon';
import { IconButton } from '../IconButton/IconButton';
import { Badge } from '../Badge/Badge';
import { KeyFacts } from '../KeyFacts/KeyFacts';
import { EnergyBadge, type EnergyClass } from '../EnergyBadge/EnergyBadge';
import { cn, type PreviewState } from '../../lib/cn';

export interface PropertyCardProps {
  price: string;
  title: string;
  location: string;
  rooms?: string;
  bedrooms?: string;
  surface?: string;
  dpe?: EnergyClass;
  ges?: EnergyClass;
  /** Status label such as "Nouveau". Hidden when empty. */
  status?: string;
  imageSrc?: string;
  imageAlt?: string;
  favorite?: boolean;
  onFavorite?: () => void;
  href?: string;
  layout?: 'vertical' | 'horizontal';
  previewState?: PreviewState;
  className?: string;
}

/** Listing card. The whole card is one link (title); the favourite button sits above it. */
export function PropertyCard({ price, title, location, rooms, bedrooms, surface, dpe, ges, status, imageSrc, imageAlt = '', favorite, onFavorite, href = '#', layout = 'vertical', previewState, className }: PropertyCardProps) {
  const horizontal = layout === 'horizontal';
  return (
    <article data-preview-state={previewState} className={cn('group relative flex overflow-hidden rounded-lg border border-border-default bg-bg-page foc-within:border-2 foc-within:border-border-focus hov:shadow-md', horizontal ? 'w-[720px] max-w-full flex-row' : 'w-[358px] max-w-full flex-col', className)}>
      <div className={cn('relative flex shrink-0 items-center justify-center bg-bg-muted', horizontal ? 'w-[280px]' : 'h-56 w-full')}>
        {imageSrc ? <img src={imageSrc} alt={imageAlt} className="size-full object-cover" /> : <Icon name="house" size="lg" className="text-icon-muted" />}
        {status && <Badge tone="primary" className="absolute left-3 top-3">{status}</Badge>}
        <IconButton variant="secondary" aria-label={favorite ? 'Retirer des favoris' : 'Ajouter aux favoris'} aria-pressed={!!favorite} icon={favorite ? 'favorite_fill' : 'favorite'} onClick={onFavorite} className="absolute right-3 top-3 z-10" />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="type-price text-text-default">{price}</p>
        <h3 className="type-title text-text-default group-hov:text-text-primary">
          <a href={href} className="outline-none after:absolute after:inset-0 after:content-['']">{title}</a>
        </h3>
        <p className="type-body-sm text-text-muted">{location}</p>
        <KeyFacts rooms={rooms} bedrooms={bedrooms} surface={surface} />
        {(dpe || ges) && (
          <div className="flex items-center gap-2">
            {dpe && <EnergyBadge type="DPE" classe={dpe} />}
            {ges && <EnergyBadge type="GES" classe={ges} />}
          </div>
        )}
      </div>
    </article>
  );
}
