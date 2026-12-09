import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextField } from './TextField';

const meta: Meta<typeof TextField> = {
  title: 'Controls/Text field',
  component: TextField,
  tags: ['autodocs'],
  args: { label: 'Ville ou code postal', placeholder: 'Ex. : Bordeaux, 33000' },
};
export default meta;
type Story = StoryObj<typeof TextField>;

export const Playground: Story = {};
export const AllStates: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <div className="grid w-[1040px] grid-cols-3 gap-6 p-6">
      <TextField label="Default" placeholder="Ex. : Bordeaux, 33000" />
      <TextField label="Hover" placeholder="Ex. : Bordeaux, 33000" previewState="hover" />
      <TextField label="Focus" placeholder="Ex. : Bordeaux, 33000" previewState="focus" />
      <TextField label="Filled" defaultValue="Bordeaux" />
      <TextField label="Error" defaultValue="3300" error="Saisissez un code postal à 5 chiffres" />
      <TextField label="Disabled" placeholder="Ex. : Bordeaux, 33000" disabled />
      <TextField label="Sans icône, avec aide" icon={null} helper="Texte d’aide" />
    </div>
  ),
};
