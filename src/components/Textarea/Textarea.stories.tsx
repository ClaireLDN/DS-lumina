import type { Meta, StoryObj } from '@storybook/react-vite';
import { Textarea } from './Textarea';

const meta: Meta<typeof Textarea> = { title: 'Controls/Textarea', component: Textarea, tags: ['autodocs'], args: { label: 'Votre message', placeholder: 'Écrivez à l’agence…' } };
export default meta;
type Story = StoryObj<typeof Textarea>;

export const Playground: Story = {};
export const AllStates: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <div className="grid w-[1040px] grid-cols-3 gap-6 p-6">
      <Textarea label="Default" placeholder="Écrivez à l’agence…" />
      <Textarea label="Hover" placeholder="Écrivez à l’agence…" previewState="hover" />
      <Textarea label="Focus" placeholder="Écrivez à l’agence…" previewState="focus" />
      <Textarea label="Filled" defaultValue="Bonjour, ce bien est-il toujours disponible ? Je souhaiterais le visiter." />
      <Textarea label="Error" defaultValue="Bonjour" error="Votre message doit contenir au moins 20 caractères" />
      <Textarea label="Disabled" placeholder="Écrivez à l’agence…" disabled />
    </div>
  ),
};
