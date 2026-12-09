import type { Meta, StoryObj } from '@storybook/react-vite';
import { FilterPanel } from './FilterPanel';

const meta: Meta<typeof FilterPanel> = { title: 'Immobilier/Filter panel', component: FilterPanel, tags: ['autodocs'], parameters: { layout: 'padded' } };
export default meta;
type Story = StoryObj<typeof FilterPanel>;

export const Playground: Story = {};
