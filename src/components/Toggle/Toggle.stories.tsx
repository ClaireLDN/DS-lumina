import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toggle } from './Toggle';
import { StateGrid } from '../../lib/StateGrid';

const meta: Meta<typeof Toggle> = { title: 'Controls/Toggle', component: Toggle, tags: ['autodocs'], args: { label: 'Alertes par e-mail' } };
export default meta;
type Story = StoryObj<typeof Toggle>;

export const Playground: Story = {};
export const AllStates: Story = {
  render: () => (
    <StateGrid
      cols={['Default', 'Focus', 'Disabled']}
      rows={['Off', 'On']}
      cell={(r, c) => <Toggle label="Alertes par e-mail" key={r + c} defaultChecked={r === 'On'} disabled={c === 'Disabled'} previewState={c === 'Focus' ? 'focus' : undefined} />}
    />
  ),
};
