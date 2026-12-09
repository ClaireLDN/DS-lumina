import { Icon } from '../Icon/Icon';
import { cn } from '../../lib/cn';

export interface PhotoGalleryProps {
  device?: 'desktop' | 'mobile';
  /** Image URLs. Empty slots show a placeholder. */
  photos?: string[];
  totalCount?: number;
  onShowAll?: () => void;
  className?: string;
}

const Slot = ({ src, label, className }: { src?: string; label?: string; className?: string }) => (
  <div className={cn('relative flex items-center justify-center overflow-hidden bg-bg-muted', className)}>
    {src ? <img src={src} alt={label ?? ''} className="size-full object-cover" /> : <Icon name="house" className="text-icon-muted" />}
  </div>
);

/** Listing photos: one large + four small on desktop, a single image with a counter on mobile. */
export function PhotoGallery({ device = 'desktop', photos = [], totalCount = 12, onShowAll, className }: PhotoGalleryProps) {
  if (device === 'mobile') {
    return (
      <div className={cn('relative h-[292px] w-full', className)}>
        <Slot src={photos[0]} label="Photo 1" className="size-full" />
        <span className="type-caption absolute bottom-3 right-3 rounded-full bg-bg-inverse px-3 py-1 text-text-inverse">1/{totalCount}</span>
      </div>
    );
  }
  return (
    <div className={cn('relative grid h-[480px] w-full grid-cols-[2fr_1fr_1fr] gap-2 overflow-hidden rounded-lg', className)}>
      <Slot src={photos[0]} label="Photo principale" />
      <div className="grid grid-rows-2 gap-2"><Slot src={photos[1]} label="Photo 2" /><Slot src={photos[2]} label="Photo 3" /></div>
      <div className="grid grid-rows-2 gap-2"><Slot src={photos[3]} label="Photo 4" /><Slot src={photos[4]} label="Photo 5" /></div>
      <button type="button" onClick={onShowAll} className="type-label absolute bottom-4 right-4 flex cursor-pointer items-center gap-2 rounded-sm border border-border-strong bg-bg-page px-4 py-2 text-text-default outline-none hover:bg-bg-subtle focus-visible:focus-ring">
        <Icon name="view_list" size="md" />Voir les {totalCount} photos
      </button>
    </div>
  );
}
