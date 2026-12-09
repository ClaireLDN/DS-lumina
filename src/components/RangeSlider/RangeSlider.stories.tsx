import type { Meta, StoryObj } from '@storybook/react-vite';
import { RangeSlider } from './RangeSlider';

const meta: Meta<typeof RangeSlider> = {
  title: 'Controls/Range slider',
  component: RangeSlider,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { label: 'Budget', min: 0, max: 1000000, step: 10000, defaultValue: [150000, 450000] },
};
export default meta;
type Story = StoryObj<typeof RangeSlider>;

export const Playground: Story = { render: (a) => <div className="w-80"><RangeSlider {...a} /></div> };
export const AllStates: Story = {
  render: (a) => (
    <div className="grid w-[1040px] grid-cols-3 gap-8">
      <RangeSlider {...a} />
      <RangeSlider {...a} previewState="hover" />
      <RangeSlider {...a} previewState="focus" />
      <RangeSlider {...a} previewState="pressed" />
      <RangeSlider {...a} error="Le minimum doit être inférieur au maximum" />
      <RangeSlider {...a} disabled />
    </div>
  ),
};
