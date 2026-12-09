import { cn } from '../../lib/cn';

export interface FooterProps { device?: 'desktop' | 'mobile'; className?: string }

const columns = [
  { title: 'Acheter', links: ['Appartements', 'Maisons', 'Programmes neufs'] },
  { title: 'Louer', links: ['Appartements', 'Maisons', 'Colocations'] },
  { title: 'À propos', links: ['Qui sommes-nous', 'Contact', 'Aide'] },
];
const legal = ['Mentions légales', 'Confidentialité', 'Gestion des cookies', 'Accessibilité'];
const link = 'type-body-sm rounded-sm text-text-inverse underline-offset-4 outline-none hover:underline focus-visible:focus-ring';

export function Footer({ device = 'desktop', className }: FooterProps) {
  const mobile = device === 'mobile';
  return (
    <footer className={cn('flex flex-col items-center gap-8 bg-bg-inverse py-12', mobile ? 'px-4' : 'px-20', className)}>
      <div className={cn('flex gap-20', mobile && 'flex-col gap-6')}>
        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title} className="flex flex-col gap-3">
            <h2 className="type-title text-text-inverse">{c.title}</h2>
            {c.links.map((l) => <a key={l} href="#" className={link}>{l}</a>)}
          </nav>
        ))}
      </div>
      <div className={cn('type-caption flex items-center gap-6 text-text-inverse', mobile && 'flex-col gap-2')}>
        <span>© 2026</span>
        {legal.map((l) => <a key={l} href="#" className="rounded-sm underline-offset-4 outline-none hover:underline focus-visible:focus-ring">{l}</a>)}
      </div>
    </footer>
  );
}
