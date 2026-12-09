import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link } from './Link';
import { StateGrid } from '../../lib/StateGrid';

const meta: Meta<typeof Link> = { title: 'Controls/Link', component: Link, tags: ['autodocs'], args: { href: '#', children: 'Voir l’annonce' } };
export default meta;
type Story = StoryObj<typeof Link>;

export const Playground: Story = {};
export const AllStates: Story = {
  render: () => (
    <StateGrid cols={['Default', 'Hover', 'Focus']} rows={['']} cell={(_, c) => <Link href="#" previewState={c === 'Hover' ? 'hover' : c === 'Focus' ? 'focus' : undefined}>Voir l’annonce</Link>} />
  ),
};
