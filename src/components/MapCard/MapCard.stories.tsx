import type { Meta, StoryObj } from '@storybook/react-vite';
import { MapCard } from './MapCard';

const meta: Meta<typeof MapCard> = { title: 'Immobilier/Map card', component: MapCard, tags: ['autodocs'], parameters: { layout: 'padded' }, args: { price: '450 000 €', title: 'Appartement avec balcon', details: '3 pièces · 72 m²' } };
export default meta;
type Story = StoryObj<typeof MapCard>;

export const Playground: Story = {};
