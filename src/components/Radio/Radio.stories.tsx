import type { Meta, StoryObj } from '@storybook/react-vite';
import { Radio } from './Radio';
import { StateGrid } from '../../lib/StateGrid';

const meta: Meta<typeof Radio> = { title: 'Controls/Radio', component: Radio, tags: ['autodocs'], args: { label: 'Appartement', name: 'type' } };
export default meta;
type Story = StoryObj<typeof Radio>;

export const Playground: Story = {};
export const Group: Story = {
  render: () => (
    <fieldset className="flex flex-col">
      <legend className="type-label mb-1">Type de bien</legend>
      <Radio name="bien" label="Appartement" defaultChecked />
      <Radio name="bien" label="Maison" />
      <Radio name="bien" label="Terrain" />
    </fieldset>
  ),
};
export const AllStates: Story = {
  render: () => (
    <StateGrid
      cols={['Default', 'Focus', 'Disabled']}
      rows={['Unchecked', 'Checked']}
      cell={(r, c) => <Radio label="Appartement" name={r + c} key={r + c} defaultChecked={r === 'Checked'} disabled={c === 'Disabled'} previewState={c === 'Focus' ? 'focus' : undefined} />}
    />
  ),
};
