import type { Meta, StoryObj } from '@storybook/react-vite';
import { Chip } from './Chip';
import { StateGrid } from '../../lib/StateGrid';

const meta: Meta<typeof Chip> = { title: 'Controls/Chip', component: Chip, tags: ['autodocs'], args: { children: '3 pièces' } };
export default meta;
type Story = StoryObj<typeof Chip>;

export const Playground: Story = {};
export const Removable: Story = { args: { selected: true, showClose: true, children: 'Moins de 450 000 €' } };
export const AllStates: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <StateGrid
      cols={['Default', 'Hover', 'Focus', 'Disabled']}
      rows={['Not selected', 'Selected']}
      cell={(r, c) => <Chip selected={r === 'Selected'} disabled={c === 'Disabled'} previewState={c === 'Hover' ? 'hover' : c === 'Focus' ? 'focus' : undefined}>3 pièces</Chip>}
    />
  ),
};
