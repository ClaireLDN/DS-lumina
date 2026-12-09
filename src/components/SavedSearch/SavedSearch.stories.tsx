import type { Meta, StoryObj } from '@storybook/react-vite';
import { SavedSearch } from './SavedSearch';

const meta: Meta<typeof SavedSearch> = { title: 'Immobilier/Saved search', component: SavedSearch, tags: ['autodocs'], parameters: { layout: 'padded' }, args: { title: 'Appartement à Bordeaux', criteria: 'Achat · 3 pièces et + · Moins de 450 000 €', badge: '12 nouvelles annonces', alerts: true } };
export default meta;
type Story = StoryObj<typeof SavedSearch>;

export const AlertsOn: Story = {};
export const AlertsOff: Story = { args: { alerts: false } };
