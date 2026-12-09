import type { Meta, StoryObj } from '@storybook/react-vite';
import { Spinner } from './Spinner';

const meta: Meta<typeof Spinner> = { title: 'Navigation et retours/Spinner', component: Spinner, tags: ['autodocs'], args: { size: 'sm' }, argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } } };
export default meta;
type Story = StoryObj<typeof Spinner>;

export const Playground: Story = {};
export const AllSizes: Story = { render: () => <div className="flex items-center gap-6"><Spinner size="sm" /><Spinner size="md" /><Spinner size="lg" /></div> };
