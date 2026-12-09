import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar } from './Avatar';
import { StateGrid } from '../../lib/StateGrid';

const meta: Meta<typeof Avatar> = { title: 'Immobilier/Avatar', component: Avatar, tags: ['autodocs'], args: { initials: 'CM', size: 'md' }, argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } } };
export default meta;
type Story = StoryObj<typeof Avatar>;

export const Playground: Story = {};
export const AllVariants: Story = {
  render: () => <StateGrid cols={['sm', 'md', 'lg']} rows={['Initiales', 'Icône']} cell={(r, c) => <Avatar size={c as 'sm'} initials={r === 'Initiales' ? 'CM' : undefined} />} />,
};
