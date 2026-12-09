import type { Meta, StoryObj } from '@storybook/react-vite';
import { MapPin } from './MapPin';
import { StateGrid } from '../../lib/StateGrid';

const meta: Meta<typeof MapPin> = { title: 'Immobilier/Map pin', component: MapPin, tags: ['autodocs'], args: { price: '450 k€' }, argTypes: { state: { control: 'inline-radio', options: ['default', 'selected', 'viewed'] } } };
export default meta;
type Story = StoryObj<typeof MapPin>;

export const Playground: Story = {};
export const AllStates: Story = {
  render: () => <StateGrid cols={['Default', 'Hover', 'Selected', 'Viewed']} rows={['']} cell={(_, c) => <MapPin price="450 k€" state={c === 'Selected' ? 'selected' : c === 'Viewed' ? 'viewed' : 'default'} previewState={c === 'Hover' ? 'hover' : undefined} />} />,
};
