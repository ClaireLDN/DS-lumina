import type { Meta, StoryObj } from '@storybook/react-vite';
import { SearchBar } from './SearchBar';

const meta: Meta<typeof SearchBar> = { title: 'Controls/Search bar', component: SearchBar, tags: ['autodocs'], parameters: { layout: 'padded' } };
export default meta;
type Story = StoryObj<typeof SearchBar>;

export const Playground: Story = {};
export const AllStates: Story = {
  render: () => (
    <div className="grid w-[1040px] grid-cols-3 gap-6">
      <SearchBar />
      <SearchBar previewState="hover" />
      <SearchBar previewState="focus" />
      <SearchBar defaultValue="Bordeaux, Chartrons" />
      <SearchBar defaultValue="Bordeaux, Chartrons" loading />
      <SearchBar defaultValue="Bordeaux, Chartrons" error="Aucune ville trouvée. Vérifiez l’orthographe." />
      <SearchBar disabled />
    </div>
  ),
};
