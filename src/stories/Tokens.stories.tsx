import type { Meta, StoryObj } from '@storybook/react-vite';
import tokens from '../../tokens/tokens.json';

type Leaf = { $value: string; $extensions: { css: string } };
const leaves = (o: any, path: string[] = []): [string, Leaf][] =>
  o && o.$value !== undefined ? [[path.join('/'), o]] : Object.entries(o).filter(([k]) => !k.startsWith('$')).flatMap(([k, v]) => leaves(v, [...path, k]));

const Swatches = ({ group }: { group: 'color' | 'energy' }) => (
  <div className="grid grid-cols-[repeat(auto-fill,minmax(160px,1fr))] gap-4 p-6 w-[960px]">
    {leaves((tokens as any)[group]).map(([name, t]) => (
      <div key={name} className="type-caption">
        <div className="h-12 rounded-md border border-border-subtle" style={{ background: `var(${t.$extensions.css})` }} />
        <div className="type-label mt-2">{name}</div>
        <div className="text-text-muted">{t.$extensions.css}</div>
      </div>
    ))}
  </div>
);

const styles: [string, string][] = [
  ['display', 'type-display'], ['h1', 'type-h1'], ['h2', 'type-h2'], ['h3', 'type-h3'], ['title', 'type-title'],
  ['body-lg', 'type-body-lg'], ['body', 'type-body'], ['body-strong', 'type-body-strong'], ['body-sm', 'type-body-sm'],
  ['label-lg', 'type-label-lg'], ['label', 'type-label'], ['caption', 'type-caption'], ['price-lg', 'type-price-lg'], ['price', 'type-price'],
];

const Type = () => (
  <div className="p-6 space-y-4 w-[960px]">
    {styles.map(([name, cls]) => (
      <div key={name} className="flex items-baseline gap-6 border-b border-border-subtle pb-3">
        <span className="type-caption text-text-muted w-28 shrink-0">{cls}</span>
        <span className={cls}>Appartement avec balcon – 450 000 €</span>
      </div>
    ))}
  </div>
);

const meta: Meta = { title: 'Foundations/Tokens', parameters: { layout: 'fullscreen' } };
export default meta;
export const SemanticColors: StoryObj = { render: () => <Swatches group="color" /> };
export const EnergyColors: StoryObj = { render: () => <Swatches group="energy" /> };
export const Typography: StoryObj = { render: () => <Type /> };
