import type { Meta, StoryObj } from '@storybook/react-vite';
import { Skeleton } from './Skeleton';

const meta: Meta<typeof Skeleton> = { title: 'Navigation et retours/Skeleton', component: Skeleton, tags: ['autodocs'], parameters: { layout: 'padded' }, args: { type: 'card' }, argTypes: { type: { control: 'inline-radio', options: ['card', 'text'] } } };
export default meta;
type Story = StoryObj<typeof Skeleton>;

export const Playground: Story = { render: (a) => <div className="w-96"><Skeleton {...a} /></div> };
export const Both: Story = { render: () => <div className="flex w-96 flex-col gap-8"><Skeleton type="card" /><Skeleton type="text" /></div> };
