import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from './Checkbox';
import { StateGrid } from '../../lib/StateGrid';

const meta: Meta<typeof Checkbox> = { title: 'Controls/Checkbox', component: Checkbox, tags: ['autodocs'], args: { label: 'Avec balcon' } };
export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Playground: Story = {};
export const AllStates: Story = {
  render: () => (
    <StateGrid
      cols={['Default', 'Focus', 'Disabled']}
      rows={['Unchecked', 'Checked']}
      cell={(r, c) => <Checkbox label="Avec balcon" key={r + c} defaultChecked={r === 'Checked'} disabled={c === 'Disabled'} previewState={c === 'Focus' ? 'focus' : undefined} />}
    />
  ),
};
