import type { Meta, StoryObj } from '@storybook/react-vite';
import { DropdownMenu, Select, SelectOption, type SelectOptionData } from './Select';
import { StateGrid } from '../../lib/StateGrid';

const options: SelectOptionData[] = [
  { value: 'appartement', label: 'Appartement' },
  { value: 'maison', label: 'Maison' },
  { value: 'terrain', label: 'Terrain' },
  { value: 'parking', label: 'Parking' },
  { value: 'local', label: 'Local commercial', disabled: true },
];

const meta: Meta<typeof Select> = { title: 'Controls/Select', component: Select, tags: ['autodocs'], parameters: { layout: 'padded' }, args: { label: 'Type de bien', options } };
export default meta;
type Story = StoryObj<typeof Select>;

export const Playground: Story = { render: (a) => <div className="h-72 w-80"><Select {...a} /></div> };
export const Open: Story = { render: (a) => <div className="h-72 w-80"><Select {...a} defaultOpen defaultValue="appartement" /></div> };
export const AllStates: Story = {
  render: (a) => (
    <div className="grid w-[1040px] grid-cols-3 gap-6">
      <Select {...a} />
      <Select {...a} previewState="hover" />
      <Select {...a} previewState="focus" />
      <Select {...a} defaultValue="appartement" />
      <Select {...a} defaultValue="appartement" error="Choisissez un type de bien" />
      <Select {...a} disabled />
    </div>
  ),
};
export const OptionStates: Story = {
  render: () => (
    <StateGrid
      cols={['Default', 'Hover', 'Focus', 'Selected', 'Disabled']}
      rows={['']}
      cell={(_, c) => (
        <ul className="w-56">
          <SelectOption selected={c === 'Selected'} disabled={c === 'Disabled'} active={c === 'Focus'} previewState={c === 'Hover' ? 'hover' : undefined}>Appartement</SelectOption>
        </ul>
      )}
    />
  ),
};
export const DropdownMenuOnly: Story = {
  render: () => (
    <DropdownMenu className="w-80">
      <SelectOption selected>Appartement</SelectOption>
      <SelectOption previewState="hover">Maison</SelectOption>
      <SelectOption>Terrain</SelectOption>
      <SelectOption>Parking</SelectOption>
      <SelectOption disabled>Local commercial</SelectOption>
    </DropdownMenu>
  ),
};
