import type { Meta, StoryObj } from '@storybook/react-vite';
import { Breadcrumb } from './Breadcrumb';

const items = [{ label: 'Accueil', href: '#' }, { label: 'Acheter', href: '#' }, { label: 'Bordeaux', href: '#' }, { label: 'Appartement 3 pièces' }];
const meta: Meta<typeof Breadcrumb> = { title: 'Navigation et retours/Breadcrumb', component: Breadcrumb, tags: ['autodocs'], args: { items } };
export default meta;
type Story = StoryObj<typeof Breadcrumb>;

export const Playground: Story = {};
