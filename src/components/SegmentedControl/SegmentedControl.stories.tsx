import type { Meta, StoryObj } from '@storybook/react-vite';
import { SegmentedControl } from './SegmentedControl';

const options = [{ value: 'acheter', label: 'Acheter' }, { value: 'louer', label: 'Louer' }];
const meta: Meta<typeof SegmentedControl> = { title: 'Navigation et retours/Segmented control', component: SegmentedControl, tags: ['autodocs'], args: { options } };
export default meta;
type Story = StoryObj<typeof SegmentedControl>;

export const Playground: Story = {};
export const LouerSelected: Story = { args: { defaultValue: 'louer' } };
