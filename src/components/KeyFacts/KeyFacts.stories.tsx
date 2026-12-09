import type { Meta, StoryObj } from '@storybook/react-vite';
import { KeyFacts } from './KeyFacts';

const meta: Meta<typeof KeyFacts> = { title: 'Immobilier/Key facts', component: KeyFacts, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof KeyFacts>;

export const Playground: Story = {};
