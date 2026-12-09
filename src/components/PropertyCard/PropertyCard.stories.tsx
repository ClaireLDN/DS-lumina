import type { Meta, StoryObj } from '@storybook/react-vite';
import { PropertyCard } from './PropertyCard';
import { StateGrid } from '../../lib/StateGrid';

const base = { price: '450 000 €', title: 'Appartement avec balcon', location: 'Chartrons, Bordeaux (33000)', rooms: '3 pièces', bedrooms: '2 ch.', surface: '72 m²', dpe: 'C', ges: 'B', status: 'Nouveau' } as const;
const meta: Meta<typeof PropertyCard> = { title: 'Immobilier/Property card', component: PropertyCard, tags: ['autodocs'], parameters: { layout: 'padded' }, args: base, argTypes: { layout: { control: 'inline-radio', options: ['vertical', 'horizontal'] } } };
export default meta;
type Story = StoryObj<typeof PropertyCard>;

export const Playground: Story = {};
export const AllVariantsAndStates: Story = {
  render: () => (
    <StateGrid
      cols={['Default', 'Hover', 'Focus']}
      rows={['vertical', 'horizontal']}
      cell={(r, c) => <PropertyCard {...base} layout={r as 'vertical'} previewState={c === 'Hover' ? 'hover' : c === 'Focus' ? 'focus' : undefined} />}
    />
  ),
};
export const WithoutStatus: Story = { args: { status: undefined, favorite: true } };
