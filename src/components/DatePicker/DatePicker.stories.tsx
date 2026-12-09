import type { Meta, StoryObj } from '@storybook/react-vite';
import { DatePicker, DayCell, type DayState } from './DatePicker';
import { StateGrid } from '../../lib/StateGrid';

const meta: Meta<typeof DatePicker> = { title: 'Immobilier/Date picker', component: DatePicker, tags: ['autodocs'], parameters: { layout: 'padded' }, args: { today: 9, minDay: 9, defaultValue: 16 } };
export default meta;
type Story = StoryObj<typeof DatePicker>;

export const Playground: Story = {};
export const DayCellStates: Story = {
  render: () => <StateGrid cols={['default', 'hover', 'focus', 'selected', 'today', 'disabled']} rows={['']} cell={(_, c) => <DayCell day={12} state={c as DayState} />} />,
};
