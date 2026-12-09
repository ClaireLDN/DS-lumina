import { cn } from '../../lib/cn';

export interface PriceBlockProps {
  type?: 'vente' | 'location';
  price: string;
  /** Second line: price per m² and fees (sale) or charges and deposit (rental). */
  detail?: string;
  className?: string;
}

/** Main price of a listing. Rentals add a "/mois" suffix. */
export function PriceBlock({ type = 'vente', price, detail, className }: PriceBlockProps) {
  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <p className="flex items-baseline gap-2">
        <span className="type-price-lg text-text-default">{price}</span>
        {type === 'location' && <span className="type-body text-text-muted">/mois</span>}
      </p>
      {detail && <p className="type-body-sm text-text-muted">{detail}</p>}
    </div>
  );
}
