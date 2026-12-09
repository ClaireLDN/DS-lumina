import { Icon } from '../Icon/Icon';
import { cn } from '../../lib/cn';

export interface MapCardProps {
  price: string;
  title: string;
  details: string;
  href?: string;
  imageSrc?: string;
  onClose?: () => void;
  className?: string;
}

/** Preview opened from a map pin. */
export function MapCard({ price, title, details, href = '#', imageSrc, onClose, className }: MapCardProps) {
  return (
    <div className={cn('flex w-[358px] max-w-full items-start gap-3 rounded-md bg-bg-page p-2 shadow-md', className)}>
      <div className="flex size-28 shrink-0 items-center justify-center overflow-hidden rounded-sm bg-bg-muted">
        {imageSrc ? <img src={imageSrc} alt="" className="size-full object-cover" /> : <Icon name="house" className="text-icon-muted" />}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-center gap-2">
          <p className="type-title flex-1 text-text-default">{price}</p>
          <button type="button" aria-label="Fermer l’aperçu" onClick={onClose} className="flex rounded-sm text-icon-default outline-none focus-visible:focus-ring"><Icon name="close" /></button>
        </div>
        <p className="type-body-sm text-text-default">{title}</p>
        <p className="type-body-sm text-text-muted">{details}</p>
        <a href={href} className="type-label w-fit rounded-sm text-text-primary outline-none hover:underline focus-visible:focus-ring">Voir l’annonce</a>
      </div>
    </div>
  );
}
